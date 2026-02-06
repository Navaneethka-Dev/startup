import { query } from './index.js';

async function migrate() {
    console.log('🔄 Running database migrations...\n');

    try {
        // Create restaurants table
        await query(`
      CREATE TABLE IF NOT EXISTS restaurants (
        id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
        name VARCHAR(255) NOT NULL,
        cuisine VARCHAR(255),
        description TEXT,
        address TEXT,
        phone VARCHAR(50),
        email VARCHAR(255),
        rating DECIMAL(2, 1) DEFAULT 0,
        price_range VARCHAR(10),
        image_url TEXT,
        is_active BOOLEAN DEFAULT true,
        created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
        updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
      )
    `);
        console.log('✅ Created restaurants table');

        // Create tables (restaurant tables)
        await query(`
      CREATE TABLE IF NOT EXISTS tables (
        id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
        restaurant_id UUID REFERENCES restaurants(id) ON DELETE CASCADE,
        table_number INTEGER NOT NULL,
        seats INTEGER NOT NULL,
        status VARCHAR(20) DEFAULT 'available',
        current_order_id UUID,
        occupied_at TIMESTAMP,
        estimated_free_at TIMESTAMP,
        created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
      )
    `);
        console.log('✅ Created tables table');

        // Create queue table
        await query(`
      CREATE TABLE IF NOT EXISTS queue (
        id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
        restaurant_id UUID REFERENCES restaurants(id) ON DELETE CASCADE,
        customer_name VARCHAR(255) NOT NULL,
        phone VARCHAR(50),
        party_size INTEGER NOT NULL,
        status VARCHAR(20) DEFAULT 'waiting',
        position INTEGER,
        estimated_wait_time INTEGER,
        joined_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
        seated_at TIMESTAMP,
        cancelled_at TIMESTAMP,
        notes TEXT
      )
    `);
        console.log('✅ Created queue table');

        // Create menu_categories table
        await query(`
      CREATE TABLE IF NOT EXISTS menu_categories (
        id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
        restaurant_id UUID REFERENCES restaurants(id) ON DELETE CASCADE,
        name VARCHAR(100) NOT NULL,
        description TEXT,
        display_order INTEGER DEFAULT 0,
        is_active BOOLEAN DEFAULT true,
        created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
      )
    `);
        console.log('✅ Created menu_categories table');

        // Create menu_items table
        await query(`
      CREATE TABLE IF NOT EXISTS menu_items (
        id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
        restaurant_id UUID REFERENCES restaurants(id) ON DELETE CASCADE,
        category_id UUID REFERENCES menu_categories(id) ON DELETE SET NULL,
        name VARCHAR(255) NOT NULL,
        description TEXT,
        price DECIMAL(10, 2) NOT NULL,
        prep_time INTEGER DEFAULT 15,
        image_url TEXT,
        is_available BOOLEAN DEFAULT true,
        is_featured BOOLEAN DEFAULT false,
        allergens TEXT[],
        created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
        updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
      )
    `);
        console.log('✅ Created menu_items table');

        // Create orders table
        await query(`
      CREATE TABLE IF NOT EXISTS orders (
        id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
        restaurant_id UUID REFERENCES restaurants(id) ON DELETE CASCADE,
        table_id UUID REFERENCES tables(id) ON DELETE SET NULL,
        queue_id UUID REFERENCES queue(id) ON DELETE SET NULL,
        status VARCHAR(20) DEFAULT 'pending',
        total_amount DECIMAL(10, 2) DEFAULT 0,
        notes TEXT,
        is_preorder BOOLEAN DEFAULT false,
        created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
        updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
      )
    `);
        console.log('✅ Created orders table');

        // Create order_items table
        await query(`
      CREATE TABLE IF NOT EXISTS order_items (
        id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
        order_id UUID REFERENCES orders(id) ON DELETE CASCADE,
        menu_item_id UUID REFERENCES menu_items(id) ON DELETE SET NULL,
        quantity INTEGER NOT NULL DEFAULT 1,
        unit_price DECIMAL(10, 2) NOT NULL,
        subtotal DECIMAL(10, 2) NOT NULL,
        special_instructions TEXT,
        status VARCHAR(20) DEFAULT 'pending',
        created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
      )
    `);
        console.log('✅ Created order_items table');

        // Create analytics_daily table for aggregated stats
        await query(`
      CREATE TABLE IF NOT EXISTS analytics_daily (
        id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
        restaurant_id UUID REFERENCES restaurants(id) ON DELETE CASCADE,
        date DATE NOT NULL,
        total_revenue DECIMAL(12, 2) DEFAULT 0,
        total_orders INTEGER DEFAULT 0,
        customers_served INTEGER DEFAULT 0,
        avg_wait_time INTEGER DEFAULT 0,
        avg_table_turnover DECIMAL(4, 2) DEFAULT 0,
        peak_hour INTEGER,
        created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
        UNIQUE(restaurant_id, date)
      )
    `);
        console.log('✅ Created analytics_daily table');

        // Create indexes for performance
        await query(`CREATE INDEX IF NOT EXISTS idx_tables_restaurant ON tables(restaurant_id)`);
        await query(`CREATE INDEX IF NOT EXISTS idx_queue_restaurant ON queue(restaurant_id)`);
        await query(`CREATE INDEX IF NOT EXISTS idx_queue_status ON queue(status)`);
        await query(`CREATE INDEX IF NOT EXISTS idx_menu_items_restaurant ON menu_items(restaurant_id)`);
        await query(`CREATE INDEX IF NOT EXISTS idx_orders_restaurant ON orders(restaurant_id)`);
        await query(`CREATE INDEX IF NOT EXISTS idx_orders_status ON orders(status)`);
        console.log('✅ Created indexes');

        console.log('\n✨ Migration completed successfully!');
    } catch (err) {
        console.error('❌ Migration failed:', err);
        process.exit(1);
    }

    process.exit(0);
}

migrate();
