import express from 'express';
import { query, memoryStore, isDatabaseConfigured, transaction } from '../db/index.js';

const router = express.Router();

// Get orders for a restaurant
router.get('/restaurant/:restaurantId', async (req, res, next) => {
    try {
        const { status, limit = 50 } = req.query;

        if (isDatabaseConfigured) {
            let sql = `
        SELECT o.*, t.table_number, q.customer_name
        FROM orders o
        LEFT JOIN tables t ON o.table_id = t.id
        LEFT JOIN queue q ON o.queue_id = q.id
        WHERE o.restaurant_id = $1
      `;
            const params = [req.params.restaurantId];

            if (status) {
                sql += ` AND o.status = $2`;
                params.push(status);
            }

            sql += ` ORDER BY o.created_at DESC LIMIT $${params.length + 1}`;
            params.push(limit);

            const result = await query(sql, params);
            res.json(result.rows);
        } else {
            let orders = memoryStore.orders
                .filter(o => o.restaurant_id === req.params.restaurantId);

            if (status) {
                orders = orders.filter(o => o.status === status);
            }

            res.json(orders.slice(0, limit));
        }
    } catch (err) {
        next(err);
    }
});

// Get order by ID with items
router.get('/:id', async (req, res, next) => {
    try {
        if (isDatabaseConfigured) {
            const orderResult = await query(`
        SELECT o.*, t.table_number, q.customer_name
        FROM orders o
        LEFT JOIN tables t ON o.table_id = t.id
        LEFT JOIN queue q ON o.queue_id = q.id
        WHERE o.id = $1
      `, [req.params.id]);

            if (orderResult.rows.length === 0) {
                return res.status(404).json({ error: 'Order not found' });
            }

            const itemsResult = await query(`
        SELECT oi.*, mi.name, mi.description, mi.image_url
        FROM order_items oi
        LEFT JOIN menu_items mi ON oi.menu_item_id = mi.id
        WHERE oi.order_id = $1
      `, [req.params.id]);

            res.json({
                ...orderResult.rows[0],
                items: itemsResult.rows
            });
        } else {
            const order = memoryStore.orders.find(o => o.id === req.params.id);
            if (!order) {
                return res.status(404).json({ error: 'Order not found' });
            }
            res.json(order);
        }
    } catch (err) {
        next(err);
    }
});

// Create new order (pre-order)
router.post('/', async (req, res, next) => {
    try {
        const { restaurant_id, table_id, queue_id, items, notes, is_preorder = false } = req.body;

        if (isDatabaseConfigured) {
            const order = await transaction(async (client) => {
                const orderResult = await client.query(`
          INSERT INTO orders (restaurant_id, table_id, queue_id, notes, is_preorder)
          VALUES ($1, $2, $3, $4, $5)
          RETURNING *
        `, [restaurant_id, table_id, queue_id, notes, is_preorder]);

                const orderId = orderResult.rows[0].id;
                let totalAmount = 0;

                for (const item of items) {
                    const menuItemResult = await client.query(`
            SELECT price FROM menu_items WHERE id = $1
          `, [item.menu_item_id]);

                    if (menuItemResult.rows.length === 0) {
                        throw new Error(`Menu item ${item.menu_item_id} not found`);
                    }

                    const unitPrice = menuItemResult.rows[0].price;
                    const subtotal = unitPrice * item.quantity;
                    totalAmount += subtotal;

                    await client.query(`
            INSERT INTO order_items (order_id, menu_item_id, quantity, unit_price, subtotal, special_instructions)
            VALUES ($1, $2, $3, $4, $5, $6)
          `, [orderId, item.menu_item_id, item.quantity, unitPrice, subtotal, item.special_instructions]);
                }

                await client.query(`UPDATE orders SET total_amount = $2 WHERE id = $1`, [orderId, totalAmount]);

                return { ...orderResult.rows[0], total_amount: totalAmount };
            });

            res.status(201).json(order);
        } else {
            let totalAmount = 0;
            const orderItems = items.map(item => {
                const menuItem = memoryStore.menu_items.find(m => m.id === item.menu_item_id);
                const subtotal = menuItem ? menuItem.price * item.quantity : 0;
                totalAmount += subtotal;
                return {
                    ...item,
                    unit_price: menuItem?.price || 0,
                    subtotal,
                    name: menuItem?.name
                };
            });

            const newOrder = {
                id: String(memoryStore.orders.length + 1),
                restaurant_id,
                table_id,
                queue_id,
                notes,
                is_preorder,
                status: 'pending',
                total_amount: totalAmount,
                items: orderItems,
                created_at: new Date()
            };

            memoryStore.orders.push(newOrder);
            res.status(201).json(newOrder);
        }
    } catch (err) {
        next(err);
    }
});

// Update order status
router.put('/:id/status', async (req, res, next) => {
    try {
        const { status } = req.body;
        const validStatuses = ['pending', 'confirmed', 'preparing', 'ready', 'served', 'cancelled'];

        if (!validStatuses.includes(status)) {
            return res.status(400).json({ error: 'Invalid status' });
        }

        if (isDatabaseConfigured) {
            const result = await query(`
        UPDATE orders
        SET status = $2, updated_at = CURRENT_TIMESTAMP
        WHERE id = $1
        RETURNING *
      `, [req.params.id, status]);

            if (result.rows.length === 0) {
                return res.status(404).json({ error: 'Order not found' });
            }
            res.json(result.rows[0]);
        } else {
            const order = memoryStore.orders.find(o => o.id === req.params.id);
            if (!order) {
                return res.status(404).json({ error: 'Order not found' });
            }
            order.status = status;
            order.updated_at = new Date();
            res.json(order);
        }
    } catch (err) {
        next(err);
    }
});

// Add item to existing order
router.post('/:id/items', async (req, res, next) => {
    try {
        const { menu_item_id, quantity, special_instructions } = req.body;

        if (isDatabaseConfigured) {
            const menuItemResult = await query(`SELECT price FROM menu_items WHERE id = $1`, [menu_item_id]);

            if (menuItemResult.rows.length === 0) {
                return res.status(404).json({ error: 'Menu item not found' });
            }

            const unitPrice = menuItemResult.rows[0].price;
            const subtotal = unitPrice * quantity;

            const itemResult = await query(`
        INSERT INTO order_items (order_id, menu_item_id, quantity, unit_price, subtotal, special_instructions)
        VALUES ($1, $2, $3, $4, $5, $6)
        RETURNING *
      `, [req.params.id, menu_item_id, quantity, unitPrice, subtotal, special_instructions]);

            await query(`
        UPDATE orders SET total_amount = total_amount + $2, updated_at = CURRENT_TIMESTAMP WHERE id = $1
      `, [req.params.id, subtotal]);

            res.status(201).json(itemResult.rows[0]);
        } else {
            const order = memoryStore.orders.find(o => o.id === req.params.id);
            if (!order) {
                return res.status(404).json({ error: 'Order not found' });
            }

            const menuItem = memoryStore.menu_items.find(m => m.id === menu_item_id);
            if (!menuItem) {
                return res.status(404).json({ error: 'Menu item not found' });
            }

            const subtotal = menuItem.price * quantity;
            const newItem = {
                menu_item_id,
                quantity,
                unit_price: menuItem.price,
                subtotal,
                special_instructions,
                name: menuItem.name
            };

            order.items = order.items || [];
            order.items.push(newItem);
            order.total_amount += subtotal;

            res.status(201).json(newItem);
        }
    } catch (err) {
        next(err);
    }
});

// Cancel order
router.put('/:id/cancel', async (req, res, next) => {
    try {
        if (isDatabaseConfigured) {
            const result = await query(`
        UPDATE orders SET status = 'cancelled', updated_at = CURRENT_TIMESTAMP WHERE id = $1 RETURNING *
      `, [req.params.id]);

            if (result.rows.length === 0) {
                return res.status(404).json({ error: 'Order not found' });
            }
            res.json(result.rows[0]);
        } else {
            const order = memoryStore.orders.find(o => o.id === req.params.id);
            if (!order) {
                return res.status(404).json({ error: 'Order not found' });
            }
            order.status = 'cancelled';
            res.json(order);
        }
    } catch (err) {
        next(err);
    }
});

export default router;
