import { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import {
    Clock,
    Check,
    ChefHat,
    Utensils,
    XCircle,
    Filter,
    Search,
    Eye,
    Bell,
    X
} from 'lucide-react'
import Sidebar from '../components/Sidebar'

export default function Orders() {
    const [activeFilter, setActiveFilter] = useState('all')
    const [searchQuery, setSearchQuery] = useState('')
    const [selectedOrder, setSelectedOrder] = useState(null)

    const [orders, setOrders] = useState([
        {
            id: 'ORD-001',
            table: 3,
            customer: 'Smith',
            items: [
                { name: 'Truffle Risotto', quantity: 2, price: 28.99 },
                { name: 'Caprese Salad', quantity: 1, price: 14.99 },
                { name: 'Tiramisu', quantity: 2, price: 10.99 },
            ],
            status: 'preparing',
            total: 94.95,
            time: '5 min ago',
            isPreorder: false
        },
        {
            id: 'ORD-002',
            table: 7,
            customer: 'Johnson',
            items: [
                { name: 'Lobster Linguine', quantity: 1, price: 42.99 },
                { name: 'Bruschetta Trio', quantity: 1, price: 12.99 },
            ],
            status: 'pending',
            total: 55.98,
            time: '2 min ago',
            isPreorder: true
        },
        {
            id: 'ORD-003',
            table: 1,
            customer: 'Williams',
            items: [
                { name: 'Osso Buco', quantity: 2, price: 38.99 },
                { name: 'Aperol Spritz', quantity: 2, price: 12.99 },
            ],
            status: 'ready',
            total: 103.96,
            time: '12 min ago',
            isPreorder: false
        },
        {
            id: 'ORD-004',
            table: 5,
            customer: 'Davis',
            items: [
                { name: 'Grilled Branzino', quantity: 3, price: 34.99 },
                { name: 'Panna Cotta', quantity: 3, price: 9.99 },
            ],
            status: 'served',
            total: 134.94,
            time: '25 min ago',
            isPreorder: false
        },
        {
            id: 'ORD-005',
            table: 9,
            customer: 'Chen',
            items: [
                { name: 'Arancini', quantity: 2, price: 11.99 },
                { name: 'Italian Espresso', quantity: 2, price: 4.99 },
            ],
            status: 'cancelled',
            total: 33.96,
            time: '30 min ago',
            isPreorder: true
        },
    ])

    const statusConfig = {
        pending: { label: 'Pending', color: '#f59e0b', icon: <Clock size={16} /> },
        preparing: { label: 'Preparing', color: '#FF6B35', icon: <ChefHat size={16} /> },
        ready: { label: 'Ready', color: '#22c55e', icon: <Check size={16} /> },
        served: { label: 'Served', color: '#3b82f6', icon: <Utensils size={16} /> },
        cancelled: { label: 'Cancelled', color: '#ef4444', icon: <XCircle size={16} /> },
    }

    const filters = [
        { id: 'all', label: 'All Orders' },
        { id: 'pending', label: 'Pending' },
        { id: 'preparing', label: 'Preparing' },
        { id: 'ready', label: 'Ready' },
        { id: 'served', label: 'Served' },
    ]

    const filteredOrders = orders
        .filter(order => activeFilter === 'all' || order.status === activeFilter)
        .filter(order =>
            order.id.toLowerCase().includes(searchQuery.toLowerCase()) ||
            order.customer.toLowerCase().includes(searchQuery.toLowerCase())
        )

    const stats = {
        pending: orders.filter(o => o.status === 'pending').length,
        preparing: orders.filter(o => o.status === 'preparing').length,
        ready: orders.filter(o => o.status === 'ready').length,
        totalRevenue: orders.filter(o => o.status !== 'cancelled').reduce((sum, o) => sum + o.total, 0)
    }

    const updateOrderStatus = (orderId, newStatus) => {
        setOrders(prev => prev.map(o =>
            o.id === orderId ? { ...o, status: newStatus } : o
        ))
    }

    return (
        <div className="dashboard-layout">
            <Sidebar />

            <main className="main-content">
                <div className="dashboard-header">
                    <div>
                        <h1 className="dashboard-title">Orders</h1>
                        <p className="dashboard-subtitle">Manage incoming and active orders</p>
                    </div>
                </div>

                {/* Quick Stats */}
                <div style={{ display: 'grid', gridTemplateColumns: 'repeat(4, 1fr)', gap: 'var(--space-lg)', marginBottom: 'var(--space-xl)' }}>
                    {[
                        { label: 'Pending', value: stats.pending, color: '#f59e0b', icon: <Clock size={24} /> },
                        { label: 'Preparing', value: stats.preparing, color: '#FF6B35', icon: <ChefHat size={24} /> },
                        { label: 'Ready to Serve', value: stats.ready, color: '#22c55e', icon: <Check size={24} /> },
                        { label: 'Today\'s Revenue', value: `$${stats.totalRevenue.toFixed(2)}`, color: 'var(--primary)', icon: <Utensils size={24} /> },
                    ].map((stat, index) => (
                        <motion.div
                            key={index}
                            className="glass-card"
                            style={{ padding: 'var(--space-lg)', display: 'flex', alignItems: 'center', gap: 'var(--space-md)' }}
                            initial={{ opacity: 0, y: 20 }}
                            animate={{ opacity: 1, y: 0 }}
                            transition={{ delay: index * 0.1 }}
                        >
                            <div style={{
                                width: '56px',
                                height: '56px',
                                borderRadius: 'var(--radius-lg)',
                                background: `${stat.color}20`,
                                display: 'flex',
                                alignItems: 'center',
                                justifyContent: 'center',
                                color: stat.color
                            }}>
                                {stat.icon}
                            </div>
                            <div>
                                <h3 style={{ fontWeight: '700', color: stat.color }}>{stat.value}</h3>
                                <p style={{ color: 'var(--gray-400)', fontSize: '0.875rem' }}>{stat.label}</p>
                            </div>
                        </motion.div>
                    ))}
                </div>

                {/* Filters and Search */}
                <div className="glass-card-static" style={{ padding: 'var(--space-lg)', marginBottom: 'var(--space-lg)' }}>
                    <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', gap: 'var(--space-lg)' }}>
                        <div style={{ display: 'flex', gap: 'var(--space-sm)' }}>
                            {filters.map(filter => (
                                <button
                                    key={filter.id}
                                    className={`btn ${activeFilter === filter.id ? 'btn-primary' : 'btn-secondary'} btn-sm`}
                                    onClick={() => setActiveFilter(filter.id)}
                                >
                                    {filter.label}
                                </button>
                            ))}
                        </div>
                        <div style={{ position: 'relative', width: '300px' }}>
                            <Search size={18} style={{ position: 'absolute', left: 'var(--space-md)', top: '50%', transform: 'translateY(-50%)', color: 'var(--gray-400)' }} />
                            <input
                                type="text"
                                className="input-field"
                                style={{ paddingLeft: '44px', marginBottom: 0 }}
                                placeholder="Search orders..."
                                value={searchQuery}
                                onChange={(e) => setSearchQuery(e.target.value)}
                            />
                        </div>
                    </div>
                </div>

                {/* Orders List */}
                <div className="glass-card-static" style={{ padding: 'var(--space-xl)' }}>
                    <div style={{ display: 'flex', flexDirection: 'column', gap: 'var(--space-md)' }}>
                        <AnimatePresence>
                            {filteredOrders.map((order, index) => (
                                <motion.div
                                    key={order.id}
                                    layout
                                    initial={{ opacity: 0, y: 20 }}
                                    animate={{ opacity: 1, y: 0 }}
                                    exit={{ opacity: 0, x: -100 }}
                                    transition={{ delay: index * 0.03 }}
                                    style={{
                                        display: 'flex',
                                        alignItems: 'center',
                                        gap: 'var(--space-lg)',
                                        padding: 'var(--space-lg)',
                                        background: 'rgba(255,255,255,0.03)',
                                        borderRadius: 'var(--radius-xl)',
                                        border: '1px solid var(--glass-border)'
                                    }}
                                >
                                    {/* Order ID and Status */}
                                    <div style={{ width: '140px' }}>
                                        <div style={{ fontWeight: '600', marginBottom: '4px' }}>{order.id}</div>
                                        <div style={{
                                            display: 'inline-flex',
                                            alignItems: 'center',
                                            gap: '4px',
                                            padding: '4px 10px',
                                            borderRadius: 'var(--radius-full)',
                                            background: `${statusConfig[order.status].color}20`,
                                            color: statusConfig[order.status].color,
                                            fontSize: '0.75rem',
                                            fontWeight: '500'
                                        }}>
                                            {statusConfig[order.status].icon}
                                            {statusConfig[order.status].label}
                                        </div>
                                    </div>

                                    {/* Table and Customer */}
                                    <div style={{ width: '120px' }}>
                                        <div style={{ fontWeight: '500' }}>Table {order.table}</div>
                                        <div style={{ color: 'var(--gray-400)', fontSize: '0.875rem' }}>{order.customer}</div>
                                    </div>

                                    {/* Items Preview */}
                                    <div style={{ flex: 1 }}>
                                        <div style={{ color: 'var(--gray-300)', fontSize: '0.875rem' }}>
                                            {order.items.map(i => `${i.quantity}x ${i.name}`).join(', ')}
                                        </div>
                                        {order.isPreorder && (
                                            <span style={{
                                                display: 'inline-block',
                                                marginTop: '4px',
                                                padding: '2px 8px',
                                                borderRadius: 'var(--radius-sm)',
                                                background: 'rgba(139, 92, 246, 0.2)',
                                                color: '#8b5cf6',
                                                fontSize: '0.75rem'
                                            }}>
                                                Pre-order
                                            </span>
                                        )}
                                    </div>

                                    {/* Total and Time */}
                                    <div style={{ textAlign: 'right', width: '100px' }}>
                                        <div style={{ fontWeight: '600', color: 'var(--primary)' }}>${order.total.toFixed(2)}</div>
                                        <div style={{ color: 'var(--gray-500)', fontSize: '0.75rem' }}>{order.time}</div>
                                    </div>

                                    {/* Actions */}
                                    <div style={{ display: 'flex', gap: 'var(--space-sm)' }}>
                                        <button
                                            className="btn btn-ghost btn-sm"
                                            onClick={() => setSelectedOrder(order)}
                                        >
                                            <Eye size={16} />
                                        </button>
                                        {order.status === 'pending' && (
                                            <button
                                                className="btn btn-primary btn-sm"
                                                onClick={() => updateOrderStatus(order.id, 'preparing')}
                                            >
                                                Start
                                            </button>
                                        )}
                                        {order.status === 'preparing' && (
                                            <button
                                                className="btn btn-primary btn-sm"
                                                onClick={() => updateOrderStatus(order.id, 'ready')}
                                            >
                                                Ready
                                            </button>
                                        )}
                                        {order.status === 'ready' && (
                                            <button
                                                className="btn btn-primary btn-sm"
                                                onClick={() => updateOrderStatus(order.id, 'served')}
                                            >
                                                Serve
                                            </button>
                                        )}
                                    </div>
                                </motion.div>
                            ))}
                        </AnimatePresence>

                        {filteredOrders.length === 0 && (
                            <div style={{ textAlign: 'center', padding: 'var(--space-3xl)', color: 'var(--gray-400)' }}>
                                <Utensils size={64} style={{ marginBottom: 'var(--space-lg)', opacity: 0.3 }} />
                                <h4>No orders found</h4>
                                <p>Adjust your filters or wait for new orders</p>
                            </div>
                        )}
                    </div>
                </div>
            </main>

            {/* Order Detail Modal */}
            <AnimatePresence>
                {selectedOrder && (
                    <motion.div
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        exit={{ opacity: 0 }}
                        style={{
                            position: 'fixed',
                            inset: 0,
                            background: 'rgba(0,0,0,0.7)',
                            zIndex: 1100,
                            display: 'flex',
                            alignItems: 'center',
                            justifyContent: 'center',
                            padding: 'var(--space-lg)'
                        }}
                        onClick={() => setSelectedOrder(null)}
                    >
                        <motion.div
                            className="glass-card"
                            initial={{ scale: 0.9, opacity: 0 }}
                            animate={{ scale: 1, opacity: 1 }}
                            exit={{ scale: 0.9, opacity: 0 }}
                            style={{ padding: 'var(--space-xl)', maxWidth: '500px', width: '100%' }}
                            onClick={(e) => e.stopPropagation()}
                        >
                            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 'var(--space-lg)' }}>
                                <h3>{selectedOrder.id}</h3>
                                <button className="btn btn-ghost btn-icon" onClick={() => setSelectedOrder(null)}>
                                    <X size={24} />
                                </button>
                            </div>

                            <div style={{ marginBottom: 'var(--space-lg)' }}>
                                <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: 'var(--space-sm)' }}>
                                    <span style={{ color: 'var(--gray-400)' }}>Table</span>
                                    <span>{selectedOrder.table}</span>
                                </div>
                                <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: 'var(--space-sm)' }}>
                                    <span style={{ color: 'var(--gray-400)' }}>Customer</span>
                                    <span>{selectedOrder.customer}</span>
                                </div>
                                <div style={{ display: 'flex', justifyContent: 'space-between' }}>
                                    <span style={{ color: 'var(--gray-400)' }}>Status</span>
                                    <span style={{ color: statusConfig[selectedOrder.status].color }}>
                                        {statusConfig[selectedOrder.status].label}
                                    </span>
                                </div>
                            </div>

                            <h4 style={{ marginBottom: 'var(--space-md)' }}>Items</h4>
                            <div style={{ display: 'flex', flexDirection: 'column', gap: 'var(--space-sm)', marginBottom: 'var(--space-lg)' }}>
                                {selectedOrder.items.map((item, i) => (
                                    <div key={i} style={{ display: 'flex', justifyContent: 'space-between', padding: 'var(--space-sm)', background: 'rgba(255,255,255,0.03)', borderRadius: 'var(--radius-md)' }}>
                                        <span>{item.quantity}x {item.name}</span>
                                        <span style={{ color: 'var(--gray-400)' }}>${(item.price * item.quantity).toFixed(2)}</span>
                                    </div>
                                ))}
                            </div>

                            <div style={{ display: 'flex', justifyContent: 'space-between', padding: 'var(--space-md)', background: 'rgba(255,107,53,0.1)', borderRadius: 'var(--radius-lg)' }}>
                                <span style={{ fontWeight: '600' }}>Total</span>
                                <span style={{ fontWeight: '700', color: 'var(--primary)' }}>${selectedOrder.total.toFixed(2)}</span>
                            </div>
                        </motion.div>
                    </motion.div>
                )}
            </AnimatePresence>
        </div>
    )
}
