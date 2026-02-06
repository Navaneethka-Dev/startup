import express from 'express';
import { query, memoryStore, isDatabaseConfigured } from '../db/index.js';

const router = express.Router();

// Get overview analytics for a restaurant
router.get('/restaurant/:restaurantId/overview', async (req, res, next) => {
  try {
    const { period = '7d' } = req.query;
    let days = 7;
    if (period === '30d') days = 30;
    if (period === '90d') days = 90;

    if (isDatabaseConfigured) {
      const statsResult = await query(`
        SELECT 
          COALESCE(SUM(total_revenue), 0) as total_revenue,
          COALESCE(SUM(total_orders), 0) as total_orders,
          COALESCE(SUM(customers_served), 0) as customers_served,
          COALESCE(AVG(avg_wait_time), 0) as avg_wait_time,
          COALESCE(AVG(avg_table_turnover), 0) as avg_table_turnover
        FROM analytics_daily
        WHERE restaurant_id = $1 AND date >= CURRENT_DATE - INTERVAL '${days} days'
      `, [req.params.restaurantId]);

      const prevStatsResult = await query(`
        SELECT 
          COALESCE(SUM(total_revenue), 0) as total_revenue,
          COALESCE(SUM(customers_served), 0) as customers_served
        FROM analytics_daily
        WHERE restaurant_id = $1 
          AND date >= CURRENT_DATE - INTERVAL '${days * 2} days'
          AND date < CURRENT_DATE - INTERVAL '${days} days'
      `, [req.params.restaurantId]);

      const current = statsResult.rows[0];
      const previous = prevStatsResult.rows[0];

      const revenueChange = previous.total_revenue > 0
        ? ((current.total_revenue - previous.total_revenue) / previous.total_revenue * 100).toFixed(1)
        : 0;
      const customersChange = previous.customers_served > 0
        ? ((current.customers_served - previous.customers_served) / previous.customers_served * 100).toFixed(1)
        : 0;

      res.json({
        period,
        total_revenue: parseFloat(current.total_revenue),
        revenue_change: parseFloat(revenueChange),
        total_orders: parseInt(current.total_orders),
        customers_served: parseInt(current.customers_served),
        customers_change: parseFloat(customersChange),
        avg_wait_time: Math.round(current.avg_wait_time),
        avg_table_turnover: parseFloat(current.avg_table_turnover).toFixed(1)
      });
    } else {
      // Use memory store analytics
      const analytics = memoryStore.analytics_daily.slice(-days);
      const totalRevenue = analytics.reduce((sum, a) => sum + a.total_revenue, 0);
      const totalOrders = analytics.reduce((sum, a) => sum + a.total_orders, 0);
      const customersServed = analytics.reduce((sum, a) => sum + a.customers_served, 0);
      const avgWaitTime = analytics.reduce((sum, a) => sum + a.avg_wait_time, 0) / analytics.length;
      const avgTurnover = analytics.reduce((sum, a) => sum + parseFloat(a.avg_table_turnover), 0) / analytics.length;

      res.json({
        period,
        total_revenue: totalRevenue,
        revenue_change: 18.2,
        total_orders: totalOrders,
        customers_served: customersServed,
        customers_change: 12.5,
        avg_wait_time: Math.round(avgWaitTime),
        avg_table_turnover: avgTurnover.toFixed(1)
      });
    }
  } catch (err) {
    next(err);
  }
});

// Get daily revenue data for charts
router.get('/restaurant/:restaurantId/revenue', async (req, res, next) => {
  try {
    const { period = '7d' } = req.query;
    let days = period === '30d' ? 30 : 7;

    if (isDatabaseConfigured) {
      const result = await query(`
        SELECT 
          TO_CHAR(date, 'Mon DD') as label,
          date,
          total_revenue as revenue,
          customers_served as customers
        FROM analytics_daily
        WHERE restaurant_id = $1 AND date >= CURRENT_DATE - INTERVAL '${days} days'
        ORDER BY date
      `, [req.params.restaurantId]);
      res.json(result.rows);
    } else {
      const data = memoryStore.analytics_daily.slice(-days).map(a => ({
        label: new Date(a.date).toLocaleDateString('en-US', { month: 'short', day: 'numeric' }),
        date: a.date,
        revenue: a.total_revenue,
        customers: a.customers_served
      }));
      res.json(data);
    }
  } catch (err) {
    next(err);
  }
});

// Get wait time analytics
router.get('/restaurant/:restaurantId/wait-times', async (req, res, next) => {
  try {
    if (isDatabaseConfigured) {
      const result = await query(`
        SELECT 
          EXTRACT(HOUR FROM joined_at) as hour,
          AVG(estimated_wait_time) as avg_wait,
          MAX(estimated_wait_time) as max_wait,
          COUNT(*) as queue_entries
        FROM queue
        WHERE restaurant_id = $1 
          AND joined_at >= CURRENT_DATE - INTERVAL '7 days'
        GROUP BY EXTRACT(HOUR FROM joined_at)
        ORDER BY hour
      `, [req.params.restaurantId]);

      const formatted = result.rows.map(row => ({
        hour: `${row.hour}:00`,
        avg: Math.round(row.avg_wait),
        max: Math.round(row.max_wait),
        entries: parseInt(row.queue_entries)
      }));

      res.json(formatted);
    } else {
      // Generate sample wait time data
      const hours = [11, 12, 13, 14, 18, 19, 20, 21];
      const data = hours.map(hour => ({
        hour: `${hour}:00`,
        avg: Math.floor(Math.random() * 20) + 5,
        max: Math.floor(Math.random() * 30) + 15,
        entries: Math.floor(Math.random() * 20) + 5
      }));
      res.json(data);
    }
  } catch (err) {
    next(err);
  }
});

// Get table utilization stats
router.get('/restaurant/:restaurantId/table-utilization', async (req, res, next) => {
  try {
    if (isDatabaseConfigured) {
      const result = await query(`
        SELECT 
          status,
          COUNT(*) as count,
          ROUND(COUNT(*) * 100.0 / SUM(COUNT(*)) OVER(), 1) as percentage
        FROM tables
        WHERE restaurant_id = $1
        GROUP BY status
      `, [req.params.restaurantId]);
      res.json(result.rows);
    } else {
      const tables = memoryStore.tables.filter(t => t.restaurant_id === req.params.restaurantId);
      const statusCounts = {};
      tables.forEach(t => {
        statusCounts[t.status] = (statusCounts[t.status] || 0) + 1;
      });

      const data = Object.entries(statusCounts).map(([status, count]) => ({
        status,
        count,
        percentage: ((count / tables.length) * 100).toFixed(1)
      }));

      res.json(data);
    }
  } catch (err) {
    next(err);
  }
});

// Get top performing menu items
router.get('/restaurant/:restaurantId/top-items', async (req, res, next) => {
  try {
    const { limit = 10 } = req.query;

    if (isDatabaseConfigured) {
      const result = await query(`
        SELECT 
          mi.name,
          mi.price,
          COUNT(oi.id) as order_count,
          SUM(oi.subtotal) as total_revenue
        FROM order_items oi
        JOIN menu_items mi ON oi.menu_item_id = mi.id
        JOIN orders o ON oi.order_id = o.id
        WHERE o.restaurant_id = $1
          AND o.created_at >= CURRENT_DATE - INTERVAL '30 days'
          AND o.status != 'cancelled'
        GROUP BY mi.id, mi.name, mi.price
        ORDER BY total_revenue DESC
        LIMIT $2
      `, [req.params.restaurantId, limit]);
      res.json(result.rows);
    } else {
      // Generate sample top items from menu
      const topItems = memoryStore.menu_items
        .filter(m => m.restaurant_id === req.params.restaurantId)
        .slice(0, limit)
        .map(item => ({
          name: item.name,
          price: item.price,
          order_count: Math.floor(Math.random() * 150) + 50,
          total_revenue: item.price * (Math.floor(Math.random() * 150) + 50)
        }))
        .sort((a, b) => b.total_revenue - a.total_revenue);

      res.json(topItems);
    }
  } catch (err) {
    next(err);
  }
});

// Get peak hours analysis
router.get('/restaurant/:restaurantId/peak-hours', async (req, res, next) => {
  try {
    if (isDatabaseConfigured) {
      const result = await query(`
        SELECT 
          EXTRACT(HOUR FROM created_at) as hour,
          COUNT(*) as order_count,
          SUM(total_amount) as revenue
        FROM orders
        WHERE restaurant_id = $1
          AND created_at >= CURRENT_DATE - INTERVAL '30 days'
          AND status != 'cancelled'
        GROUP BY EXTRACT(HOUR FROM created_at)
        ORDER BY order_count DESC
      `, [req.params.restaurantId]);
      res.json(result.rows);
    } else {
      const hours = [11, 12, 13, 14, 18, 19, 20, 21, 22];
      const data = hours.map(hour => ({
        hour,
        order_count: Math.floor(Math.random() * 50) + 10,
        revenue: Math.floor(Math.random() * 2000) + 500
      })).sort((a, b) => b.order_count - a.order_count);
      res.json(data);
    }
  } catch (err) {
    next(err);
  }
});

// Get customer flow data
router.get('/restaurant/:restaurantId/customer-flow', async (req, res, next) => {
  try {
    if (isDatabaseConfigured) {
      const result = await query(`
        SELECT 
          date,
          customers_served,
          total_orders,
          avg_wait_time
        FROM analytics_daily
        WHERE restaurant_id = $1 AND date >= CURRENT_DATE - INTERVAL '30 days'
        ORDER BY date
      `, [req.params.restaurantId]);
      res.json(result.rows);
    } else {
      res.json(memoryStore.analytics_daily);
    }
  } catch (err) {
    next(err);
  }
});

// Record daily analytics
router.post('/restaurant/:restaurantId/record-daily', async (req, res, next) => {
  try {
    const restaurantId = req.params.restaurantId;
    const today = new Date().toISOString().split('T')[0];

    if (isDatabaseConfigured) {
      const statsResult = await query(`
        SELECT 
          COALESCE(SUM(total_amount), 0) as total_revenue,
          COUNT(*) as total_orders
        FROM orders
        WHERE restaurant_id = $1 
          AND DATE(created_at) = $2
          AND status != 'cancelled'
      `, [restaurantId, today]);

      const queueResult = await query(`
        SELECT 
          COUNT(*) as customers_served,
          AVG(estimated_wait_time) as avg_wait_time
        FROM queue
        WHERE restaurant_id = $1 
          AND DATE(joined_at) = $2
          AND status = 'seated'
      `, [restaurantId, today]);

      await query(`
        INSERT INTO analytics_daily (restaurant_id, date, total_revenue, total_orders, customers_served, avg_wait_time)
        VALUES ($1, $2, $3, $4, $5, $6)
        ON CONFLICT (restaurant_id, date)
        DO UPDATE SET 
          total_revenue = EXCLUDED.total_revenue,
          total_orders = EXCLUDED.total_orders,
          customers_served = EXCLUDED.customers_served,
          avg_wait_time = EXCLUDED.avg_wait_time
      `, [
        restaurantId,
        today,
        statsResult.rows[0].total_revenue,
        statsResult.rows[0].total_orders,
        queueResult.rows[0].customers_served || 0,
        queueResult.rows[0].avg_wait_time || 0
      ]);
    }

    res.json({ message: 'Daily analytics recorded successfully' });
  } catch (err) {
    next(err);
  }
});

export default router;
