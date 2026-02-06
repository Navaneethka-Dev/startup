import express from 'express';
import { query, memoryStore, isDatabaseConfigured } from '../db/index.js';

const router = express.Router();

// Get queue for a restaurant
router.get('/restaurant/:restaurantId', async (req, res, next) => {
    try {
        if (isDatabaseConfigured) {
            const result = await query(`
        SELECT * FROM queue
        WHERE restaurant_id = $1 AND status = 'waiting'
        ORDER BY position ASC
      `, [req.params.restaurantId]);
            res.json(result.rows);
        } else {
            const queue = memoryStore.queue
                .filter(q => q.restaurant_id === req.params.restaurantId && q.status === 'waiting')
                .sort((a, b) => a.position - b.position);
            res.json(queue);
        }
    } catch (err) {
        next(err);
    }
});

// Join queue
router.post('/join', async (req, res, next) => {
    try {
        const { restaurant_id, customer_name, phone, party_size, notes } = req.body;

        if (isDatabaseConfigured) {
            const posResult = await query(`
        SELECT COALESCE(MAX(position), 0) + 1 as next_position
        FROM queue
        WHERE restaurant_id = $1 AND status = 'waiting'
      `, [restaurant_id]);

            const position = posResult.rows[0].next_position;
            const estimatedWait = position * 8;

            const result = await query(`
        INSERT INTO queue (restaurant_id, customer_name, phone, party_size, position, estimated_wait_time, notes)
        VALUES ($1, $2, $3, $4, $5, $6, $7)
        RETURNING *
      `, [restaurant_id, customer_name, phone, party_size, position, estimatedWait, notes]);

            res.status(201).json({
                ...result.rows[0],
                message: `You are #${position} in the queue. Estimated wait: ${estimatedWait} minutes`
            });
        } else {
            const waitingQueue = memoryStore.queue.filter(q => q.restaurant_id === restaurant_id && q.status === 'waiting');
            const position = waitingQueue.length + 1;
            const estimatedWait = position * 8;

            const newEntry = {
                id: String(memoryStore.queue.length + 1),
                restaurant_id,
                customer_name,
                phone,
                party_size,
                position,
                estimated_wait_time: estimatedWait,
                status: 'waiting',
                notes,
                joined_at: new Date()
            };

            memoryStore.queue.push(newEntry);

            res.status(201).json({
                ...newEntry,
                message: `You are #${position} in the queue. Estimated wait: ${estimatedWait} minutes`
            });
        }
    } catch (err) {
        next(err);
    }
});

// Get queue position by ID
router.get('/:id', async (req, res, next) => {
    try {
        if (isDatabaseConfigured) {
            const result = await query(`
        SELECT q.*,
          (SELECT COUNT(*) FROM queue q2 
           WHERE q2.restaurant_id = q.restaurant_id 
           AND q2.status = 'waiting' 
           AND q2.position < q.position) + 1 as current_position
        FROM queue q
        WHERE q.id = $1
      `, [req.params.id]);

            if (result.rows.length === 0) {
                return res.status(404).json({ error: 'Queue entry not found' });
            }
            res.json(result.rows[0]);
        } else {
            const entry = memoryStore.queue.find(q => q.id === req.params.id);
            if (!entry) {
                return res.status(404).json({ error: 'Queue entry not found' });
            }
            res.json(entry);
        }
    } catch (err) {
        next(err);
    }
});

// Seat a customer (remove from queue)
router.put('/:id/seat', async (req, res, next) => {
    try {
        const { table_id } = req.body;

        if (isDatabaseConfigured) {
            const result = await query(`
        UPDATE queue
        SET status = 'seated', seated_at = CURRENT_TIMESTAMP
        WHERE id = $1
        RETURNING *
      `, [req.params.id]);

            if (result.rows.length === 0) {
                return res.status(404).json({ error: 'Queue entry not found' });
            }

            await query(`
        UPDATE queue
        SET position = position - 1,
            estimated_wait_time = (position - 1) * 8
        WHERE restaurant_id = $1 AND status = 'waiting' AND position > $2
      `, [result.rows[0].restaurant_id, result.rows[0].position]);

            if (table_id) {
                await query(`
          UPDATE tables SET status = 'occupied', occupied_at = CURRENT_TIMESTAMP
          WHERE id = $1
        `, [table_id]);
            }

            res.json({ message: 'Customer seated successfully', entry: result.rows[0] });
        } else {
            const index = memoryStore.queue.findIndex(q => q.id === req.params.id);
            if (index === -1) {
                return res.status(404).json({ error: 'Queue entry not found' });
            }

            const entry = memoryStore.queue[index];
            entry.status = 'seated';
            entry.seated_at = new Date();

            // Update positions for remaining queue
            memoryStore.queue
                .filter(q => q.restaurant_id === entry.restaurant_id && q.status === 'waiting' && q.position > entry.position)
                .forEach(q => {
                    q.position -= 1;
                    q.estimated_wait_time = q.position * 8;
                });

            if (table_id) {
                const table = memoryStore.tables.find(t => t.id === table_id);
                if (table) {
                    table.status = 'occupied';
                }
            }

            res.json({ message: 'Customer seated successfully', entry });
        }
    } catch (err) {
        next(err);
    }
});

// Cancel queue entry
router.put('/:id/cancel', async (req, res, next) => {
    try {
        if (isDatabaseConfigured) {
            const result = await query(`
        UPDATE queue
        SET status = 'cancelled', cancelled_at = CURRENT_TIMESTAMP
        WHERE id = $1
        RETURNING *
      `, [req.params.id]);

            if (result.rows.length === 0) {
                return res.status(404).json({ error: 'Queue entry not found' });
            }

            await query(`
        UPDATE queue
        SET position = position - 1,
            estimated_wait_time = (position - 1) * 8
        WHERE restaurant_id = $1 AND status = 'waiting' AND position > $2
      `, [result.rows[0].restaurant_id, result.rows[0].position]);

            res.json({ message: 'Queue entry cancelled', entry: result.rows[0] });
        } else {
            const index = memoryStore.queue.findIndex(q => q.id === req.params.id);
            if (index === -1) {
                return res.status(404).json({ error: 'Queue entry not found' });
            }

            const entry = memoryStore.queue[index];
            entry.status = 'cancelled';
            entry.cancelled_at = new Date();

            memoryStore.queue
                .filter(q => q.restaurant_id === entry.restaurant_id && q.status === 'waiting' && q.position > entry.position)
                .forEach(q => {
                    q.position -= 1;
                    q.estimated_wait_time = q.position * 8;
                });

            res.json({ message: 'Queue entry cancelled', entry });
        }
    } catch (err) {
        next(err);
    }
});

// Send notification to queue member
router.post('/:id/notify', async (req, res, next) => {
    try {
        const { message } = req.body;
        const entry = isDatabaseConfigured
            ? (await query(`SELECT * FROM queue WHERE id = $1`, [req.params.id])).rows[0]
            : memoryStore.queue.find(q => q.id === req.params.id);

        if (!entry) {
            return res.status(404).json({ error: 'Queue entry not found' });
        }

        console.log(`[Notification] To: ${entry.phone}, Message: ${message}`);

        res.json({
            message: 'Notification sent',
            recipient: entry.customer_name
        });
    } catch (err) {
        next(err);
    }
});

export default router;
