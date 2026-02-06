import { useState, useContext } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import {
    Users,
    Clock,
    Phone,
    CheckCircle,
    XCircle,
    MessageCircle,
    ArrowRight,
    Search,
    Filter,
    Plus
} from 'lucide-react'
import { AppContext } from '../App'
import Sidebar from '../components/Sidebar'

export default function QueueManagement() {
    const { queue, setQueue, restaurants } = useContext(AppContext)
    const [searchQuery, setSearchQuery] = useState('')
    const [showAddModal, setShowAddModal] = useState(false)
    const [newEntry, setNewEntry] = useState({ name: '', phone: '', partySize: 2 })

    const restaurant = restaurants[0]

    const filteredQueue = queue.filter(entry =>
        entry.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
        entry.phone.includes(searchQuery)
    )

    const handleSeatGuest = (entryId) => {
        setQueue(queue.filter(entry => entry.id !== entryId))
    }

    const handleRemoveGuest = (entryId) => {
        setQueue(queue.filter(entry => entry.id !== entryId))
    }

    const handleAddToQueue = () => {
        if (newEntry.name && newEntry.phone) {
            const newQueueEntry = {
                id: Date.now(),
                name: newEntry.name,
                phone: newEntry.phone,
                partySize: newEntry.partySize,
                waitTime: (queue.length + 1) * 8,
                joinedAt: new Date()
            }
            setQueue([...queue, newQueueEntry])
            setNewEntry({ name: '', phone: '', partySize: 2 })
            setShowAddModal(false)
        }
    }

    const getTimeSinceJoined = (joinedAt) => {
        const now = new Date()
        const diff = Math.floor((now - new Date(joinedAt)) / 60000)
        return `${diff}m ago`
    }

    return (
        <div className="dashboard-layout">
            <Sidebar />

            <main className="main-content">
                <div className="dashboard-header">
                    <div>
                        <h1 className="dashboard-title">Queue Management</h1>
                        <p className="dashboard-subtitle">Manage your waiting customers in real-time</p>
                    </div>
                    <button className="btn btn-primary" onClick={() => setShowAddModal(true)}>
                        <Plus size={20} />
                        Add to Queue
                    </button>
                </div>

                {/* Quick Stats */}
                <div style={{ display: 'grid', gridTemplateColumns: 'repeat(4, 1fr)', gap: 'var(--space-lg)', marginBottom: 'var(--space-xl)' }}>
                    {[
                        { label: 'Total in Queue', value: queue.length, icon: <Users size={24} />, color: 'primary' },
                        { label: 'Avg Wait Time', value: '18m', icon: <Clock size={24} />, color: 'warning' },
                        { label: 'Seated Today', value: '47', icon: <CheckCircle size={24} />, color: 'success' },
                        { label: 'No Shows', value: '3', icon: <XCircle size={24} />, color: 'danger' }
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
                                background: `var(--${stat.color === 'danger' ? 'danger' : stat.color}-light, rgba(255,107,53,0.15))`,
                                display: 'flex',
                                alignItems: 'center',
                                justifyContent: 'center',
                                color: `var(--${stat.color})`
                            }}>
                                {stat.icon}
                            </div>
                            <div>
                                <h3 style={{ fontWeight: '700' }}>{stat.value}</h3>
                                <p style={{ color: 'var(--gray-400)', fontSize: '0.875rem' }}>{stat.label}</p>
                            </div>
                        </motion.div>
                    ))}
                </div>

                {/* Search and Filter */}
                <div className="glass-card-static" style={{ padding: 'var(--space-lg)', marginBottom: 'var(--space-lg)' }}>
                    <div style={{ display: 'flex', gap: 'var(--space-md)' }}>
                        <div style={{ flex: 1, position: 'relative' }}>
                            <Search size={20} style={{ position: 'absolute', left: 'var(--space-md)', top: '50%', transform: 'translateY(-50%)', color: 'var(--gray-400)' }} />
                            <input
                                type="text"
                                className="input-field"
                                style={{ paddingLeft: '48px', marginBottom: 0 }}
                                placeholder="Search by name or phone..."
                                value={searchQuery}
                                onChange={(e) => setSearchQuery(e.target.value)}
                            />
                        </div>
                        <button className="btn btn-secondary">
                            <Filter size={18} />
                            Filter
                        </button>
                    </div>
                </div>

                {/* Queue List */}
                <div className="glass-card-static" style={{ padding: 'var(--space-xl)' }}>
                    <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 'var(--space-lg)' }}>
                        <h4>Current Queue ({filteredQueue.length})</h4>
                        <div style={{ display: 'flex', gap: 'var(--space-sm)' }}>
                            <span className="badge badge-success">{restaurant.tables.filter(t => t.status === 'available').length} tables available</span>
                        </div>
                    </div>

                    <AnimatePresence>
                        {filteredQueue.length === 0 ? (
                            <motion.div
                                initial={{ opacity: 0 }}
                                animate={{ opacity: 1 }}
                                style={{ textAlign: 'center', padding: 'var(--space-3xl)', color: 'var(--gray-400)' }}
                            >
                                <Users size={64} style={{ marginBottom: 'var(--space-lg)', opacity: 0.3 }} />
                                <h4>No one in the queue</h4>
                                <p>Add customers manually or they can join via the app</p>
                            </motion.div>
                        ) : (
                            <div style={{ display: 'flex', flexDirection: 'column', gap: 'var(--space-md)' }}>
                                {filteredQueue.map((entry, index) => (
                                    <motion.div
                                        key={entry.id}
                                        layout
                                        initial={{ opacity: 0, x: -20 }}
                                        animate={{ opacity: 1, x: 0 }}
                                        exit={{ opacity: 0, x: 20, height: 0 }}
                                        transition={{ delay: index * 0.05 }}
                                        style={{
                                            display: 'flex',
                                            alignItems: 'center',
                                            gap: 'var(--space-lg)',
                                            padding: 'var(--space-lg)',
                                            background: 'rgba(255,255,255,0.03)',
                                            borderRadius: 'var(--radius-xl)',
                                            border: index === 0 ? '2px solid var(--primary)' : '1px solid var(--glass-border)'
                                        }}
                                    >
                                        {/* Position */}
                                        <div style={{
                                            width: '48px',
                                            height: '48px',
                                            background: index === 0 ? 'var(--primary-gradient)' : 'rgba(255,255,255,0.1)',
                                            borderRadius: 'var(--radius-full)',
                                            display: 'flex',
                                            alignItems: 'center',
                                            justifyContent: 'center',
                                            fontWeight: '800',
                                            fontSize: '1.25rem',
                                            flexShrink: 0
                                        }}>
                                            {index + 1}
                                        </div>

                                        {/* Guest Info */}
                                        <div style={{ flex: 1 }}>
                                            <div style={{ display: 'flex', alignItems: 'center', gap: 'var(--space-md)', marginBottom: 'var(--space-xs)' }}>
                                                <h5 style={{ fontWeight: '600' }}>{entry.name}</h5>
                                                {index === 0 && (
                                                    <span className="badge badge-success">Next Up</span>
                                                )}
                                            </div>
                                            <div style={{ display: 'flex', gap: 'var(--space-lg)', color: 'var(--gray-400)', fontSize: '0.875rem' }}>
                                                <span style={{ display: 'flex', alignItems: 'center', gap: 'var(--space-xs)' }}>
                                                    <Users size={16} /> {entry.partySize} guests
                                                </span>
                                                <span style={{ display: 'flex', alignItems: 'center', gap: 'var(--space-xs)' }}>
                                                    <Phone size={16} /> {entry.phone}
                                                </span>
                                                <span style={{ display: 'flex', alignItems: 'center', gap: 'var(--space-xs)' }}>
                                                    <Clock size={16} /> Joined {getTimeSinceJoined(entry.joinedAt)}
                                                </span>
                                            </div>
                                        </div>

                                        {/* Wait Time */}
                                        <div style={{ textAlign: 'center', padding: '0 var(--space-lg)' }}>
                                            <div style={{ fontSize: '1.5rem', fontWeight: '700', color: 'var(--primary)' }}>{entry.waitTime}m</div>
                                            <div style={{ fontSize: '0.75rem', color: 'var(--gray-500)' }}>Est. wait</div>
                                        </div>

                                        {/* Actions */}
                                        <div style={{ display: 'flex', gap: 'var(--space-sm)' }}>
                                            <button
                                                className="btn btn-secondary btn-sm"
                                                title="Send SMS"
                                            >
                                                <MessageCircle size={18} />
                                            </button>
                                            <button
                                                className="btn btn-primary btn-sm"
                                                onClick={() => handleSeatGuest(entry.id)}
                                            >
                                                <CheckCircle size={18} />
                                                Seat
                                            </button>
                                            <button
                                                className="btn btn-ghost btn-sm"
                                                style={{ color: 'var(--danger)' }}
                                                onClick={() => handleRemoveGuest(entry.id)}
                                            >
                                                <XCircle size={18} />
                                            </button>
                                        </div>
                                    </motion.div>
                                ))}
                            </div>
                        )}
                    </AnimatePresence>
                </div>
            </main>

            {/* Add to Queue Modal */}
            <AnimatePresence>
                {showAddModal && (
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
                        onClick={() => setShowAddModal(false)}
                    >
                        <motion.div
                            className="glass-card"
                            initial={{ scale: 0.9, opacity: 0 }}
                            animate={{ scale: 1, opacity: 1 }}
                            exit={{ scale: 0.9, opacity: 0 }}
                            style={{
                                padding: 'var(--space-xl)',
                                maxWidth: '450px',
                                width: '100%'
                            }}
                            onClick={(e) => e.stopPropagation()}
                        >
                            <h3 style={{ marginBottom: 'var(--space-lg)' }}>Add to Queue</h3>

                            <div className="input-group">
                                <label className="input-label">Guest Name</label>
                                <input
                                    type="text"
                                    className="input-field"
                                    placeholder="Enter guest name"
                                    value={newEntry.name}
                                    onChange={(e) => setNewEntry({ ...newEntry, name: e.target.value })}
                                />
                            </div>

                            <div className="input-group">
                                <label className="input-label">Phone Number</label>
                                <input
                                    type="tel"
                                    className="input-field"
                                    placeholder="For notifications"
                                    value={newEntry.phone}
                                    onChange={(e) => setNewEntry({ ...newEntry, phone: e.target.value })}
                                />
                            </div>

                            <div className="input-group">
                                <label className="input-label">Party Size</label>
                                <div style={{ display: 'flex', gap: 'var(--space-sm)' }}>
                                    {[1, 2, 3, 4, 5, 6, 7, 8].map((size) => (
                                        <button
                                            key={size}
                                            className={`btn ${newEntry.partySize === size ? 'btn-primary' : 'btn-secondary'} btn-sm`}
                                            onClick={() => setNewEntry({ ...newEntry, partySize: size })}
                                            style={{ flex: 1 }}
                                        >
                                            {size}
                                        </button>
                                    ))}
                                </div>
                            </div>

                            <div style={{ display: 'flex', gap: 'var(--space-md)', marginTop: 'var(--space-xl)' }}>
                                <button
                                    className="btn btn-secondary"
                                    style={{ flex: 1 }}
                                    onClick={() => setShowAddModal(false)}
                                >
                                    Cancel
                                </button>
                                <button
                                    className="btn btn-primary"
                                    style={{ flex: 1 }}
                                    onClick={handleAddToQueue}
                                    disabled={!newEntry.name || !newEntry.phone}
                                >
                                    <Plus size={18} />
                                    Add Guest
                                </button>
                            </div>
                        </motion.div>
                    </motion.div>
                )}
            </AnimatePresence>
        </div>
    )
}
