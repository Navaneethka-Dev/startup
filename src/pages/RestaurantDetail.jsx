import { useState, useContext, useEffect } from 'react'
import { useParams, Link } from 'react-router-dom'
import { motion, AnimatePresence } from 'framer-motion'
import {
    ArrowLeft,
    Star,
    MapPin,
    Clock,
    Users,
    Phone,
    Plus,
    Minus,
    ShoppingCart,
    X,
    Check,
    Timer,
    Utensils
} from 'lucide-react'
import { AppContext } from '../App'
import QueueStatusBar from '../components/QueueStatusBar'

export default function RestaurantDetail() {
    const { id } = useParams()
    const {
        restaurants,
        cart,
        addToCart,
        updateCartQuantity,
        removeFromCart,
        userQueueStatus,
        joinQueue
    } = useContext(AppContext)

    const [activeCategory, setActiveCategory] = useState('starters')
    const [cartOpen, setCartOpen] = useState(false)
    const [showQueueModal, setShowQueueModal] = useState(false)
    const [queueForm, setQueueForm] = useState({ name: '', phone: '', partySize: 2 })

    const restaurant = restaurants.find(r => r.id === parseInt(id))

    if (!restaurant) {
        return (
            <div style={{
                minHeight: '100vh',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center'
            }}>
                <div style={{ textAlign: 'center' }}>
                    <h2>Restaurant not found</h2>
                    <Link to="/app" className="btn btn-primary mt-lg">Back to Restaurants</Link>
                </div>
            </div>
        )
    }

    const availableTables = restaurant.tables.filter(t => t.status === 'available').length
    const cartItems = cart.filter(item => item.restaurantId === restaurant.id)
    const cartTotal = cartItems.reduce((sum, item) => sum + (item.price * item.quantity), 0)
    const cartItemCount = cartItems.reduce((sum, item) => sum + item.quantity, 0)

    const menuCategories = Object.keys(restaurant.menu)

    const handleJoinQueue = () => {
        if (queueForm.name && queueForm.phone) {
            joinQueue(restaurant.id, queueForm.partySize, queueForm.name, queueForm.phone)
            setShowQueueModal(false)
        }
    }

    return (
        <div style={{ minHeight: '100vh', paddingBottom: '100px' }}>
            {/* Header */}
            <div style={{
                position: 'fixed',
                top: 0,
                left: 0,
                right: 0,
                zIndex: 100,
                background: 'rgba(26, 26, 46, 0.95)',
                backdropFilter: 'blur(20px)',
                padding: 'var(--space-md) 0',
                borderBottom: '1px solid var(--glass-border)'
            }}>
                <div className="container" style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
                    <Link to="/app" style={{
                        display: 'flex',
                        alignItems: 'center',
                        gap: 'var(--space-sm)',
                        color: 'var(--white)',
                        textDecoration: 'none'
                    }}>
                        <ArrowLeft size={24} />
                        <span>Back</span>
                    </Link>

                    <h4>{restaurant.name}</h4>

                    <button
                        className="btn btn-secondary btn-icon"
                        onClick={() => setCartOpen(true)}
                        style={{ position: 'relative' }}
                    >
                        <ShoppingCart size={20} />
                        {cartItemCount > 0 && (
                            <span style={{
                                position: 'absolute',
                                top: '-5px',
                                right: '-5px',
                                width: '22px',
                                height: '22px',
                                background: 'var(--primary)',
                                borderRadius: '50%',
                                fontSize: '0.75rem',
                                display: 'flex',
                                alignItems: 'center',
                                justifyContent: 'center',
                                fontWeight: '700'
                            }}>
                                {cartItemCount}
                            </span>
                        )}
                    </button>
                </div>
            </div>

            {/* Restaurant Hero */}
            <div style={{ paddingTop: '70px' }}>
                <div className="restaurant-hero" style={{
                    height: '350px',
                    background: `url(${restaurant.image}) center/cover`,
                    margin: 'var(--space-md)',
                    borderRadius: 'var(--radius-2xl)',
                    position: 'relative',
                    overflow: 'hidden'
                }}>
                    <div className="restaurant-hero-overlay" style={{
                        position: 'absolute',
                        inset: 0,
                        background: 'linear-gradient(to top, rgba(26, 26, 46, 0.98) 0%, rgba(26, 26, 46, 0.3) 50%, transparent 100%)'
                    }}></div>

                    <div className="restaurant-hero-content" style={{
                        position: 'absolute',
                        bottom: 0,
                        left: 0,
                        right: 0,
                        padding: 'var(--space-xl)'
                    }}>
                        <h1 style={{ marginBottom: 'var(--space-sm)' }}>{restaurant.name}</h1>
                        <p style={{ color: 'var(--gray-300)', marginBottom: 'var(--space-md)' }}>{restaurant.cuisine}</p>

                        <div style={{ display: 'flex', gap: 'var(--space-lg)', flexWrap: 'wrap' }}>
                            <div style={{ display: 'flex', alignItems: 'center', gap: 'var(--space-xs)' }}>
                                <Star size={18} fill="var(--accent-gold)" color="var(--accent-gold)" />
                                <span style={{ fontWeight: '600' }}>{restaurant.rating}</span>
                                <span style={{ color: 'var(--gray-400)' }}>(324 reviews)</span>
                            </div>
                            <div style={{ display: 'flex', alignItems: 'center', gap: 'var(--space-xs)', color: 'var(--gray-300)' }}>
                                <MapPin size={18} />
                                <span>{restaurant.distance}</span>
                            </div>
                            <div style={{ display: 'flex', alignItems: 'center', gap: 'var(--space-xs)', color: 'var(--gray-300)' }}>
                                <span>{restaurant.priceRange}</span>
                            </div>
                        </div>
                    </div>
                </div>
            </div>

            <div className="container">
                {/* Table Availability Section */}
                <motion.div
                    className="glass-card"
                    style={{ padding: 'var(--space-xl)', marginBottom: 'var(--space-xl)' }}
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                >
                    <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 'var(--space-lg)' }}>
                        <div>
                            <h4 style={{ marginBottom: 'var(--space-xs)' }}>Live Table Availability</h4>
                            <p style={{ color: 'var(--gray-400)', fontSize: '0.875rem' }}>
                                {availableTables} of {restaurant.tables.length} tables available
                            </p>
                        </div>
                        {availableTables === 0 && !userQueueStatus && (
                            <button
                                className="btn btn-primary"
                                onClick={() => setShowQueueModal(true)}
                            >
                                <Users size={18} />
                                Join Queue
                            </button>
                        )}
                        {availableTables > 0 && (
                            <span className="badge badge-success" style={{ padding: 'var(--space-sm) var(--space-md)', fontSize: '0.875rem' }}>
                                Walk-In Available
                            </span>
                        )}
                    </div>

                    {/* Mini Floor Map */}
                    <div style={{
                        display: 'grid',
                        gridTemplateColumns: 'repeat(5, 1fr)',
                        gap: 'var(--space-sm)',
                        padding: 'var(--space-lg)',
                        background: 'rgba(0,0,0,0.2)',
                        borderRadius: 'var(--radius-xl)'
                    }}>
                        {restaurant.tables.map((table) => (
                            <motion.div
                                key={table.id}
                                whileHover={{ scale: 1.05 }}
                                style={{
                                    padding: 'var(--space-md)',
                                    background: table.status === 'available' ? 'rgba(16, 185, 129, 0.2)' :
                                        table.status === 'occupied' ? 'rgba(239, 68, 68, 0.2)' :
                                            'rgba(245, 158, 11, 0.2)',
                                    border: `2px solid ${table.status === 'available' ? 'var(--success)' :
                                        table.status === 'occupied' ? 'var(--danger)' :
                                            'var(--warning)'}`,
                                    borderRadius: 'var(--radius-lg)',
                                    textAlign: 'center',
                                    cursor: 'pointer',
                                    position: 'relative'
                                }}
                            >
                                <div style={{ fontWeight: '700', fontSize: '1.125rem' }}>T{table.number}</div>
                                <div style={{ fontSize: '0.75rem', color: 'var(--gray-400)' }}>{table.seats} seats</div>
                                {table.status === 'occupied' && table.timeLeft && (
                                    <div style={{
                                        position: 'absolute',
                                        bottom: '-10px',
                                        left: '50%',
                                        transform: 'translateX(-50%)',
                                        background: 'var(--secondary)',
                                        padding: '2px 8px',
                                        borderRadius: 'var(--radius-sm)',
                                        fontSize: '0.65rem',
                                        color: 'var(--primary-light)',
                                        whiteSpace: 'nowrap'
                                    }}>
                                        ~{table.timeLeft}m
                                    </div>
                                )}
                            </motion.div>
                        ))}
                    </div>

                    <div style={{ display: 'flex', justifyContent: 'center', gap: 'var(--space-lg)', marginTop: 'var(--space-lg)' }}>
                        <div style={{ display: 'flex', alignItems: 'center', gap: 'var(--space-xs)', fontSize: '0.875rem' }}>
                            <div style={{ width: '12px', height: '12px', borderRadius: '50%', background: 'var(--success)' }}></div>
                            <span style={{ color: 'var(--gray-400)' }}>Available</span>
                        </div>
                        <div style={{ display: 'flex', alignItems: 'center', gap: 'var(--space-xs)', fontSize: '0.875rem' }}>
                            <div style={{ width: '12px', height: '12px', borderRadius: '50%', background: 'var(--danger)' }}></div>
                            <span style={{ color: 'var(--gray-400)' }}>Occupied</span>
                        </div>
                        <div style={{ display: 'flex', alignItems: 'center', gap: 'var(--space-xs)', fontSize: '0.875rem' }}>
                            <div style={{ width: '12px', height: '12px', borderRadius: '50%', background: 'var(--warning)' }}></div>
                            <span style={{ color: 'var(--gray-400)' }}>Reserved</span>
                        </div>
                    </div>
                </motion.div>

                {/* Menu Section */}
                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: 0.1 }}
                >
                    <h3 style={{ marginBottom: 'var(--space-lg)' }}>
                        <Utensils size={24} style={{ marginRight: 'var(--space-sm)', color: 'var(--primary)' }} />
                        Menu
                    </h3>

                    {/* Category Tabs */}
                    <div className="menu-categories">
                        {menuCategories.map((category) => (
                            <button
                                key={category}
                                className={`menu-category-btn ${activeCategory === category ? 'active' : ''}`}
                                onClick={() => setActiveCategory(category)}
                            >
                                {category.charAt(0).toUpperCase() + category.slice(1)}
                            </button>
                        ))}
                    </div>

                    {/* Menu Items */}
                    <div className="menu-grid">
                        <AnimatePresence mode="wait">
                            {restaurant.menu[activeCategory]?.map((item, index) => (
                                <motion.div
                                    key={item.id}
                                    className="menu-item-card glass-card"
                                    initial={{ opacity: 0, y: 20 }}
                                    animate={{ opacity: 1, y: 0 }}
                                    exit={{ opacity: 0, y: -20 }}
                                    transition={{ delay: index * 0.05 }}
                                >
                                    <div className="menu-item-image">
                                        <img src={item.image} alt={item.name} style={{ width: '100%', height: '100%', objectFit: 'cover' }} />
                                    </div>
                                    <div className="menu-item-info">
                                        <h5 className="menu-item-name">{item.name}</h5>
                                        <p className="menu-item-description">{item.description}</p>
                                        <div style={{ display: 'flex', alignItems: 'center', gap: 'var(--space-xs)', marginBottom: 'var(--space-sm)', fontSize: '0.75rem', color: 'var(--gray-400)' }}>
                                            <Timer size={14} />
                                            <span>{item.prepTime} min</span>
                                        </div>
                                        <div className="menu-item-footer">
                                            <span className="menu-item-price">${item.price.toFixed(2)}</span>
                                            <MenuItemButton item={item} restaurantId={restaurant.id} />
                                        </div>
                                    </div>
                                </motion.div>
                            ))}
                        </AnimatePresence>
                    </div>
                </motion.div>
            </div>

            {/* Cart Sidebar */}
            <AnimatePresence>
                {cartOpen && (
                    <>
                        <motion.div
                            initial={{ opacity: 0 }}
                            animate={{ opacity: 1 }}
                            exit={{ opacity: 0 }}
                            style={{
                                position: 'fixed',
                                inset: 0,
                                background: 'rgba(0,0,0,0.5)',
                                zIndex: 1050
                            }}
                            onClick={() => setCartOpen(false)}
                        />
                        <motion.div
                            className="cart-sidebar open"
                            initial={{ x: '100%' }}
                            animate={{ x: 0 }}
                            exit={{ x: '100%' }}
                            transition={{ type: 'spring', damping: 25 }}
                        >
                            <div className="cart-header">
                                <h4>Your Order</h4>
                                <button className="btn btn-ghost btn-icon" onClick={() => setCartOpen(false)}>
                                    <X size={24} />
                                </button>
                            </div>

                            <div className="cart-items">
                                {cartItems.length === 0 ? (
                                    <div style={{ textAlign: 'center', padding: 'var(--space-2xl)', color: 'var(--gray-400)' }}>
                                        <ShoppingCart size={48} style={{ marginBottom: 'var(--space-md)', opacity: 0.3 }} />
                                        <p>Your cart is empty</p>
                                        <p style={{ fontSize: '0.875rem' }}>Add items from the menu</p>
                                    </div>
                                ) : (
                                    cartItems.map((item) => (
                                        <div key={item.id} className="cart-item">
                                            <div className="cart-item-image" style={{
                                                background: `url(${item.image}) center/cover`
                                            }}></div>
                                            <div className="cart-item-info">
                                                <div className="cart-item-name">{item.name}</div>
                                                <div className="cart-item-price">${(item.price * item.quantity).toFixed(2)}</div>
                                                <div className="cart-item-quantity">
                                                    <button
                                                        className="qty-btn"
                                                        onClick={() => updateCartQuantity(item.id, restaurant.id, item.quantity - 1)}
                                                    >
                                                        <Minus size={14} />
                                                    </button>
                                                    <span style={{ minWidth: '24px', textAlign: 'center' }}>{item.quantity}</span>
                                                    <button
                                                        className="qty-btn"
                                                        onClick={() => updateCartQuantity(item.id, restaurant.id, item.quantity + 1)}
                                                    >
                                                        <Plus size={14} />
                                                    </button>
                                                </div>
                                            </div>
                                        </div>
                                    ))
                                )}
                            </div>

                            {cartItems.length > 0 && (
                                <div className="cart-footer">
                                    <div className="cart-total">
                                        <span className="cart-total-label">Total</span>
                                        <span className="cart-total-amount">${cartTotal.toFixed(2)}</span>
                                    </div>
                                    <button className="btn btn-primary" style={{ width: '100%' }}>
                                        <Check size={20} />
                                        Place Pre-Order
                                    </button>
                                    <p style={{
                                        fontSize: '0.75rem',
                                        color: 'var(--gray-400)',
                                        textAlign: 'center',
                                        marginTop: 'var(--space-sm)'
                                    }}>
                                        Your order will be prepared when you arrive
                                    </p>
                                </div>
                            )}
                        </motion.div>
                    </>
                )}
            </AnimatePresence>

            {/* Queue Modal */}
            <AnimatePresence>
                {showQueueModal && (
                    <>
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
                            onClick={() => setShowQueueModal(false)}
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
                                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 'var(--space-lg)' }}>
                                    <h3>Join the Queue</h3>
                                    <button className="btn btn-ghost btn-icon" onClick={() => setShowQueueModal(false)}>
                                        <X size={24} />
                                    </button>
                                </div>

                                <div style={{
                                    background: 'rgba(255, 107, 53, 0.1)',
                                    padding: 'var(--space-md)',
                                    borderRadius: 'var(--radius-lg)',
                                    marginBottom: 'var(--space-lg)',
                                    textAlign: 'center'
                                }}>
                                    <div style={{ fontSize: '0.875rem', color: 'var(--gray-300)' }}>Estimated Wait Time</div>
                                    <div style={{ fontSize: '2rem', fontWeight: '800', color: 'var(--primary)' }}>~{restaurant.waitTime} min</div>
                                </div>

                                <div className="input-group">
                                    <label className="input-label">Your Name</label>
                                    <input
                                        type="text"
                                        className="input-field"
                                        placeholder="Enter your name"
                                        value={queueForm.name}
                                        onChange={(e) => setQueueForm({ ...queueForm, name: e.target.value })}
                                    />
                                </div>

                                <div className="input-group">
                                    <label className="input-label">Phone Number</label>
                                    <input
                                        type="tel"
                                        className="input-field"
                                        placeholder="We'll text when your table is ready"
                                        value={queueForm.phone}
                                        onChange={(e) => setQueueForm({ ...queueForm, phone: e.target.value })}
                                    />
                                </div>

                                <div className="input-group">
                                    <label className="input-label">Party Size</label>
                                    <div style={{ display: 'flex', gap: 'var(--space-sm)' }}>
                                        {[1, 2, 3, 4, 5, 6, 7, 8].map((size) => (
                                            <button
                                                key={size}
                                                className={`btn ${queueForm.partySize === size ? 'btn-primary' : 'btn-secondary'} btn-sm`}
                                                onClick={() => setQueueForm({ ...queueForm, partySize: size })}
                                                style={{ flex: 1 }}
                                            >
                                                {size}
                                            </button>
                                        ))}
                                    </div>
                                </div>

                                <button
                                    className="btn btn-primary btn-lg"
                                    style={{ width: '100%', marginTop: 'var(--space-lg)' }}
                                    onClick={handleJoinQueue}
                                    disabled={!queueForm.name || !queueForm.phone}
                                >
                                    <Users size={20} />
                                    Join Queue
                                </button>
                            </motion.div>
                        </motion.div>
                    </>
                )}
            </AnimatePresence>

            {/* Queue Status Bar */}
            {userQueueStatus && <QueueStatusBar />}
        </div>
    )
}

function MenuItemButton({ item, restaurantId }) {
    const { cart, addToCart, updateCartQuantity } = useContext(AppContext)
    const cartItem = cart.find(i => i.id === item.id && i.restaurantId === restaurantId)

    if (cartItem) {
        return (
            <div style={{ display: 'flex', alignItems: 'center', gap: 'var(--space-xs)' }}>
                <button
                    className="qty-btn"
                    onClick={() => updateCartQuantity(item.id, restaurantId, cartItem.quantity - 1)}
                >
                    <Minus size={14} />
                </button>
                <span style={{ minWidth: '24px', textAlign: 'center', fontWeight: '600' }}>{cartItem.quantity}</span>
                <button
                    className="qty-btn"
                    onClick={() => updateCartQuantity(item.id, restaurantId, cartItem.quantity + 1)}
                >
                    <Plus size={14} />
                </button>
            </div>
        )
    }

    return (
        <button
            className="add-to-cart-btn"
            onClick={() => addToCart(item, restaurantId)}
        >
            <Plus size={18} />
        </button>
    )
}
