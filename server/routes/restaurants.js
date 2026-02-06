import express from 'express';
import { query, memoryStore, isDatabaseConfigured } from '../db/index.js';

const router = express.Router();

// Get all restaurants
router.get('/', async (req, res, next) => {
    try {
        if (isDatabaseConfigured) {
            const result = await query(`
        SELECT 
          r.*,
          (SELECT COUNT(*) FROM tables t WHERE t.restaurant_id = r.id AND t.status = 'available') as available_tables,
          (SELECT COUNT(*) FROM tables t WHERE t.restaurant_id = r.id) as total_tables,
          (SELECT COUNT(*) FROM queue q WHERE q.restaurant_id = r.id AND q.status = 'waiting') as queue_length
        FROM restaurants r
        WHERE r.is_active = true
        ORDER BY r.rating DESC
      `);
            res.json(result.rows);
        } else {
            // Use memory store
            const restaurants = memoryStore.restaurants.map(r => ({
                ...r,
                available_tables: memoryStore.tables.filter(t => t.restaurant_id === r.id && t.status === 'available').length,
                total_tables: memoryStore.tables.filter(t => t.restaurant_id === r.id).length,
                queue_length: memoryStore.queue.filter(q => q.restaurant_id === r.id && q.status === 'waiting').length
            }));
            res.json(restaurants);
        }
    } catch (err) {
        next(err);
    }
});

// Get restaurant by ID
router.get('/:id', async (req, res, next) => {
    try {
        if (isDatabaseConfigured) {
            const result = await query(`
        SELECT 
          r.*,
          (SELECT COUNT(*) FROM tables t WHERE t.restaurant_id = r.id AND t.status = 'available') as available_tables,
          (SELECT COUNT(*) FROM tables t WHERE t.restaurant_id = r.id) as total_tables
        FROM restaurants r
        WHERE r.id = $1
      `, [req.params.id]);

            if (result.rows.length === 0) {
                return res.status(404).json({ error: 'Restaurant not found' });
            }
            res.json(result.rows[0]);
        } else {
            const restaurant = memoryStore.restaurants.find(r => r.id === req.params.id);
            if (!restaurant) {
                return res.status(404).json({ error: 'Restaurant not found' });
            }
            res.json({
                ...restaurant,
                available_tables: memoryStore.tables.filter(t => t.restaurant_id === restaurant.id && t.status === 'available').length,
                total_tables: memoryStore.tables.filter(t => t.restaurant_id === restaurant.id).length
            });
        }
    } catch (err) {
        next(err);
    }
});

// Create new restaurant
router.post('/', async (req, res, next) => {
    try {
        const { name, cuisine, description, address, phone, email, price_range, image_url } = req.body;

        if (isDatabaseConfigured) {
            const result = await query(`
        INSERT INTO restaurants (name, cuisine, description, address, phone, email, price_range, image_url)
        VALUES ($1, $2, $3, $4, $5, $6, $7, $8)
        RETURNING *
      `, [name, cuisine, description, address, phone, email, price_range, image_url]);
            res.status(201).json(result.rows[0]);
        } else {
            const newRestaurant = {
                id: String(memoryStore.restaurants.length + 1),
                name, cuisine, description, address, phone, email, price_range, image_url,
                rating: 0,
                is_active: true,
                created_at: new Date()
            };
            memoryStore.restaurants.push(newRestaurant);
            res.status(201).json(newRestaurant);
        }
    } catch (err) {
        next(err);
    }
});

// Update restaurant
router.put('/:id', async (req, res, next) => {
    try {
        const { name, cuisine, description, address, phone, email, price_range, image_url } = req.body;

        if (isDatabaseConfigured) {
            const result = await query(`
        UPDATE restaurants
        SET name = COALESCE($2, name),
            cuisine = COALESCE($3, cuisine),
            description = COALESCE($4, description),
            address = COALESCE($5, address),
            phone = COALESCE($6, phone),
            email = COALESCE($7, email),
            price_range = COALESCE($8, price_range),
            image_url = COALESCE($9, image_url),
            updated_at = CURRENT_TIMESTAMP
        WHERE id = $1
        RETURNING *
      `, [req.params.id, name, cuisine, description, address, phone, email, price_range, image_url]);

            if (result.rows.length === 0) {
                return res.status(404).json({ error: 'Restaurant not found' });
            }
            res.json(result.rows[0]);
        } else {
            const index = memoryStore.restaurants.findIndex(r => r.id === req.params.id);
            if (index === -1) {
                return res.status(404).json({ error: 'Restaurant not found' });
            }
            memoryStore.restaurants[index] = {
                ...memoryStore.restaurants[index],
                name: name || memoryStore.restaurants[index].name,
                cuisine: cuisine || memoryStore.restaurants[index].cuisine,
                description: description || memoryStore.restaurants[index].description
            };
            res.json(memoryStore.restaurants[index]);
        }
    } catch (err) {
        next(err);
    }
});

// Delete restaurant
router.delete('/:id', async (req, res, next) => {
    try {
        if (isDatabaseConfigured) {
            const result = await query(`
        UPDATE restaurants SET is_active = false WHERE id = $1 RETURNING id
      `, [req.params.id]);

            if (result.rows.length === 0) {
                return res.status(404).json({ error: 'Restaurant not found' });
            }
        } else {
            const index = memoryStore.restaurants.findIndex(r => r.id === req.params.id);
            if (index === -1) {
                return res.status(404).json({ error: 'Restaurant not found' });
            }
            memoryStore.restaurants[index].is_active = false;
        }
        res.json({ message: 'Restaurant deleted successfully' });
    } catch (err) {
        next(err);
    }
});

export default router;
