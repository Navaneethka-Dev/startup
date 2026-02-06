import { useState, useContext } from 'react'
import { Link } from 'react-router-dom'
import { motion, AnimatePresence } from 'framer-motion'
import {
    Search,
    MapPin,
    Clock,
    Star,
    Users,
    Filter,
    ChevronRight,
    Utensils,
    X
} from 'lucide-react'
import { AppContext } from '../App'
import Navbar from '../components/Navbar'
import QueueStatusBar from '../components/QueueStatusBar'

export default function CustomerApp() {
    const { restaurants, userQueueStatus } = useContext(AppContext)
    const [searchQuery, setSearchQuery] = useState('')
    const [activeFilter, setActiveFilter] = useState('all')
    const [showFilters, setShowFilters] = useState(false)

    const filters = ['all', 'italian', 'japanese', 'indian', 'french', 'mexican', 'chinese']

    const filteredRestaurants = restaurants.filter(restaurant => {
        const matchesSearch = restaurant.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
            restaurant.cuisine.toLowerCase().includes(searchQuery.toLowerCase())
        const matchesFilter = activeFilter === 'all' ||
            restaurant.cuisine.toLowerCase().includes(activeFilter.toLowerCase())
        return matchesSearch && matchesFilter
    })

    return (
        <div className="customer-app">
            <Navbar />

            {/* Search Section */}
            <section className="restaurant-search">
                <div className="container">
                    <motion.div
                        className="search-container"
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                    >
                        <div style={{ textAlign: 'center', marginBottom: 'var(--space-xl)' }}>
                            <h1 style={{ marginBottom: 'var(--space-sm)' }}>
                                Find Your <span className="gradient-text">Perfect Table</span>
                            </h1>
                            <p style={{ color: 'var(--gray-400)' }}>
                                Discover restaurants, check availability, and skip the wait
                            </p>
                        </div>

                        <div className="search-box">
                            <Search className="search-icon" size={24} />
                            <input
                                type="text"
                                className="search-input"
                                placeholder="Search restaurants, cuisines..."
                                value={searchQuery}
                                onChange={(e) => setSearchQuery(e.target.value)}
                            />
                        </div>

                        <div className="restaurant-filters">
                            {filters.map((filter) => (
                                <button
                                    key={filter}
                                    className={`filter-btn ${activeFilter === filter ? 'active' : ''}`}
                                    onClick={() => setActiveFilter(filter)}
                                >
                                    {filter.charAt(0).toUpperCase() + filter.slice(1)}
                                </button>
                            ))}
                        </div>
                    </motion.div>
                </div>
            </section>

            {/* Restaurant Grid */}
            <section className="restaurants-section">
                <div className="container">
                    <div style={{
                        display: 'flex',
                        justifyContent: 'space-between',
                        alignItems: 'center',
                        marginBottom: 'var(--space-lg)'
                    }}>
                        <h3>{filteredRestaurants.length} Restaurants Found</h3>
                        <button
                            className="btn btn-secondary btn-sm"
                            onClick={() => setShowFilters(!showFilters)}
                        >
                            <Filter size={16} />
                            Filters
                        </button>
                    </div>

                    <motion.div
                        className="restaurants-grid"
                        layout
                    >
                        <AnimatePresence>
                            {filteredRestaurants.map((restaurant, index) => (
                                <motion.div
                                    key={restaurant.id}
                                    layout
                                    initial={{ opacity: 0, y: 20 }}
                                    animate={{ opacity: 1, y: 0 }}
                                    exit={{ opacity: 0, scale: 0.9 }}
                                    transition={{ delay: index * 0.05 }}
                                >
                                    <RestaurantCard restaurant={restaurant} />
                                </motion.div>
                            ))}
                        </AnimatePresence>
                    </motion.div>

                    {filteredRestaurants.length === 0 && (
                        <motion.div
                            initial={{ opacity: 0 }}
                            animate={{ opacity: 1 }}
                            style={{
                                textAlign: 'center',
                                padding: 'var(--space-3xl)',
                                color: 'var(--gray-400)'
                            }}
                        >
                            <Utensils size={64} style={{ marginBottom: 'var(--space-lg)', opacity: 0.3 }} />
                            <h3>No restaurants found</h3>
                            <p>Try adjusting your search or filters</p>
                        </motion.div>
                    )}
                </div>
            </section>

            {/* Queue Status Bar */}
            {userQueueStatus && <QueueStatusBar />}
        </div>
    )
}

function RestaurantCard({ restaurant }) {
    const availableTables = restaurant.tables.filter(t => t.status === 'available').length
    const totalTables = restaurant.tables.length

    return (
        <Link to={`/restaurant/${restaurant.id}`} style={{ textDecoration: 'none' }}>
            <motion.div
                className="restaurant-card glass-card"
                whileHover={{ y: -8 }}
                style={{ cursor: 'pointer' }}
            >
                <div className="restaurant-image">
                    <img src={restaurant.image} alt={restaurant.name} />
                    <div className={`restaurant-status ${restaurant.status}`}>
                        {restaurant.status === 'open' ? 'Available Now' :
                            restaurant.status === 'busy' ? `~${restaurant.waitTime}m wait` :
                                'Closed'}
                    </div>

                    {/* Table availability overlay */}
                    <div style={{
                        position: 'absolute',
                        bottom: 'var(--space-md)',
                        left: 'var(--space-md)',
                        background: 'rgba(0,0,0,0.7)',
                        backdropFilter: 'blur(10px)',
                        padding: 'var(--space-xs) var(--space-sm)',
                        borderRadius: 'var(--radius-md)',
                        fontSize: '0.75rem',
                        display: 'flex',
                        alignItems: 'center',
                        gap: 'var(--space-xs)'
                    }}>
                        <div style={{
                            width: '8px',
                            height: '8px',
                            borderRadius: '50%',
                            background: availableTables > 0 ? 'var(--success)' : 'var(--danger)'
                        }}></div>
                        {availableTables}/{totalTables} tables free
                    </div>
                </div>

                <div className="restaurant-content">
                    <h4 className="restaurant-name">{restaurant.name}</h4>
                    <p className="restaurant-cuisine">{restaurant.cuisine}</p>

                    <div className="restaurant-meta">
                        <div className="meta-item">
                            <Star size={16} fill="var(--accent-gold)" color="var(--accent-gold)" />
                            <span>{restaurant.rating}</span>
                        </div>
                        <div className="meta-item">
                            <MapPin size={16} />
                            <span>{restaurant.distance}</span>
                        </div>
                        <div className="meta-item">
                            <span>{restaurant.priceRange}</span>
                        </div>
                    </div>
                </div>

                <div style={{
                    padding: 'var(--space-md) var(--space-lg)',
                    borderTop: '1px solid var(--glass-border)',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'space-between'
                }}>
                    <span style={{
                        fontSize: '0.875rem',
                        color: 'var(--primary)',
                        fontWeight: '500'
                    }}>
                        View Menu & Queue
                    </span>
                    <ChevronRight size={20} color="var(--primary)" />
                </div>
            </motion.div>
        </Link>
    )
}
