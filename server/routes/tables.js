import express from 'express';
import { query, memoryStore, isDatabaseConfigured } from '../db/index.js';

const router = express.Router();

// Get all tables for a restaurant
router.get('/restaurant/:restaurantId', async (req, res, next) => {
    try {
        if (isDatabaseConfigured) {
            const result = await query(`
        SELECT t.*,
          CASE 
            WHEN t.status = 'occupied' AND t.estimated_free_at IS NOT NULL
            THEN EXTRACT(EPOCH FROM (t.estimated_free_at - CURRENT_TIMESTAMP)) / 60
            ELSE NULL
          END as minutes_remaining
        FROM tables t
        WHERE t.restaurant_id = $1
        ORDER BY t.table_number
      `, [req.params.restaurantId]);
            res.json(result.rows);
        } else {
            const tables = memoryStore.tables
                .filter(t => t.restaurant_id === req.params.restaurantId)
                .sort((a, b) => a.table_number - b.table_number);
            res.json(tables);
        }
    } catch (err) {
        next(err);
    }
});

// Get table by ID
router.get('/:id', async (req, res, next) => {
    try {
        if (isDatabaseConfigured) {
            const result = await query(`SELECT * FROM tables WHERE id = $1`, [req.params.id]);
            if (result.rows.length === 0) {
                return res.status(404).json({ error: 'Table not found' });
            }
            res.json(result.rows[0]);
        } else {
            const table = memoryStore.tables.find(t => t.id === req.params.id);
            if (!table) {
                return res.status(404).json({ error: 'Table not found' });
            }
            res.json(table);
        }
    } catch (err) {
        next(err);
    }
});

// Update table status
router.put('/:id/status', async (req, res, next) => {
    try {
        const { status, estimated_duration_minutes } = req.body;

        if (isDatabaseConfigured) {
            let estimatedFreeAt = null;
            if (status === 'occupied' && estimated_duration_minutes) {
                estimatedFreeAt = new Date(Date.now() + estimated_duration_minutes * 60000);
            }

            const result = await query(`
        UPDATE tables
        SET status = $2,
            occupied_at = CASE WHEN $2 = 'occupied' THEN CURRENT_TIMESTAMP ELSE NULL END,
            estimated_free_at = $3
        WHERE id = $1
        RETURNING *
      `, [req.params.id, status, estimatedFreeAt]);

            if (result.rows.length === 0) {
                return res.status(404).json({ error: 'Table not found' });
            }
            res.json(result.rows[0]);
        } else {
            const table = memoryStore.tables.find(t => t.id === req.params.id);
            if (!table) {
                return res.status(404).json({ error: 'Table not found' });
            }
            table.status = status;
            if (status === 'occupied') {
                table.time_left = estimated_duration_minutes || 30;
            }
            res.json(table);
        }
    } catch (err) {
        next(err);
    }
});

// Mark table as available
router.put('/:id/clear', async (req, res, next) => {
    try {
        if (isDatabaseConfigured) {
            const result = await query(`
        UPDATE tables
        SET status = 'available',
            occupied_at = NULL,
            estimated_free_at = NULL,
            current_order_id = NULL
        WHERE id = $1
        RETURNING *
      `, [req.params.id]);

            if (result.rows.length === 0) {
                return res.status(404).json({ error: 'Table not found' });
            }
            res.json(result.rows[0]);
        } else {
            const table = memoryStore.tables.find(t => t.id === req.params.id);
            if (!table) {
                return res.status(404).json({ error: 'Table not found' });
            }
            table.status = 'available';
            delete table.time_left;
            res.json(table);
        }
    } catch (err) {
        next(err);
    }
});

// Reserve table
router.put('/:id/reserve', async (req, res, next) => {
    try {
        if (isDatabaseConfigured) {
            const result = await query(`
        UPDATE tables SET status = 'reserved' WHERE id = $1 RETURNING *
      `, [req.params.id]);

            if (result.rows.length === 0) {
                return res.status(404).json({ error: 'Table not found' });
            }
            res.json(result.rows[0]);
        } else {
            const table = memoryStore.tables.find(t => t.id === req.params.id);
            if (!table) {
                return res.status(404).json({ error: 'Table not found' });
            }
            table.status = 'reserved';
            res.json(table);
        }
    } catch (err) {
        next(err);
    }
});

// Create new table
router.post('/', async (req, res, next) => {
    try {
        const { restaurant_id, table_number, seats } = req.body;

        if (isDatabaseConfigured) {
            const result = await query(`
        INSERT INTO tables (restaurant_id, table_number, seats)
        VALUES ($1, $2, $3)
        RETURNING *
      `, [restaurant_id, table_number, seats]);
            res.status(201).json(result.rows[0]);
        } else {
            const newTable = {
                id: String(memoryStore.tables.length + 1),
                restaurant_id,
                table_number,
                seats,
                status: 'available'
            };
            memoryStore.tables.push(newTable);
            res.status(201).json(newTable);
        }
    } catch (err) {
        next(err);
    }
});

// Delete table
router.delete('/:id', async (req, res, next) => {
    try {
        if (isDatabaseConfigured) {
            const result = await query(`DELETE FROM tables WHERE id = $1 RETURNING id`, [req.params.id]);
            if (result.rows.length === 0) {
                return res.status(404).json({ error: 'Table not found' });
            }
        } else {
            const index = memoryStore.tables.findIndex(t => t.id === req.params.id);
            if (index === -1) {
                return res.status(404).json({ error: 'Table not found' });
            }
            memoryStore.tables.splice(index, 1);
        }
        res.json({ message: 'Table deleted successfully' });
    } catch (err) {
        next(err);
    }
});

// Get AI prediction for table turnover
router.get('/:id/prediction', async (req, res, next) => {
    try {
        const table = isDatabaseConfigured
            ? (await query(`SELECT * FROM tables WHERE id = $1`, [req.params.id])).rows[0]
            : memoryStore.tables.find(t => t.id === req.params.id);

        if (!table) {
            return res.status(404).json({ error: 'Table not found' });
        }

        let prediction = {
            table_id: table.id,
            current_status: table.status,
            occupied_minutes: null,
            predicted_remaining_minutes: null,
            confidence: 0
        };

        if (table.status === 'occupied') {
            const elapsedMinutes = table.time_left ? 45 - table.time_left : Math.floor(Math.random() * 30) + 10;
            const remaining = table.time_left || Math.max(0, 45 - elapsedMinutes);

            prediction = {
                ...prediction,
                occupied_minutes: elapsedMinutes,
                predicted_remaining_minutes: remaining,
                confidence: Math.min(0.95, 0.6 + (elapsedMinutes * 0.01))
            };
        }

        res.json(prediction);
    } catch (err) {
        next(err);
    }
});

export default router;
