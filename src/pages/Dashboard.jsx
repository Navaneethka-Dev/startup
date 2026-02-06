import { useState, useContext } from 'react'
import { Link, useLocation } from 'react-router-dom'
import { motion } from 'framer-motion'
import {
    LayoutDashboard,
    Users,
    UtensilsCrossed,
    BarChart3,
    Settings,
    Bell,
    Search,
    TrendingUp,
    Clock,
    DollarSign,
    ChefHat,
    Timer,
    AlertCircle,
    CheckCircle,
    XCircle
} from 'lucide-react'
import { AppContext } from '../App'
import Sidebar from '../components/Sidebar'

export default function Dashboard() {
    const { restaurants, queue } = useContext(AppContext)
    const [selectedTable, setSelectedTable] = useState(null)

    // Using first restaurant as demo
    const restaurant = restaurants[0]
    const tables = restaurant.tables

    const stats = [
        {
            icon: <Users size={24} />,
            value: queue.length,
            label: 'In Queue',
            color: 'primary',
            trend: '+12%'
        },
        {
            icon: <CheckCircle size={24} />,
            value: tables.filter(t => t.status === 'available').length,
            label: 'Available Tables',
            color: 'success',
            trend: ''
        },
        {
            icon: <Clock size={24} />,
            value: '23m',
            label: 'Avg Wait Time',
            color: 'warning',
            trend: '-8%'
        },
        {
            icon: <DollarSign size={24} />,
            value: '$2,847',
            label: "Today's Revenue",
            color: 'info',
            trend: '+18%'
        }
    ]

    const recentOrders = [
        { id: 1, table: 3, items: 4, total: 89.50, status: 'preparing', time: '5m ago' },
        { id: 2, table: 7, items: 2, total: 45.00, status: 'served', time: '12m ago' },
        { id: 3, table: 2, items: 6, total: 156.75, status: 'preparing', time: '8m ago' },
        { id: 4, table: 9, items: 3, total: 67.25, status: 'pending', time: '2m ago' },
    ]

    const alerts = [
        { type: 'warning', message: 'Table 5 has been occupied for 2+ hours', time: '5m ago' },
        { type: 'info', message: 'Pre-order received for queue #3', time: '10m ago' },
        { type: 'success', message: 'Table 4 is now available', time: '12m ago' },
    ]

    return (
        <div className="dashboard-layout">
            <Sidebar />

            <main className="main-content">
                {/* Header */}
                <div className="dashboard-header">
                    <div>
                        <h1 className="dashboard-title">Dashboard</h1>
                        <p className="dashboard-subtitle">Welcome back! Here's what's happening today.</p>
                    </div>
                    <div style={{ display: 'flex', alignItems: 'center', gap: 'var(--space-md)' }}>
                        <div style={{ position: 'relative' }}>
                            <button className="btn btn-secondary btn-icon">
                                <Bell size={20} />
                            </button>
                            <span style={{
                                position: 'absolute',
                                top: '-5px',
                                right: '-5px',
                                width: '18px',
                                height: '18px',
                                background: 'var(--danger)',
                                borderRadius: '50%',
                                fontSize: '0.7rem',
                                display: 'flex',
                                alignItems: 'center',
                                justifyContent: 'center'
                            }}>3</span>
                        </div>
                        <div style={{
                            width: '45px',
                            height: '45px',
                            background: 'var(--primary-gradient)',
                            borderRadius: 'var(--radius-full)',
                            display: 'flex',
                            alignItems: 'center',
                            justifyContent: 'center',
                            fontWeight: '700'
                        }}>
                            M
                        </div>
                    </div>
                </div>

                {/* Stats Cards */}
                <div className="dashboard-stats">
                    {stats.map((stat, index) => (
                        <motion.div
                            key={index}
                            className="dashboard-stat-card glass-card"
                            initial={{ opacity: 0, y: 20 }}
                            animate={{ opacity: 1, y: 0 }}
                            transition={{ delay: index * 0.1 }}
                        >
                            <div className={`stat-icon ${stat.color}`}>
                                {stat.icon}
                            </div>
                            <div className="stat-content">
                                <h4>{stat.value}</h4>
                                <p>{stat.label}</p>
                                {stat.trend && (
                                    <span style={{
                                        fontSize: '0.75rem',
                                        color: stat.trend.startsWith('+') ? 'var(--success)' : 'var(--danger)'
                                    }}>
                                        {stat.trend} from yesterday
                                    </span>
                                )}
                            </div>
                        </motion.div>
                    ))}
                </div>

                {/* Main Grid */}
                <div className="dashboard-grid">
                    {/* Floor Map */}
                    <motion.div
                        className="floor-map-card glass-card-static"
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ delay: 0.2 }}
                    >
                        <div className="floor-map-header">
                            <div>
                                <h4>Floor Management</h4>
                                <p style={{ color: 'var(--gray-400)', fontSize: '0.875rem' }}>
                                    Real-time table status with AI predictions
                                </p>
                            </div>
                            <span className="badge badge-success">
                                <span style={{
                                    width: '8px',
                                    height: '8px',
                                    background: 'var(--success)',
                                    borderRadius: '50%',
                                    display: 'inline-block',
                                    marginRight: '6px',
                                    animation: 'pulse 2s infinite'
                                }}></span>
                                Live
                            </span>
                        </div>

                        <div className="floor-map-grid">
                            {tables.map((table) => (
                                <motion.div
                                    key={table.id}
                                    className={`dashboard-table ${table.status}`}
                                    whileHover={{ scale: 1.05 }}
                                    whileTap={{ scale: 0.95 }}
                                    onClick={() => setSelectedTable(table)}
                                    style={{ cursor: 'pointer' }}
                                >
                                    <div className="table-number">T{table.number}</div>
                                    <div className="table-capacity">{table.seats} seats</div>
                                    {table.status === 'occupied' && table.timeLeft && (
                                        <div className="table-time">~{table.timeLeft}m left</div>
                                    )}
                                </motion.div>
                            ))}
                        </div>

                        {/* Legend */}
                        <div style={{
                            display: 'flex',
                            justifyContent: 'center',
                            gap: 'var(--space-xl)',
                            marginTop: 'var(--space-lg)',
                            paddingTop: 'var(--space-lg)',
                            borderTop: '1px solid var(--glass-border)'
                        }}>
                            <div style={{ display: 'flex', alignItems: 'center', gap: 'var(--space-xs)' }}>
                                <div style={{ width: '16px', height: '16px', background: 'var(--success)', borderRadius: 'var(--radius-sm)' }}></div>
                                <span style={{ color: 'var(--gray-400)', fontSize: '0.875rem' }}>Available</span>
                            </div>
                            <div style={{ display: 'flex', alignItems: 'center', gap: 'var(--space-xs)' }}>
                                <div style={{ width: '16px', height: '16px', background: 'var(--danger)', borderRadius: 'var(--radius-sm)' }}></div>
                                <span style={{ color: 'var(--gray-400)', fontSize: '0.875rem' }}>Occupied</span>
                            </div>
                            <div style={{ display: 'flex', alignItems: 'center', gap: 'var(--space-xs)' }}>
                                <div style={{ width: '16px', height: '16px', background: 'var(--warning)', borderRadius: 'var(--radius-sm)' }}></div>
                                <span style={{ color: 'var(--gray-400)', fontSize: '0.875rem' }}>Reserved</span>
                            </div>
                        </div>
                    </motion.div>

                    {/* Right Panel */}
                    <div style={{ display: 'flex', flexDirection: 'column', gap: 'var(--space-lg)' }}>
                        {/* Queue Panel */}
                        <motion.div
                            className="queue-panel glass-card-static"
                            initial={{ opacity: 0, x: 20 }}
                            animate={{ opacity: 1, x: 0 }}
                            transition={{ delay: 0.3 }}
                        >
                            <div className="queue-header">
                                <h4>Waiting Queue</h4>
                                <span className="queue-count">{queue.length} waiting</span>
                            </div>

                            <div className="queue-list">
                                {queue.slice(0, 4).map((entry, index) => (
                                    <motion.div
                                        key={entry.id}
                                        className="queue-item"
                                        initial={{ opacity: 0, x: 20 }}
                                        animate={{ opacity: 1, x: 0 }}
                                        transition={{ delay: 0.1 * index }}
                                    >
                                        <div className="queue-position">{index + 1}</div>
                                        <div className="queue-info">
                                            <div className="queue-name">{entry.name}</div>
                                            <div className="queue-details">
                                                <span><Users size={14} /> {entry.partySize}</span>
                                                <span>{entry.phone}</span>
                                            </div>
                                        </div>
                                        <div className="queue-wait">
                                            <div className="wait-time">{entry.waitTime}m</div>
                                            <div className="wait-label">est. wait</div>
                                        </div>
                                    </motion.div>
                                ))}
                            </div>

                            <Link to="/dashboard/queue" className="btn btn-secondary" style={{ width: '100%', marginTop: 'var(--space-md)' }}>
                                Manage Queue
                            </Link>
                        </motion.div>

                        {/* Alerts Panel */}
                        <motion.div
                            className="glass-card-static"
                            style={{ padding: 'var(--space-lg)' }}
                            initial={{ opacity: 0, x: 20 }}
                            animate={{ opacity: 1, x: 0 }}
                            transition={{ delay: 0.4 }}
                        >
                            <h4 style={{ marginBottom: 'var(--space-md)' }}>Recent Alerts</h4>
                            <div style={{ display: 'flex', flexDirection: 'column', gap: 'var(--space-sm)' }}>
                                {alerts.map((alert, index) => (
                                    <div key={index} style={{
                                        display: 'flex',
                                        alignItems: 'flex-start',
                                        gap: 'var(--space-sm)',
                                        padding: 'var(--space-sm)',
                                        background: 'rgba(255,255,255,0.03)',
                                        borderRadius: 'var(--radius-md)',
                                        borderLeft: `3px solid ${alert.type === 'warning' ? 'var(--warning)' :
                                                alert.type === 'success' ? 'var(--success)' :
                                                    'var(--info)'
                                            }`
                                    }}>
                                        {alert.type === 'warning' && <AlertCircle size={18} color="var(--warning)" />}
                                        {alert.type === 'success' && <CheckCircle size={18} color="var(--success)" />}
                                        {alert.type === 'info' && <Bell size={18} color="var(--info)" />}
                                        <div style={{ flex: 1 }}>
                                            <p style={{ fontSize: '0.875rem', marginBottom: '2px' }}>{alert.message}</p>
                                            <span style={{ fontSize: '0.75rem', color: 'var(--gray-500)' }}>{alert.time}</span>
                                        </div>
                                    </div>
                                ))}
                            </div>
                        </motion.div>
                    </div>
                </div>

                {/* Recent Orders */}
                <motion.div
                    className="glass-card-static"
                    style={{ padding: 'var(--space-xl)', marginTop: 'var(--space-xl)' }}
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: 0.5 }}
                >
                    <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 'var(--space-lg)' }}>
                        <h4>Recent Orders</h4>
                        <button className="btn btn-secondary btn-sm">View All</button>
                    </div>

                    <div style={{ overflowX: 'auto' }}>
                        <table style={{ width: '100%', borderCollapse: 'collapse' }}>
                            <thead>
                                <tr style={{ borderBottom: '1px solid var(--glass-border)' }}>
                                    <th style={{ padding: 'var(--space-md)', textAlign: 'left', color: 'var(--gray-400)', fontWeight: '500', fontSize: '0.875rem' }}>Order ID</th>
                                    <th style={{ padding: 'var(--space-md)', textAlign: 'left', color: 'var(--gray-400)', fontWeight: '500', fontSize: '0.875rem' }}>Table</th>
                                    <th style={{ padding: 'var(--space-md)', textAlign: 'left', color: 'var(--gray-400)', fontWeight: '500', fontSize: '0.875rem' }}>Items</th>
                                    <th style={{ padding: 'var(--space-md)', textAlign: 'left', color: 'var(--gray-400)', fontWeight: '500', fontSize: '0.875rem' }}>Total</th>
                                    <th style={{ padding: 'var(--space-md)', textAlign: 'left', color: 'var(--gray-400)', fontWeight: '500', fontSize: '0.875rem' }}>Status</th>
                                    <th style={{ padding: 'var(--space-md)', textAlign: 'left', color: 'var(--gray-400)', fontWeight: '500', fontSize: '0.875rem' }}>Time</th>
                                </tr>
                            </thead>
                            <tbody>
                                {recentOrders.map((order) => (
                                    <tr key={order.id} style={{ borderBottom: '1px solid var(--glass-border)' }}>
                                        <td style={{ padding: 'var(--space-md)', fontWeight: '500' }}>#{order.id.toString().padStart(4, '0')}</td>
                                        <td style={{ padding: 'var(--space-md)' }}>Table {order.table}</td>
                                        <td style={{ padding: 'var(--space-md)' }}>{order.items} items</td>
                                        <td style={{ padding: 'var(--space-md)', color: 'var(--primary)', fontWeight: '600' }}>${order.total.toFixed(2)}</td>
                                        <td style={{ padding: 'var(--space-md)' }}>
                                            <span className={`badge badge-${order.status === 'served' ? 'success' :
                                                    order.status === 'preparing' ? 'warning' :
                                                        'info'
                                                }`}>
                                                {order.status}
                                            </span>
                                        </td>
                                        <td style={{ padding: 'var(--space-md)', color: 'var(--gray-400)' }}>{order.time}</td>
                                    </tr>
                                ))}
                            </tbody>
                        </table>
                    </div>
                </motion.div>
            </main>
        </div>
    )
}
