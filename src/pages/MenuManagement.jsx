import { useState, useContext } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import {
    Plus,
    Edit2,
    Trash2,
    Search,
    Filter,
    Image,
    DollarSign,
    Clock,
    Save,
    X,
    UtensilsCrossed
} from 'lucide-react'
import { AppContext } from '../App'
import Sidebar from '../components/Sidebar'

export default function MenuManagement() {
    const { restaurants } = useContext(AppContext)
    const [activeCategory, setActiveCategory] = useState('starters')
    const [searchQuery, setSearchQuery] = useState('')
    const [showAddModal, setShowAddModal] = useState(false)
    const [editingItem, setEditingItem] = useState(null)

    const restaurant = restaurants[0]
    const menuCategories = Object.keys(restaurant.menu)

    const currentMenuItems = restaurant.menu[activeCategory]?.filter(item =>
        item.name.toLowerCase().includes(searchQuery.toLowerCase())
    ) || []

    const [newItem, setNewItem] = useState({
        name: '',
        description: '',
        price: '',
        prepTime: '',
        category: 'starters'
    })

    const handleSave = () => {
        // In a real app, this would save to the database
        console.log('Saving item:', editingItem || newItem)
        setShowAddModal(false)
        setEditingItem(null)
    }

    return (
        <div className="dashboard-layout">
            <Sidebar />

            <main className="main-content">
                <div className="dashboard-header">
                    <div>
                        <h1 className="dashboard-title">Menu Management</h1>
                        <p className="dashboard-subtitle">Manage your restaurant's menu items</p>
                    </div>
                    <button className="btn btn-primary" onClick={() => setShowAddModal(true)}>
                        <Plus size={20} />
                        Add Item
                    </button>
                </div>

                {/* Quick Stats */}
                <div style={{ display: 'grid', gridTemplateColumns: 'repeat(4, 1fr)', gap: 'var(--space-lg)', marginBottom: 'var(--space-xl)' }}>
                    {[
                        { label: 'Total Items', value: Object.values(restaurant.menu).flat().length, icon: <UtensilsCrossed size={24} /> },
                        { label: 'Categories', value: menuCategories.length, icon: <Filter size={24} /> },
                        { label: 'Avg Price', value: '$24.50', icon: <DollarSign size={24} /> },
                        { label: 'Avg Prep Time', value: '15m', icon: <Clock size={24} /> }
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
                                background: 'rgba(255,107,53,0.15)',
                                display: 'flex',
                                alignItems: 'center',
                                justifyContent: 'center',
                                color: 'var(--primary)'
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

                {/* Category Tabs and Search */}
                <div className="glass-card-static" style={{ padding: 'var(--space-lg)', marginBottom: 'var(--space-lg)' }}>
                    <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', gap: 'var(--space-lg)' }}>
                        <div style={{ display: 'flex', gap: 'var(--space-sm)' }}>
                            {menuCategories.map((category) => (
                                <button
                                    key={category}
                                    className={`btn ${activeCategory === category ? 'btn-primary' : 'btn-secondary'} btn-sm`}
                                    onClick={() => setActiveCategory(category)}
                                >
                                    {category.charAt(0).toUpperCase() + category.slice(1)}
                                </button>
                            ))}
                        </div>
                        <div style={{ position: 'relative', width: '300px' }}>
                            <Search size={18} style={{ position: 'absolute', left: 'var(--space-md)', top: '50%', transform: 'translateY(-50%)', color: 'var(--gray-400)' }} />
                            <input
                                type="text"
                                className="input-field"
                                style={{ paddingLeft: '44px', marginBottom: 0 }}
                                placeholder="Search items..."
                                value={searchQuery}
                                onChange={(e) => setSearchQuery(e.target.value)}
                            />
                        </div>
                    </div>
                </div>

                {/* Menu Items Grid */}
                <div className="glass-card-static" style={{ padding: 'var(--space-xl)' }}>
                    <h4 style={{ marginBottom: 'var(--space-lg)', textTransform: 'capitalize' }}>
                        {activeCategory} ({currentMenuItems.length} items)
                    </h4>

                    <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(350px, 1fr))', gap: 'var(--space-lg)' }}>
                        <AnimatePresence>
                            {currentMenuItems.map((item, index) => (
                                <motion.div
                                    key={item.id}
                                    layout
                                    initial={{ opacity: 0, y: 20 }}
                                    animate={{ opacity: 1, y: 0 }}
                                    exit={{ opacity: 0, scale: 0.9 }}
                                    transition={{ delay: index * 0.05 }}
                                    style={{
                                        display: 'flex',
                                        gap: 'var(--space-md)',
                                        padding: 'var(--space-md)',
                                        background: 'rgba(255,255,255,0.03)',
                                        borderRadius: 'var(--radius-xl)',
                                        border: '1px solid var(--glass-border)'
                                    }}
                                >
                                    <div style={{
                                        width: '100px',
                                        height: '100px',
                                        borderRadius: 'var(--radius-lg)',
                                        background: `url(${item.image}) center/cover`,
                                        flexShrink: 0
                                    }}></div>

                                    <div style={{ flex: 1 }}>
                                        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', marginBottom: 'var(--space-xs)' }}>
                                            <h5 style={{ fontWeight: '600' }}>{item.name}</h5>
                                            <span style={{ color: 'var(--primary)', fontWeight: '700' }}>${item.price.toFixed(2)}</span>
                                        </div>
                                        <p style={{
                                            fontSize: '0.875rem',
                                            color: 'var(--gray-400)',
                                            marginBottom: 'var(--space-sm)',
                                            display: '-webkit-box',
                                            WebkitLineClamp: 2,
                                            WebkitBoxOrient: 'vertical',
                                            overflow: 'hidden'
                                        }}>
                                            {item.description}
                                        </p>
                                        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                                            <span style={{ fontSize: '0.75rem', color: 'var(--gray-500)', display: 'flex', alignItems: 'center', gap: '4px' }}>
                                                <Clock size={14} /> {item.prepTime} min
                                            </span>
                                            <div style={{ display: 'flex', gap: 'var(--space-xs)' }}>
                                                <button
                                                    className="btn btn-ghost btn-sm"
                                                    onClick={() => {
                                                        setEditingItem(item)
                                                        setShowAddModal(true)
                                                    }}
                                                >
                                                    <Edit2 size={16} />
                                                </button>
                                                <button className="btn btn-ghost btn-sm" style={{ color: 'var(--danger)' }}>
                                                    <Trash2 size={16} />
                                                </button>
                                            </div>
                                        </div>
                                    </div>
                                </motion.div>
                            ))}
                        </AnimatePresence>
                    </div>

                    {currentMenuItems.length === 0 && (
                        <div style={{ textAlign: 'center', padding: 'var(--space-3xl)', color: 'var(--gray-400)' }}>
                            <UtensilsCrossed size={64} style={{ marginBottom: 'var(--space-lg)', opacity: 0.3 }} />
                            <h4>No items found</h4>
                            <p>Add items to this category or adjust your search</p>
                        </div>
                    )}
                </div>
            </main>

            {/* Add/Edit Modal */}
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
                        onClick={() => {
                            setShowAddModal(false)
                            setEditingItem(null)
                        }}
                    >
                        <motion.div
                            className="glass-card"
                            initial={{ scale: 0.9, opacity: 0 }}
                            animate={{ scale: 1, opacity: 1 }}
                            exit={{ scale: 0.9, opacity: 0 }}
                            style={{
                                padding: 'var(--space-xl)',
                                maxWidth: '500px',
                                width: '100%'
                            }}
                            onClick={(e) => e.stopPropagation()}
                        >
                            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 'var(--space-lg)' }}>
                                <h3>{editingItem ? 'Edit Item' : 'Add New Item'}</h3>
                                <button className="btn btn-ghost btn-icon" onClick={() => {
                                    setShowAddModal(false)
                                    setEditingItem(null)
                                }}>
                                    <X size={24} />
                                </button>
                            </div>

                            <div className="input-group">
                                <label className="input-label">Item Name</label>
                                <input
                                    type="text"
                                    className="input-field"
                                    placeholder="e.g., Truffle Risotto"
                                    defaultValue={editingItem?.name || ''}
                                />
                            </div>

                            <div className="input-group">
                                <label className="input-label">Description</label>
                                <textarea
                                    className="input-field"
                                    placeholder="Brief description of the dish..."
                                    rows={3}
                                    style={{ resize: 'vertical' }}
                                    defaultValue={editingItem?.description || ''}
                                />
                            </div>

                            <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 'var(--space-md)' }}>
                                <div className="input-group">
                                    <label className="input-label">Price ($)</label>
                                    <input
                                        type="number"
                                        className="input-field"
                                        placeholder="0.00"
                                        step="0.01"
                                        defaultValue={editingItem?.price || ''}
                                    />
                                </div>
                                <div className="input-group">
                                    <label className="input-label">Prep Time (min)</label>
                                    <input
                                        type="number"
                                        className="input-field"
                                        placeholder="15"
                                        defaultValue={editingItem?.prepTime || ''}
                                    />
                                </div>
                            </div>

                            <div className="input-group">
                                <label className="input-label">Category</label>
                                <select
                                    className="input-field"
                                    defaultValue={editingItem ? activeCategory : 'starters'}
                                    style={{ cursor: 'pointer' }}
                                >
                                    {menuCategories.map((cat) => (
                                        <option key={cat} value={cat} style={{ background: 'var(--secondary)' }}>
                                            {cat.charAt(0).toUpperCase() + cat.slice(1)}
                                        </option>
                                    ))}
                                </select>
                            </div>

                            <div className="input-group">
                                <label className="input-label">Image URL</label>
                                <input
                                    type="url"
                                    className="input-field"
                                    placeholder="https://..."
                                    defaultValue={editingItem?.image || ''}
                                />
                            </div>

                            <div style={{ display: 'flex', gap: 'var(--space-md)', marginTop: 'var(--space-xl)' }}>
                                <button
                                    className="btn btn-secondary"
                                    style={{ flex: 1 }}
                                    onClick={() => {
                                        setShowAddModal(false)
                                        setEditingItem(null)
                                    }}
                                >
                                    Cancel
                                </button>
                                <button
                                    className="btn btn-primary"
                                    style={{ flex: 1 }}
                                    onClick={handleSave}
                                >
                                    <Save size={18} />
                                    {editingItem ? 'Save Changes' : 'Add Item'}
                                </button>
                            </div>
                        </motion.div>
                    </motion.div>
                )}
            </AnimatePresence>
        </div>
    )
}
