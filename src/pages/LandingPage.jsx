import { Link } from 'react-router-dom'
import { motion } from 'framer-motion'
import {
    Clock,
    MapPin,
    Users,
    Smartphone,
    ChefHat,
    BarChart3,
    Zap,
    Shield,
    ArrowRight,
    Star,
    Check
} from 'lucide-react'
import Navbar from '../components/Navbar'

const fadeInUp = {
    initial: { opacity: 0, y: 60 },
    animate: { opacity: 1, y: 0 },
    transition: { duration: 0.6 }
}

const staggerContainer = {
    animate: {
        transition: {
            staggerChildren: 0.1
        }
    }
}

export default function LandingPage() {
    const features = [
        {
            icon: <MapPin size={32} />,
            title: "Live Table Map",
            description: "Real-time visualization of table availability with intuitive color coding"
        },
        {
            icon: <Clock size={32} />,
            title: "AI Wait Predictions",
            description: "Smart algorithms predict wait times based on order patterns and dining behavior"
        },
        {
            icon: <Smartphone size={32} />,
            title: "Virtual Queue",
            description: "Join the queue from anywhere and get notified when your table is ready"
        },
        {
            icon: <ChefHat size={32} />,
            title: "Pre-Order Menu",
            description: "Browse and order ahead to minimize waiting time after being seated"
        },
        {
            icon: <BarChart3 size={32} />,
            title: "Analytics Dashboard",
            description: "Comprehensive insights for restaurant managers to optimize operations"
        },
        {
            icon: <Zap size={32} />,
            title: "Instant Notifications",
            description: "Real-time updates on queue position and table availability"
        }
    ]

    const stats = [
        { number: "50K+", label: "Happy Customers" },
        { number: "500+", label: "Partner Restaurants" },
        { number: "35%", label: "Reduced Wait Time" },
        { number: "4.9", label: "App Rating" }
    ]

    const testimonials = [
        {
            name: "Sarah M.",
            role: "Food Enthusiast",
            text: "QDine has completely changed how I dine out. No more awkward waiting at crowded entrances!",
            rating: 5
        },
        {
            name: "Chef Marco",
            role: "Restaurant Owner",
            text: "Our table turnover improved by 40% and customer satisfaction is through the roof.",
            rating: 5
        },
        {
            name: "David L.",
            role: "Business Professional",
            text: "Perfect for business lunches. I can see exactly when I'll be seated and plan accordingly.",
            rating: 5
        }
    ]

    return (
        <div className="landing-page">
            <Navbar />

            {/* Hero Section */}
            <section className="hero">
                <div className="container">
                    <motion.div
                        className="hero-content"
                        initial="initial"
                        animate="animate"
                        variants={staggerContainer}
                    >
                        <motion.div className="hero-text" variants={fadeInUp}>
                            <div className="hero-badge">
                                <Zap size={16} />
                                <span>Revolutionizing Restaurant Dining</span>
                            </div>
                            <h1 className="hero-title">
                                Skip the Wait,<br />
                                <span className="gradient-text">Savor the Moment</span>
                            </h1>
                            <p className="hero-subtitle">
                                QDine transforms the dining experience with AI-powered queue management,
                                real-time table tracking, and seamless pre-ordering. Never waste time
                                waiting again.
                            </p>
                            <div className="hero-buttons">
                                <Link to="/app" className="btn btn-primary btn-lg">
                                    Find Restaurants
                                    <ArrowRight size={20} />
                                </Link>
                                <Link to="/dashboard" className="btn btn-secondary btn-lg">
                                    Restaurant Dashboard
                                </Link>
                            </div>
                        </motion.div>

                        <motion.div
                            className="hero-visual"
                            variants={fadeInUp}
                        >
                            <div className="hero-phone-mockup">
                                <div className="phone-frame">
                                    <div className="phone-screen">
                                        <FloorPlanDemo />
                                    </div>
                                </div>
                            </div>
                        </motion.div>
                    </motion.div>
                </div>
            </section>

            {/* Stats Section */}
            <section className="stats-section">
                <div className="container">
                    <motion.div
                        className="stats-grid"
                        initial={{ opacity: 0, y: 40 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true }}
                        transition={{ duration: 0.6 }}
                    >
                        {stats.map((stat, index) => (
                            <motion.div
                                key={index}
                                className="stat-card glass-card"
                                initial={{ opacity: 0, scale: 0.9 }}
                                whileInView={{ opacity: 1, scale: 1 }}
                                viewport={{ once: true }}
                                transition={{ delay: index * 0.1 }}
                            >
                                <div className="stat-number">{stat.number}</div>
                                <div className="stat-label">{stat.label}</div>
                            </motion.div>
                        ))}
                    </motion.div>
                </div>
            </section>

            {/* Features Section */}
            <section className="features-section" id="features">
                <div className="container">
                    <motion.div
                        className="section-header"
                        initial={{ opacity: 0, y: 40 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true }}
                    >
                        <span className="section-tag">Features</span>
                        <h2 className="section-title">
                            Everything You Need for a <span className="gradient-text">Perfect Dining</span> Experience
                        </h2>
                        <p className="section-description">
                            From real-time table availability to AI-powered predictions, QDine has it all.
                        </p>
                    </motion.div>

                    <div className="features-grid">
                        {features.map((feature, index) => (
                            <motion.div
                                key={index}
                                className="feature-card glass-card"
                                initial={{ opacity: 0, y: 40 }}
                                whileInView={{ opacity: 1, y: 0 }}
                                viewport={{ once: true }}
                                transition={{ delay: index * 0.1 }}
                            >
                                <div className="feature-icon">
                                    {feature.icon}
                                </div>
                                <h4 className="feature-title">{feature.title}</h4>
                                <p className="feature-description">{feature.description}</p>
                            </motion.div>
                        ))}
                    </div>
                </div>
            </section>

            {/* How It Works Section */}
            <section className="how-it-works-section" id="how-it-works" style={{ padding: 'var(--space-3xl) 0' }}>
                <div className="container">
                    <motion.div
                        className="section-header"
                        initial={{ opacity: 0, y: 40 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true }}
                    >
                        <span className="section-tag">How It Works</span>
                        <h2 className="section-title">
                            Three Simple Steps to <span className="gradient-text">Dine Smarter</span>
                        </h2>
                    </motion.div>

                    <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: 'var(--space-xl)', marginTop: 'var(--space-2xl)' }}>
                        {[
                            { step: "1", title: "Find Your Restaurant", desc: "Search for nearby restaurants and see real-time table availability" },
                            { step: "2", title: "Join the Queue", desc: "Enter virtual queue from anywhere - no need to wait at the restaurant" },
                            { step: "3", title: "Pre-Order & Arrive", desc: "Order ahead and walk in when your table is ready" }
                        ].map((item, index) => (
                            <motion.div
                                key={index}
                                className="glass-card"
                                style={{ padding: 'var(--space-xl)', textAlign: 'center' }}
                                initial={{ opacity: 0, y: 40 }}
                                whileInView={{ opacity: 1, y: 0 }}
                                viewport={{ once: true }}
                                transition={{ delay: index * 0.2 }}
                            >
                                <div style={{
                                    width: '80px',
                                    height: '80px',
                                    background: 'var(--primary-gradient)',
                                    borderRadius: 'var(--radius-full)',
                                    display: 'flex',
                                    alignItems: 'center',
                                    justifyContent: 'center',
                                    fontSize: '2rem',
                                    fontWeight: '800',
                                    margin: '0 auto var(--space-lg)',
                                    boxShadow: 'var(--shadow-glow)'
                                }}>
                                    {item.step}
                                </div>
                                <h4 style={{ marginBottom: 'var(--space-sm)' }}>{item.title}</h4>
                                <p style={{ color: 'var(--gray-400)' }}>{item.desc}</p>
                            </motion.div>
                        ))}
                    </div>
                </div>
            </section>

            {/* For Restaurants Section */}
            <section style={{ padding: 'var(--space-3xl) 0' }}>
                <div className="container">
                    <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 'var(--space-3xl)', alignItems: 'center' }}>
                        <motion.div
                            initial={{ opacity: 0, x: -40 }}
                            whileInView={{ opacity: 1, x: 0 }}
                            viewport={{ once: true }}
                        >
                            <span className="section-tag">For Restaurants</span>
                            <h2 className="section-title" style={{ marginBottom: 'var(--space-lg)' }}>
                                Powerful Tools for <span className="gradient-text">Restaurant Managers</span>
                            </h2>
                            <p style={{ color: 'var(--gray-400)', marginBottom: 'var(--space-xl)' }}>
                                Get a bird's-eye view of your restaurant operations with our comprehensive dashboard.
                            </p>

                            <div style={{ display: 'flex', flexDirection: 'column', gap: 'var(--space-md)' }}>
                                {[
                                    "Real-time floor plan management",
                                    "AI-powered turnover predictions",
                                    "Pre-order integration with kitchen",
                                    "Customer analytics and insights",
                                    "Staff efficiency tracking"
                                ].map((item, index) => (
                                    <motion.div
                                        key={index}
                                        style={{ display: 'flex', alignItems: 'center', gap: 'var(--space-md)' }}
                                        initial={{ opacity: 0, x: -20 }}
                                        whileInView={{ opacity: 1, x: 0 }}
                                        viewport={{ once: true }}
                                        transition={{ delay: index * 0.1 }}
                                    >
                                        <div style={{
                                            width: '28px',
                                            height: '28px',
                                            background: 'var(--success-light)',
                                            borderRadius: 'var(--radius-full)',
                                            display: 'flex',
                                            alignItems: 'center',
                                            justifyContent: 'center',
                                            color: 'var(--success)'
                                        }}>
                                            <Check size={16} />
                                        </div>
                                        <span>{item}</span>
                                    </motion.div>
                                ))}
                            </div>

                            <Link to="/dashboard" className="btn btn-primary" style={{ marginTop: 'var(--space-xl)' }}>
                                Explore Dashboard
                                <ArrowRight size={18} />
                            </Link>
                        </motion.div>

                        <motion.div
                            initial={{ opacity: 0, x: 40 }}
                            whileInView={{ opacity: 1, x: 0 }}
                            viewport={{ once: true }}
                            className="glass-card"
                            style={{ padding: 'var(--space-xl)' }}
                        >
                            <DashboardPreview />
                        </motion.div>
                    </div>
                </div>
            </section>

            {/* Testimonials */}
            <section style={{ padding: 'var(--space-3xl) 0' }}>
                <div className="container">
                    <motion.div
                        className="section-header"
                        initial={{ opacity: 0, y: 40 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true }}
                    >
                        <span className="section-tag">Testimonials</span>
                        <h2 className="section-title">
                            Loved by <span className="gradient-text">Thousands</span>
                        </h2>
                    </motion.div>

                    <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: 'var(--space-xl)', marginTop: 'var(--space-2xl)' }}>
                        {testimonials.map((testimonial, index) => (
                            <motion.div
                                key={index}
                                className="glass-card"
                                style={{ padding: 'var(--space-xl)' }}
                                initial={{ opacity: 0, y: 40 }}
                                whileInView={{ opacity: 1, y: 0 }}
                                viewport={{ once: true }}
                                transition={{ delay: index * 0.1 }}
                            >
                                <div style={{ display: 'flex', gap: '4px', marginBottom: 'var(--space-md)' }}>
                                    {[...Array(testimonial.rating)].map((_, i) => (
                                        <Star key={i} size={18} fill="#FFD700" color="#FFD700" />
                                    ))}
                                </div>
                                <p style={{ color: 'var(--gray-300)', marginBottom: 'var(--space-lg)', fontStyle: 'italic' }}>
                                    "{testimonial.text}"
                                </p>
                                <div>
                                    <div style={{ fontWeight: '600' }}>{testimonial.name}</div>
                                    <div style={{ fontSize: '0.875rem', color: 'var(--gray-500)' }}>{testimonial.role}</div>
                                </div>
                            </motion.div>
                        ))}
                    </div>
                </div>
            </section>

            {/* CTA Section */}
            <section style={{ padding: 'var(--space-3xl) 0' }}>
                <div className="container">
                    <motion.div
                        className="glass-card"
                        style={{
                            padding: 'var(--space-3xl)',
                            textAlign: 'center',
                            background: 'linear-gradient(135deg, rgba(255, 107, 53, 0.1) 0%, rgba(0, 217, 196, 0.05) 100%)',
                            border: '1px solid rgba(255, 107, 53, 0.2)'
                        }}
                        initial={{ opacity: 0, scale: 0.95 }}
                        whileInView={{ opacity: 1, scale: 1 }}
                        viewport={{ once: true }}
                    >
                        <h2 className="section-title" style={{ marginBottom: 'var(--space-md)' }}>
                            Ready to Transform Your <span className="gradient-text">Dining Experience</span>?
                        </h2>
                        <p style={{ color: 'var(--gray-400)', marginBottom: 'var(--space-xl)', maxWidth: '600px', margin: '0 auto var(--space-xl)' }}>
                            Join thousands of happy diners and restaurants already using QDine.
                        </p>
                        <div style={{ display: 'flex', gap: 'var(--space-md)', justifyContent: 'center' }}>
                            <Link to="/app" className="btn btn-primary btn-lg">
                                Get Started Free
                                <ArrowRight size={20} />
                            </Link>
                            <Link to="/dashboard" className="btn btn-secondary btn-lg">
                                Restaurant Portal
                            </Link>
                        </div>
                    </motion.div>
                </div>
            </section>

            {/* Footer */}
            <footer style={{
                borderTop: '1px solid var(--glass-border)',
                padding: 'var(--space-2xl) 0',
                marginTop: 'var(--space-2xl)'
            }}>
                <div className="container">
                    <div style={{
                        display: 'flex',
                        justifyContent: 'space-between',
                        alignItems: 'center',
                        flexWrap: 'wrap',
                        gap: 'var(--space-lg)'
                    }}>
                        <div style={{ display: 'flex', alignItems: 'center', gap: 'var(--space-sm)' }}>
                            <div style={{
                                width: '40px',
                                height: '40px',
                                background: 'var(--primary-gradient)',
                                borderRadius: 'var(--radius-lg)',
                                display: 'flex',
                                alignItems: 'center',
                                justifyContent: 'center',
                                fontWeight: '800',
                                fontSize: '1.25rem'
                            }}>Q</div>
                            <span style={{ fontFamily: 'var(--font-display)', fontSize: '1.25rem', fontWeight: '700' }}>QDine</span>
                        </div>
                        <div style={{ color: 'var(--gray-500)', fontSize: '0.875rem' }}>
                            © 2026 QDine. All rights reserved.
                        </div>
                        <div style={{ display: 'flex', gap: 'var(--space-lg)' }}>
                            <a href="#" style={{ color: 'var(--gray-400)', textDecoration: 'none' }}>Privacy</a>
                            <a href="#" style={{ color: 'var(--gray-400)', textDecoration: 'none' }}>Terms</a>
                            <a href="#" style={{ color: 'var(--gray-400)', textDecoration: 'none' }}>Contact</a>
                        </div>
                    </div>
                </div>
            </footer>
        </div>
    )
}

// Floor Plan Demo Component
function FloorPlanDemo() {
    const tables = [
        { id: 1, status: 'available', seats: 2 },
        { id: 2, status: 'occupied', seats: 2 },
        { id: 3, status: 'available', seats: 4 },
        { id: 4, status: 'occupied', seats: 4 },
        { id: 5, status: 'reserved', seats: 6 },
        { id: 6, status: 'occupied', seats: 2 },
        { id: 7, status: 'available', seats: 4 },
        { id: 8, status: 'occupied', seats: 2 },
        { id: 9, status: 'available', seats: 6 },
        { id: 10, status: 'occupied', seats: 4 },
        { id: 11, status: 'available', seats: 2 },
        { id: 12, status: 'reserved', seats: 8 },
        { id: 13, status: 'available', seats: 2 },
        { id: 14, status: 'occupied', seats: 4 },
        { id: 15, status: 'available', seats: 2 },
        { id: 16, status: 'occupied', seats: 6 },
        { id: 17, status: 'available', seats: 4 },
        { id: 18, status: 'occupied', seats: 2 },
        { id: 19, status: 'reserved', seats: 4 },
        { id: 20, status: 'available', seats: 2 },
    ]

    return (
        <div className="floor-plan">
            <div className="floor-plan-header">
                <div className="floor-plan-title">The Golden Fork</div>
                <div className="floor-plan-subtitle">Live Table Availability</div>
            </div>
            <div className="floor-plan-grid">
                {tables.map((table) => (
                    <motion.div
                        key={table.id}
                        className="table-item"
                        whileHover={{ scale: 1.1 }}
                        whileTap={{ scale: 0.95 }}
                    >
                        <div className={`table-icon ${table.status}`}>
                            T{table.id}
                        </div>
                        <div className="table-seats">{table.seats} seats</div>
                    </motion.div>
                ))}
            </div>
            <div className="floor-plan-legend">
                <div className="legend-item">
                    <div className="legend-dot available"></div>
                    <span>Available</span>
                </div>
                <div className="legend-item">
                    <div className="legend-dot occupied"></div>
                    <span>Occupied</span>
                </div>
                <div className="legend-item">
                    <div className="legend-dot reserved"></div>
                    <span>Reserved</span>
                </div>
            </div>
        </div>
    )
}

// Dashboard Preview Component
function DashboardPreview() {
    return (
        <div>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 'var(--space-lg)' }}>
                <h4>Floor Management</h4>
                <span className="badge badge-success">Live</span>
            </div>
            <div style={{
                display: 'grid',
                gridTemplateColumns: 'repeat(4, 1fr)',
                gap: 'var(--space-sm)',
                padding: 'var(--space-md)',
                background: 'rgba(0,0,0,0.2)',
                borderRadius: 'var(--radius-lg)'
            }}>
                {[
                    { status: 'available', time: '' },
                    { status: 'occupied', time: '~15m' },
                    { status: 'occupied', time: '~25m' },
                    { status: 'available', time: '' },
                    { status: 'reserved', time: '7:30' },
                    { status: 'occupied', time: '~10m' },
                    { status: 'available', time: '' },
                    { status: 'occupied', time: '~20m' },
                ].map((table, i) => (
                    <div key={i} style={{
                        padding: 'var(--space-sm)',
                        background: table.status === 'available' ? 'rgba(16, 185, 129, 0.2)' :
                            table.status === 'occupied' ? 'rgba(239, 68, 68, 0.2)' :
                                'rgba(245, 158, 11, 0.2)',
                        border: `2px solid ${table.status === 'available' ? 'var(--success)' :
                            table.status === 'occupied' ? 'var(--danger)' :
                                'var(--warning)'}`,
                        borderRadius: 'var(--radius-md)',
                        textAlign: 'center',
                        fontSize: '0.75rem'
                    }}>
                        <div style={{ fontWeight: '600' }}>T{i + 1}</div>
                        {table.time && <div style={{ fontSize: '0.65rem', opacity: 0.7 }}>{table.time}</div>}
                    </div>
                ))}
            </div>
            <div style={{ marginTop: 'var(--space-lg)', padding: 'var(--space-md)', background: 'rgba(255,255,255,0.03)', borderRadius: 'var(--radius-lg)' }}>
                <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: 'var(--space-sm)' }}>
                    <span style={{ color: 'var(--gray-400)', fontSize: '0.875rem' }}>Queue</span>
                    <span className="badge badge-warning">5 waiting</span>
                </div>
                <div style={{ display: 'flex', flexDirection: 'column', gap: 'var(--space-xs)' }}>
                    {['John S. - 4 guests - 5min', 'Sarah J. - 2 guests - 12min'].map((item, i) => (
                        <div key={i} style={{
                            padding: 'var(--space-xs) var(--space-sm)',
                            background: 'rgba(255,255,255,0.03)',
                            borderRadius: 'var(--radius-sm)',
                            fontSize: '0.75rem',
                            color: 'var(--gray-300)'
                        }}>
                            {item}
                        </div>
                    ))}
                </div>
            </div>
        </div>
    )
}
