import { query, transaction } from './index.js';
import { v4 as uuidv4 } from 'uuid';

async function seed() {
    console.log('🌱 Seeding database...\n');

    try {
        await transaction(async (client) => {
            // Create sample restaurant
            const restaurantResult = await client.query(`
        INSERT INTO restaurants (id, name, cuisine, description, address, phone, rating, price_range, image_url)
        VALUES ($1, $2, $3, $4, $5, $6, $7, $8, $9)
        RETURNING id
      `, [
                uuidv4(),
                'The Golden Fork',
                'Italian Fine Dining',
                'Experience authentic Italian cuisine in an elegant atmosphere',
                '123 Main Street, Downtown',
                '+1 (555) 123-4567',
                4.8,
                '$$$',
                'https://images.unsplash.com/photo-1517248135467-4c7edcad34c4?w=800'
            ]);

            const restaurantId = restaurantResult.rows[0].id;
            console.log(`✅ Created restaurant: The Golden Fork (${restaurantId})`);

            // Create tables
            const tables = [
                { number: 1, seats: 2 },
                { number: 2, seats: 2 },
                { number: 3, seats: 4 },
                { number: 4, seats: 4 },
                { number: 5, seats: 6 },
                { number: 6, seats: 6 },
                { number: 7, seats: 8 },
                { number: 8, seats: 2 },
                { number: 9, seats: 4 },
                { number: 10, seats: 4 },
            ];

            for (const table of tables) {
                await client.query(`
          INSERT INTO tables (id, restaurant_id, table_number, seats, status)
          VALUES ($1, $2, $3, $4, $5)
        `, [
                    uuidv4(),
                    restaurantId,
                    table.number,
                    table.seats,
                    ['available', 'occupied', 'reserved'][Math.floor(Math.random() * 3)]
                ]);
            }
            console.log(`✅ Created ${tables.length} tables`);

            // Create menu categories
            const categories = [
                { name: 'Starters', order: 1 },
                { name: 'Mains', order: 2 },
                { name: 'Desserts', order: 3 },
                { name: 'Drinks', order: 4 },
            ];

            const categoryIds = {};
            for (const cat of categories) {
                const catResult = await client.query(`
          INSERT INTO menu_categories (id, restaurant_id, name, display_order)
          VALUES ($1, $2, $3, $4)
          RETURNING id
        `, [uuidv4(), restaurantId, cat.name, cat.order]);
                categoryIds[cat.name.toLowerCase()] = catResult.rows[0].id;
            }
            console.log(`✅ Created ${categories.length} menu categories`);

            // Create menu items
            const menuItems = [
                { category: 'starters', name: 'Bruschetta Trio', description: 'Toasted bread with tomato, mushroom & olive tapenade', price: 12.99, prepTime: 10 },
                { category: 'starters', name: 'Caprese Salad', description: 'Fresh mozzarella, tomatoes, basil with balsamic glaze', price: 14.99, prepTime: 8 },
                { category: 'starters', name: 'Arancini', description: 'Crispy risotto balls with marinara sauce', price: 11.99, prepTime: 12 },
                { category: 'mains', name: 'Truffle Risotto', description: 'Arborio rice with black truffle and parmesan', price: 28.99, prepTime: 25 },
                { category: 'mains', name: 'Osso Buco', description: 'Braised veal shanks with gremolata', price: 38.99, prepTime: 20 },
                { category: 'mains', name: 'Lobster Linguine', description: 'Fresh pasta with Maine lobster in tomato cream', price: 42.99, prepTime: 22 },
                { category: 'mains', name: 'Grilled Branzino', description: 'Mediterranean sea bass with herbs and lemon', price: 34.99, prepTime: 18 },
                { category: 'desserts', name: 'Tiramisu', description: 'Classic Italian coffee-flavored dessert', price: 10.99, prepTime: 5 },
                { category: 'desserts', name: 'Panna Cotta', description: 'Vanilla cream with berry compote', price: 9.99, prepTime: 5 },
                { category: 'drinks', name: 'Italian Espresso', description: 'Double shot of premium espresso', price: 4.99, prepTime: 3 },
                { category: 'drinks', name: 'Aperol Spritz', description: 'Classic Italian cocktail', price: 12.99, prepTime: 5 },
            ];

            for (const item of menuItems) {
                await client.query(`
          INSERT INTO menu_items (id, restaurant_id, category_id, name, description, price, prep_time)
          VALUES ($1, $2, $3, $4, $5, $6, $7)
        `, [
                    uuidv4(),
                    restaurantId,
                    categoryIds[item.category],
                    item.name,
                    item.description,
                    item.price,
                    item.prepTime
                ]);
            }
            console.log(`✅ Created ${menuItems.length} menu items`);

            // Create sample queue entries
            const queueEntries = [
                { name: 'John Smith', phone: '555-1234', partySize: 4, waitTime: 5 },
                { name: 'Sarah Johnson', phone: '555-5678', partySize: 2, waitTime: 12 },
                { name: 'Michael Chen', phone: '555-9012', partySize: 6, waitTime: 18 },
                { name: 'Emily Davis', phone: '555-3456', partySize: 3, waitTime: 22 },
                { name: 'Robert Wilson', phone: '555-7890', partySize: 2, waitTime: 28 },
            ];

            for (let i = 0; i < queueEntries.length; i++) {
                const entry = queueEntries[i];
                await client.query(`
          INSERT INTO queue (id, restaurant_id, customer_name, phone, party_size, position, estimated_wait_time, status)
          VALUES ($1, $2, $3, $4, $5, $6, $7, $8)
        `, [
                    uuidv4(),
                    restaurantId,
                    entry.name,
                    entry.phone,
                    entry.partySize,
                    i + 1,
                    entry.waitTime,
                    'waiting'
                ]);
            }
            console.log(`✅ Created ${queueEntries.length} queue entries`);

            // Create sample analytics data
            const today = new Date();
            for (let i = 6; i >= 0; i--) {
                const date = new Date(today);
                date.setDate(date.getDate() - i);

                await client.query(`
          INSERT INTO analytics_daily (id, restaurant_id, date, total_revenue, total_orders, customers_served, avg_wait_time, avg_table_turnover, peak_hour)
          VALUES ($1, $2, $3, $4, $5, $6, $7, $8, $9)
        `, [
                    uuidv4(),
                    restaurantId,
                    date.toISOString().split('T')[0],
                    Math.floor(Math.random() * 3000) + 2000, // $2000-$5000
                    Math.floor(Math.random() * 50) + 30, // 30-80 orders
                    Math.floor(Math.random() * 50) + 40, // 40-90 customers
                    Math.floor(Math.random() * 15) + 10, // 10-25 min wait
                    (Math.random() * 2 + 2).toFixed(1), // 2-4 turnover
                    [12, 13, 19, 20][Math.floor(Math.random() * 4)] // Peak hours
                ]);
            }
            console.log(`✅ Created 7 days of analytics data`);
        });

        console.log('\n✨ Database seeded successfully!');
    } catch (err) {
        console.error('❌ Seeding failed:', err);
        process.exit(1);
    }

    process.exit(0);
}

seed();
