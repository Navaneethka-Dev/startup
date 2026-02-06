import pg from 'pg';
import dotenv from 'dotenv';

dotenv.config();

const { Pool } = pg;

// Check if DATABASE_URL is provided
const isDatabaseConfigured = process.env.DATABASE_URL && !process.env.DATABASE_URL.includes('localhost');

let pool = null;

if (isDatabaseConfigured) {
    // Railway PostgreSQL connection configuration
    pool = new Pool({
        connectionString: process.env.DATABASE_URL,
        ssl: process.env.NODE_ENV === 'production' ? { rejectUnauthorized: false } : false
    });

    // Test connection
    pool.on('connect', () => {
        console.log('✅ Connected to PostgreSQL database');
    });

    pool.on('error', (err) => {
        console.error('❌ PostgreSQL connection error:', err);
    });
}

// In-memory data store for development without database
const memoryStore = {
    restaurants: [
        {
            id: '1',
            name: 'The Golden Fork',
            cuisine: 'Italian Fine Dining',
            description: 'Experience authentic Italian cuisine',
            rating: 4.8,
            price_range: '$$$',
            image_url: 'https://images.unsplash.com/photo-1517248135467-4c7edcad34c4?w=800',
            is_active: true
        }
    ],
    tables: [
        { id: '1', restaurant_id: '1', table_number: 1, seats: 2, status: 'available' },
        { id: '2', restaurant_id: '1', table_number: 2, seats: 2, status: 'occupied', time_left: 15 },
        { id: '3', restaurant_id: '1', table_number: 3, seats: 4, status: 'occupied', time_left: 25 },
        { id: '4', restaurant_id: '1', table_number: 4, seats: 4, status: 'available' },
        { id: '5', restaurant_id: '1', table_number: 5, seats: 6, status: 'reserved' },
        { id: '6', restaurant_id: '1', table_number: 6, seats: 6, status: 'occupied', time_left: 10 },
        { id: '7', restaurant_id: '1', table_number: 7, seats: 8, status: 'available' },
        { id: '8', restaurant_id: '1', table_number: 8, seats: 2, status: 'occupied', time_left: 20 },
        { id: '9', restaurant_id: '1', table_number: 9, seats: 4, status: 'occupied', time_left: 5 },
        { id: '10', restaurant_id: '1', table_number: 10, seats: 4, status: 'available' },
    ],
    queue: [
        { id: '1', restaurant_id: '1', customer_name: 'John Smith', phone: '555-1234', party_size: 4, position: 1, estimated_wait_time: 5, status: 'waiting', joined_at: new Date(Date.now() - 25 * 60000) },
        { id: '2', restaurant_id: '1', customer_name: 'Sarah Johnson', phone: '555-5678', party_size: 2, position: 2, estimated_wait_time: 12, status: 'waiting', joined_at: new Date(Date.now() - 18 * 60000) },
        { id: '3', restaurant_id: '1', customer_name: 'Michael Chen', phone: '555-9012', party_size: 6, position: 3, estimated_wait_time: 18, status: 'waiting', joined_at: new Date(Date.now() - 12 * 60000) },
        { id: '4', restaurant_id: '1', customer_name: 'Emily Davis', phone: '555-3456', party_size: 3, position: 4, estimated_wait_time: 22, status: 'waiting', joined_at: new Date(Date.now() - 8 * 60000) },
        { id: '5', restaurant_id: '1', customer_name: 'Robert Wilson', phone: '555-7890', party_size: 2, position: 5, estimated_wait_time: 28, status: 'waiting', joined_at: new Date(Date.now() - 2 * 60000) },
    ],
    menu_categories: [
        { id: '1', restaurant_id: '1', name: 'Starters', display_order: 1 },
        { id: '2', restaurant_id: '1', name: 'Mains', display_order: 2 },
        { id: '3', restaurant_id: '1', name: 'Desserts', display_order: 3 },
        { id: '4', restaurant_id: '1', name: 'Drinks', display_order: 4 },
    ],
    menu_items: [
        { id: '1', restaurant_id: '1', category_id: '1', name: 'Bruschetta Trio', description: 'Toasted bread with tomato, mushroom & olive tapenade', price: 12.99, prep_time: 10, image_url: 'https://images.unsplash.com/photo-1572695157366-5e585ab2b69f?w=400' },
        { id: '2', restaurant_id: '1', category_id: '1', name: 'Caprese Salad', description: 'Fresh mozzarella, tomatoes, basil with balsamic glaze', price: 14.99, prep_time: 8, image_url: 'https://images.unsplash.com/photo-1608897013039-887f21d8c804?w=400' },
        { id: '3', restaurant_id: '1', category_id: '1', name: 'Arancini', description: 'Crispy risotto balls with marinara sauce', price: 11.99, prep_time: 12, image_url: 'https://images.unsplash.com/photo-1595295333158-4742f28fbd85?w=400' },
        { id: '4', restaurant_id: '1', category_id: '2', name: 'Truffle Risotto', description: 'Arborio rice with black truffle and parmesan', price: 28.99, prep_time: 25, image_url: 'https://images.unsplash.com/photo-1476124369491-e7addf5db371?w=400' },
        { id: '5', restaurant_id: '1', category_id: '2', name: 'Osso Buco', description: 'Braised veal shanks with gremolata', price: 38.99, prep_time: 20, image_url: 'https://images.unsplash.com/photo-1544025162-d76694265947?w=400' },
        { id: '6', restaurant_id: '1', category_id: '2', name: 'Lobster Linguine', description: 'Fresh pasta with Maine lobster in tomato cream', price: 42.99, prep_time: 22, image_url: 'https://images.unsplash.com/photo-1563379926898-05f4575a45d8?w=400' },
        { id: '7', restaurant_id: '1', category_id: '3', name: 'Tiramisu', description: 'Classic Italian coffee-flavored dessert', price: 10.99, prep_time: 5, image_url: 'https://images.unsplash.com/photo-1571877227200-a0d98ea607e9?w=400' },
        { id: '8', restaurant_id: '1', category_id: '3', name: 'Panna Cotta', description: 'Vanilla cream with berry compote', price: 9.99, prep_time: 5, image_url: 'https://images.unsplash.com/photo-1488477181946-6428a0291777?w=400' },
        { id: '9', restaurant_id: '1', category_id: '4', name: 'Italian Espresso', description: 'Double shot of premium espresso', price: 4.99, prep_time: 3, image_url: 'https://images.unsplash.com/photo-1510707577719-ae7c14805e3a?w=400' },
        { id: '10', restaurant_id: '1', category_id: '4', name: 'Aperol Spritz', description: 'Classic Italian cocktail', price: 12.99, prep_time: 5, image_url: 'https://images.unsplash.com/photo-1560512823-829485b8bf24?w=400' },
    ],
    orders: [],
    analytics_daily: []
};

// Generate analytics data
for (let i = 6; i >= 0; i--) {
    const date = new Date();
    date.setDate(date.getDate() - i);
    memoryStore.analytics_daily.push({
        id: String(7 - i),
        restaurant_id: '1',
        date: date.toISOString().split('T')[0],
        total_revenue: Math.floor(Math.random() * 3000) + 2000,
        total_orders: Math.floor(Math.random() * 50) + 30,
        customers_served: Math.floor(Math.random() * 50) + 40,
        avg_wait_time: Math.floor(Math.random() * 15) + 10,
        avg_table_turnover: (Math.random() * 2 + 2).toFixed(1)
    });
}

// Query helper function
export async function query(text, params = []) {
    const start = Date.now();

    if (isDatabaseConfigured && pool) {
        try {
            const res = await pool.query(text, params);
            const duration = Date.now() - start;
            console.log(`[DB] Query executed in ${duration}ms - Rows: ${res.rowCount}`);
            return res;
        } catch (err) {
            console.error('[DB] Query error:', err);
            throw err;
        }
    } else {
        // Memory store fallback
        console.log(`[Memory] Query simulated in ${Date.now() - start}ms`);
        return { rows: [], rowCount: 0 };
    }
}

// Transaction helper
export async function transaction(callback) {
    if (isDatabaseConfigured && pool) {
        const client = await pool.connect();
        try {
            await client.query('BEGIN');
            const result = await callback(client);
            await client.query('COMMIT');
            return result;
        } catch (err) {
            await client.query('ROLLBACK');
            throw err;
        } finally {
            client.release();
        }
    } else {
        // Memory store fallback - just execute callback
        return await callback({ query: async () => ({ rows: [] }) });
    }
}

// Export memory store for routes to use
export { memoryStore, isDatabaseConfigured };

export default pool;
