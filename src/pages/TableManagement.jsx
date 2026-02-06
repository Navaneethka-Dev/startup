import { useState, useContext } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import {
    Plus,
    Edit2,
    Trash2,
    Users,
    Clock,
    Save,
    X,
    Grid3X3,
    List,
    RefreshCw
} from 'lucide-react'
import { AppContext } from '../App'
import Sidebar from '../components/Sidebar'

export default function TableManagement() {
    const { restaurants } = useContext(AppContext)
    const [viewMode, setViewMode] = useState('grid')
    const [showAddModal, setShowAddModal] = useState(false)
    const [editingTable, setEditingTable] = useState(null)
    const [selectedTable, setSelectedTable] = useState(null)

    const restaurant = restaurants[0]

    // Sample tables data
    const [tables, setTables] = useState([
        { id: '1', number: 1, seats: 2, status: 'available', section: 'Window' },
        { id: '2', number: 2, seats: 2, status: 'occupied', section: 'Window', timeLeft: 15, customer: 'Johnson' },
        { id: '3', number: 3, seats: 4, status: 'occupied', section: 'Main', timeLeft: 25, customer: 'Smith' },
        { id: '4', number: 4, seats: 4, status: 'available', section: 'Main' },
        { id: '5', number: 5, seats: 6, status: 'reserved', section: 'Private', reservationTime: '7:30 PM' },
        { id: '6', number: 6, seats: 6, status: 'occupied', section: 'Main', timeLeft: 10, customer: 'Williams' },
        { id: '7', number: 7, seats: 8, status: 'available', section: 'Private' },
        { id: '8', number: 8, seats: 2, status: 'cleaning', section: 'Bar' },
        { id: '9', number: 9, seats: 4, status: 'occupied', section: 'Bar', timeLeft: 5, customer: 'Davis' },
        { id: '10', number: 10, seats: 4, status: 'available', section: 'Bar' },
    ])

    const statusColors = {
        available: { bg: 'rgba(34, 197, 94, 0.15)', border: '#22c55e', text: 'Available' },
        occupied: { bg: 'rgba(255, 107, 53, 0.15)', border: '#FF6B35', text: 'Occupied' },
        reserved: { bg: 'rgba(139, 92, 246, 0.15)', border: '#8b5cf6', text: 'Reserved' },
        cleaning: { bg: 'rgba(245, 158, 11, 0.15)', border: '#f59e0b', text: 'Cleaning' },
    }

    const sections = ['All', 'Window', 'Main', 'Private', 'Bar']
    const [activeSection, setActiveSection] = useState('All')

    const filteredTables = tables.filter(t =>
        activeSection === 'All' || t.section === activeSection
    )

    const stats = {
        available: tables.filter(t => t.status === 'available').length,
        occupied: tables.filter(t => t.status === 'occupied').length,
        reserved: tables.filter(t => t.status === 'reserved').length,
        total: tables.length
    }

    const updateTableStatus = (tableId, newStatus) => {
        setTables(prev => prev.map(t =>
            t.id === tableId ? { ...t, status: newStatus } : t
        ))
        setSelectedTable(null)
    }

    return (
        <div className="dashboard-layout">
            <Sidebar />

            <main className="main-content">
                <div className="dashboard-header">
                    <div>
                        <h1 className="dashboard-title">Table Management</h1>
                        <p className="dashboard-subtitle">Manage your restaurant floor layout</p>
                    </div>
                    <div style={{ display: 'flex', gap: 'var(--space-md)' }}>
                        <div style={{ display: 'flex', borderRadius: 'var(--radius-md)', overflow: 'hidden', border: '1px solid var(--glass-border)' }}>
                            <button
                                className={`btn btn-sm ${viewMode === 'grid' ? 'btn-primary' : 'btn-ghost'}`}
                                onClick={() => setViewMode('grid')}
                                style={{ borderRadius: 0 }}
                            >
                                <Grid3X3 size={18} />
                            </button>
                            <button
                                className={`btn btn-sm ${viewMode === 'list' ? 'btn-primary' : 'btn-ghost'}`}
                                onClick={() => setViewMode('list')}
                                style={{ borderRadius: 0 }}
                            >
                                <List size={18} />
                            </button>
                        </div>
                        <button className="btn btn-primary" onClick={() => setShowAddModal(true)}>
                            <Plus size={20} />
                            Add Table
                        </button>
                    </div>
                </div>

                {/* Quick Stats */}
                <div style={{ display: 'grid', gridTemplateColumns: 'repeat(4, 1fr)', gap: 'var(--space-lg)', marginBottom: 'var(--space-xl)' }}>
                    {[
                        { label: 'Total Tables', value: stats.total, color: 'var(--gray-400)' },
                        { label: 'Available', value: stats.available, color: '#22c55e' },
                        { label: 'Occupied', value: stats.occupied, color: '#FF6B35' },
                        { label: 'Reserved', value: stats.reserved, color: '#8b5cf6' },
                    ].map((stat, index) => (
                        <motion.div
                            key={index}
                            className="glass-card"
                            style={{ padding: 'var(--space-lg)', textAlign: 'center' }}
                            initial={{ opacity: 0, y: 20 }}
                            animate={{ opacity: 1, y: 0 }}
                            transition={{ delay: index * 0.1 }}
                        >
                            <h2 style={{ color: stat.color, marginBottom: 'var(--space-xs)' }}>{stat.value}</h2>
                            <p style={{ color: 'var(--gray-400)', fontSize: '0.875rem' }}>{stat.label}</p>
                        </motion.div>
                    ))}
                </div>

                {/* Section Filter */}
                <div className="glass-card-static" style={{ padding: 'var(--space-md)', marginBottom: 'var(--space-lg)' }}>
                    <div style={{ display: 'flex', gap: 'var(--space-sm)' }}>
                        {sections.map(section => (
                            <button
                                key={section}
                                className={`btn ${activeSection === section ? 'btn-primary' : 'btn-secondary'} btn-sm`}
                                onClick={() => setActiveSection(section)}
                            >
                                {section}
                            </button>
                        ))}
                    </div>
                </div>

                {/* Tables Grid/List */}
                <div className="glass-card-static" style={{ padding: 'var(--space-xl)' }}>
                    {viewMode === 'grid' ? (
                        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(180px, 1fr))', gap: 'var(--space-lg)' }}>
                            {filteredTables.map((table, index) => (
                                <motion.div
                                    key={table.id}
                                    initial={{ opacity: 0, scale: 0.9 }}
                                    animate={{ opacity: 1, scale: 1 }}
                                    transition={{ delay: index * 0.03 }}
                                    onClick={() => setSelectedTable(table)}
                                    style={{
                                        background: statusColors[table.status].bg,
                                        border: `2px solid ${statusColors[table.status].border}`,
                                        borderRadius: 'var(--radius-xl)',
                                        padding: 'var(--space-lg)',
                                        cursor: 'pointer',
                                        textAlign: 'center',
                                        transition: 'transform 0.2s'
                                    }}
                                    whileHover={{ scale: 1.05 }}
                                    whileTap={{ scale: 0.95 }}
                                >
                                    <div style={{ fontSize: '2rem', fontWeight: '700', marginBottom: 'var(--space-xs)' }}>
                                        {table.number}
                                    </div>
                                    <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'center', gap: '4px', color: 'var(--gray-300)', marginBottom: 'var(--space-sm)' }}>
                                        <Users size={16} />
                                        <span>{table.seats} seats</span>
                                    </div>
                                    <div style={{
                                        fontSize: '0.75rem',
                                        padding: '4px 8px',
                                        borderRadius: 'var(--radius-full)',
                                        background: statusColors[table.status].border,
                                        color: 'white',
                                        display: 'inline-block'
                                    }}>
                                        {statusColors[table.status].text}
                                    </div>
                                    {table.status === 'occupied' && table.timeLeft && (
                                        <div style={{ marginTop: 'var(--space-sm)', fontSize: '0.875rem', color: 'var(--gray-400)', display: 'flex', alignItems: 'center', justifyContent: 'center', gap: '4px' }}>
                                            <Clock size={14} />
                                            {table.timeLeft} min left
                                        </div>
                                    )}
                                </motion.div>
                            ))}
                        </div>
                    ) : (
                        <table style={{ width: '100%', borderCollapse: 'collapse' }}>
                            <thead>
                                <tr style={{ borderBottom: '1px solid var(--glass-border)' }}>
                                    <th style={{ padding: 'var(--space-md)', textAlign: 'left' }}>Table</th>
                                    <th style={{ padding: 'var(--space-md)', textAlign: 'left' }}>Section</th>
                                    <th style={{ padding: 'var(--space-md)', textAlign: 'left' }}>Seats</th>
                                    <th style={{ padding: 'var(--space-md)', textAlign: 'left' }}>Status</th>
                                    <th style={{ padding: 'var(--space-md)', textAlign: 'left' }}>Details</th>
                                    <th style={{ padding: 'var(--space-md)', textAlign: 'right' }}>Actions</th>
                                </tr>
                            </thead>
                            <tbody>
                                {filteredTables.map(table => (
                                    <tr key={table.id} style={{ borderBottom: '1px solid var(--glass-border)' }}>
                                        <td style={{ padding: 'var(--space-md)', fontWeight: '600' }}>#{table.number}</td>
                                        <td style={{ padding: 'var(--space-md)' }}>{table.section}</td>
                                        <td style={{ padding: 'var(--space-md)' }}>{table.seats}</td>
                                        <td style={{ padding: 'var(--space-md)' }}>
                                            <span style={{
                                                padding: '4px 12px',
                                                borderRadius: 'var(--radius-full)',
                                                background: statusColors[table.status].bg,
                                                color: statusColors[table.status].border,
                                                fontSize: '0.875rem'
                                            }}>
                                                {statusColors[table.status].text}
                                            </span>
                                        </td>
                                        <td style={{ padding: 'var(--space-md)', color: 'var(--gray-400)' }}>
                                            {table.customer && `${table.customer} - ${table.timeLeft}m`}
                                            {table.reservationTime && `Reserved for ${table.reservationTime}`}
                                        </td>
                                        <td style={{ padding: 'var(--space-md)', textAlign: 'right' }}>
                                            <button className="btn btn-ghost btn-sm" onClick={() => setSelectedTable(table)}>
                                                <Edit2 size={16} />
                                            </button>
                                        </td>
                                    </tr>
                                ))}
                            </tbody>
                        </table>
                    )}
                </div>
            </main>

            {/* Table Action Modal */}
            <AnimatePresence>
                {selectedTable && (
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
                        onClick={() => setSelectedTable(null)}
                    >
                        <motion.div
                            className="glass-card"
                            initial={{ scale: 0.9, opacity: 0 }}
                            animate={{ scale: 1, opacity: 1 }}
                            exit={{ scale: 0.9, opacity: 0 }}
                            style={{ padding: 'var(--space-xl)', maxWidth: '400px', width: '100%' }}
                            onClick={(e) => e.stopPropagation()}
                        >
                            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 'var(--space-lg)' }}>
                                <h3>Table #{selectedTable.number}</h3>
                                <button className="btn btn-ghost btn-icon" onClick={() => setSelectedTable(null)}>
                                    <X size={24} />
                                </button>
                            </div>

                            <div style={{ marginBottom: 'var(--space-lg)' }}>
                                <p style={{ color: 'var(--gray-400)', marginBottom: 'var(--space-sm)' }}>Current Status</p>
                                <span style={{
                                    padding: '8px 16px',
                                    borderRadius: 'var(--radius-full)',
                                    background: statusColors[selectedTable.status].bg,
                                    color: statusColors[selectedTable.status].border,
                                    fontWeight: '500'
                                }}>
                                    {statusColors[selectedTable.status].text}
                                </span>
                            </div>

                            <p style={{ color: 'var(--gray-400)', marginBottom: 'var(--space-sm)' }}>Change Status</p>
                            <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 'var(--space-sm)' }}>
                                {Object.entries(statusColors).map(([status, config]) => (
                                    <button
                                        key={status}
                                        className="btn btn-secondary"
                                        style={{
                                            background: selectedTable.status === status ? config.bg : '',
                                            borderColor: selectedTable.status === status ? config.border : ''
                                        }}
                                        onClick={() => updateTableStatus(selectedTable.id, status)}
                                    >
                                        {config.text}
                                    </button>
                                ))}
                            </div>
                        </motion.div>
                    </motion.div>
                )}
            </AnimatePresence>
        </div>
    )
}
