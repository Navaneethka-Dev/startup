import express from 'express';
import { query, memoryStore, isDatabaseConfigured } from '../db/index.js';

const router = express.Router();

// Get menu for a restaurant (grouped by category)
router.get('/restaurant/:restaurantId', async (req, res, next) => {
    try {
        if (isDatabaseConfigured) {
            const categories = await query(`
        SELECT * FROM menu_categories
        WHERE restaurant_id = $1 AND is_active = true
        ORDER BY display_order
      `, [req.params.restaurantId]);

            const items = await query(`
        SELECT * FROM menu_items
        WHERE restaurant_id = $1 AND is_available = true
        ORDER BY name
      `, [req.params.restaurantId]);

            const menu = categories.rows.map(cat => ({
                ...cat,
                items: items.rows.filter(item => item.category_id === cat.id)
            }));

            res.json(menu);
        } else {
            const categories = memoryStore.menu_categories
                .filter(c => c.restaurant_id === req.params.restaurantId)
                .sort((a, b) => a.display_order - b.display_order);

            const menu = categories.map(cat => ({
                ...cat,
                items: memoryStore.menu_items.filter(item => item.category_id === cat.id)
            }));

            res.json(menu);
        }
    } catch (err) {
        next(err);
    }
});

// Get all menu items for a restaurant (flat list)
router.get('/restaurant/:restaurantId/items', async (req, res, next) => {
    try {
        if (isDatabaseConfigured) {
            const result = await query(`
        SELECT mi.*, mc.name as category_name
        FROM menu_items mi
        LEFT JOIN menu_categories mc ON mi.category_id = mc.id
        WHERE mi.restaurant_id = $1
        ORDER BY mc.display_order, mi.name
      `, [req.params.restaurantId]);
            res.json(result.rows);
        } else {
            const items = memoryStore.menu_items
                .filter(i => i.restaurant_id === req.params.restaurantId)
                .map(item => {
                    const category = memoryStore.menu_categories.find(c => c.id === item.category_id);
                    return { ...item, category_name: category?.name };
                });
            res.json(items);
        }
    } catch (err) {
        next(err);
    }
});

// Get single menu item
router.get('/items/:id', async (req, res, next) => {
    try {
        if (isDatabaseConfigured) {
            const result = await query(`
        SELECT mi.*, mc.name as category_name
        FROM menu_items mi
        LEFT JOIN menu_categories mc ON mi.category_id = mc.id
        WHERE mi.id = $1
      `, [req.params.id]);

            if (result.rows.length === 0) {
                return res.status(404).json({ error: 'Menu item not found' });
            }
            res.json(result.rows[0]);
        } else {
            const item = memoryStore.menu_items.find(i => i.id === req.params.id);
            if (!item) {
                return res.status(404).json({ error: 'Menu item not found' });
            }
            const category = memoryStore.menu_categories.find(c => c.id === item.category_id);
            res.json({ ...item, category_name: category?.name });
        }
    } catch (err) {
        next(err);
    }
});

// Create menu item
router.post('/items', async (req, res, next) => {
    try {
        const { restaurant_id, category_id, name, description, price, prep_time, image_url, allergens } = req.body;

        if (isDatabaseConfigured) {
            const result = await query(`
        INSERT INTO menu_items (restaurant_id, category_id, name, description, price, prep_time, image_url, allergens)
        VALUES ($1, $2, $3, $4, $5, $6, $7, $8)
        RETURNING *
      `, [restaurant_id, category_id, name, description, price, prep_time, image_url, allergens]);
            res.status(201).json(result.rows[0]);
        } else {
            const newItem = {
                id: String(memoryStore.menu_items.length + 1),
                restaurant_id,
                category_id,
                name,
                description,
                price,
                prep_time: prep_time || 15,
                image_url,
                allergens,
                is_available: true
            };
            memoryStore.menu_items.push(newItem);
            res.status(201).json(newItem);
        }
    } catch (err) {
        next(err);
    }
});

// Update menu item
router.put('/items/:id', async (req, res, next) => {
    try {
        const { category_id, name, description, price, prep_time, image_url, is_available, is_featured, allergens } = req.body;

        if (isDatabaseConfigured) {
            const result = await query(`
        UPDATE menu_items
        SET category_id = COALESCE($2, category_id),
            name = COALESCE($3, name),
            description = COALESCE($4, description),
            price = COALESCE($5, price),
            prep_time = COALESCE($6, prep_time),
            image_url = COALESCE($7, image_url),
            is_available = COALESCE($8, is_available),
            is_featured = COALESCE($9, is_featured),
            allergens = COALESCE($10, allergens),
            updated_at = CURRENT_TIMESTAMP
        WHERE id = $1
        RETURNING *
      `, [req.params.id, category_id, name, description, price, prep_time, image_url, is_available, is_featured, allergens]);

            if (result.rows.length === 0) {
                return res.status(404).json({ error: 'Menu item not found' });
            }
            res.json(result.rows[0]);
        } else {
            const index = memoryStore.menu_items.findIndex(i => i.id === req.params.id);
            if (index === -1) {
                return res.status(404).json({ error: 'Menu item not found' });
            }
            memoryStore.menu_items[index] = {
                ...memoryStore.menu_items[index],
                category_id: category_id || memoryStore.menu_items[index].category_id,
                name: name || memoryStore.menu_items[index].name,
                description: description || memoryStore.menu_items[index].description,
                price: price || memoryStore.menu_items[index].price,
                prep_time: prep_time || memoryStore.menu_items[index].prep_time,
                image_url: image_url || memoryStore.menu_items[index].image_url
            };
            res.json(memoryStore.menu_items[index]);
        }
    } catch (err) {
        next(err);
    }
});

// Delete menu item
router.delete('/items/:id', async (req, res, next) => {
    try {
        if (isDatabaseConfigured) {
            const result = await query(`DELETE FROM menu_items WHERE id = $1 RETURNING id`, [req.params.id]);
            if (result.rows.length === 0) {
                return res.status(404).json({ error: 'Menu item not found' });
            }
        } else {
            const index = memoryStore.menu_items.findIndex(i => i.id === req.params.id);
            if (index === -1) {
                return res.status(404).json({ error: 'Menu item not found' });
            }
            memoryStore.menu_items.splice(index, 1);
        }
        res.json({ message: 'Menu item deleted successfully' });
    } catch (err) {
        next(err);
    }
});

// Create menu category
router.post('/categories', async (req, res, next) => {
    try {
        const { restaurant_id, name, description, display_order } = req.body;

        if (isDatabaseConfigured) {
            const result = await query(`
        INSERT INTO menu_categories (restaurant_id, name, description, display_order)
        VALUES ($1, $2, $3, $4)
        RETURNING *
      `, [restaurant_id, name, description, display_order || 0]);
            res.status(201).json(result.rows[0]);
        } else {
            const newCategory = {
                id: String(memoryStore.menu_categories.length + 1),
                restaurant_id,
                name,
                description,
                display_order: display_order || 0,
                is_active: true
            };
            memoryStore.menu_categories.push(newCategory);
            res.status(201).json(newCategory);
        }
    } catch (err) {
        next(err);
    }
});

// Update menu category
router.put('/categories/:id', async (req, res, next) => {
    try {
        const { name, description, display_order, is_active } = req.body;

        if (isDatabaseConfigured) {
            const result = await query(`
        UPDATE menu_categories
        SET name = COALESCE($2, name),
            description = COALESCE($3, description),
            display_order = COALESCE($4, display_order),
            is_active = COALESCE($5, is_active)
        WHERE id = $1
        RETURNING *
      `, [req.params.id, name, description, display_order, is_active]);

            if (result.rows.length === 0) {
                return res.status(404).json({ error: 'Category not found' });
            }
            res.json(result.rows[0]);
        } else {
            const index = memoryStore.menu_categories.findIndex(c => c.id === req.params.id);
            if (index === -1) {
                return res.status(404).json({ error: 'Category not found' });
            }
            memoryStore.menu_categories[index] = {
                ...memoryStore.menu_categories[index],
                name: name || memoryStore.menu_categories[index].name,
                description: description || memoryStore.menu_categories[index].description,
                display_order: display_order ?? memoryStore.menu_categories[index].display_order
            };
            res.json(memoryStore.menu_categories[index]);
        }
    } catch (err) {
        next(err);
    }
});

// Delete menu category
router.delete('/categories/:id', async (req, res, next) => {
    try {
        if (isDatabaseConfigured) {
            const result = await query(`UPDATE menu_categories SET is_active = false WHERE id = $1 RETURNING id`, [req.params.id]);
            if (result.rows.length === 0) {
                return res.status(404).json({ error: 'Category not found' });
            }
        } else {
            const index = memoryStore.menu_categories.findIndex(c => c.id === req.params.id);
            if (index === -1) {
                return res.status(404).json({ error: 'Category not found' });
            }
            memoryStore.menu_categories[index].is_active = false;
        }
        res.json({ message: 'Category deleted successfully' });
    } catch (err) {
        next(err);
    }
});

export default router;
