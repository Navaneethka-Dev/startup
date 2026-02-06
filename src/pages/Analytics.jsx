import { useState } from 'react'
import { motion } from 'framer-motion'
import {
    TrendingUp,
    TrendingDown,
    Users,
    Clock,
    DollarSign,
    Calendar,
    ArrowUpRight,
    ArrowDownRight,
    BarChart3,
    PieChart
} from 'lucide-react'
import {
    LineChart,
    Line,
    AreaChart,
    Area,
    BarChart,
    Bar,
    XAxis,
    YAxis,
    CartesianGrid,
    Tooltip,
    ResponsiveContainer,
    PieChart as RechartsPie,
    Pie,
    Cell
} from 'recharts'
import Sidebar from '../components/Sidebar'

export default function Analytics() {
    const [timeRange, setTimeRange] = useState('week')

    const revenueData = [
        { name: 'Mon', revenue: 2400, customers: 45 },
        { name: 'Tue', revenue: 1398, customers: 32 },
        { name: 'Wed', revenue: 3800, customers: 67 },
        { name: 'Thu', revenue: 3908, customers: 72 },
        { name: 'Fri', revenue: 4800, customers: 89 },
        { name: 'Sat', revenue: 5200, customers: 95 },
        { name: 'Sun', revenue: 4100, customers: 78 },
    ]

    const waitTimeData = [
        { time: '11AM', avg: 5, max: 12 },
        { time: '12PM', avg: 15, max: 28 },
        { time: '1PM', avg: 22, max: 35 },
        { time: '2PM', avg: 18, max: 25 },
        { time: '6PM', avg: 12, max: 20 },
        { time: '7PM', avg: 25, max: 40 },
        { time: '8PM', avg: 30, max: 45 },
        { time: '9PM', avg: 20, max: 32 },
    ]

    const tableUtilization = [
        { name: 'High Traffic', value: 45, color: '#FF6B35' },
        { name: 'Medium Traffic', value: 30, color: '#00D9C4' },
        { name: 'Low Traffic', value: 25, color: '#7B68EE' },
    ]

    const topDishes = [
        { name: 'Truffle Risotto', orders: 156, revenue: 4525 },
        { name: 'Lobster Linguine', orders: 134, revenue: 5752 },
        { name: 'Osso Buco', orders: 98, revenue: 3820 },
        { name: 'Tiramisu', orders: 187, revenue: 2055 },
        { name: 'Bruschetta Trio', orders: 145, revenue: 1884 },
    ]

    const stats = [
        {
            label: 'Total Revenue',
            value: '$24,580',
            change: '+18.2%',
            positive: true,
            icon: <DollarSign size={24} />
        },
        {
            label: 'Customers Served',
            value: '478',
            change: '+12.5%',
            positive: true,
            icon: <Users size={24} />
        },
        {
            label: 'Avg Wait Time',
            value: '18 min',
            change: '-8.3%',
            positive: true,
            icon: <Clock size={24} />
        },
        {
            label: 'Table Turnover',
            value: '3.2x',
            change: '+5.1%',
            positive: true,
            icon: <TrendingUp size={24} />
        },
    ]

    const CustomTooltip = ({ active, payload, label }) => {
        if (active && payload && payload.length) {
            return (
                <div style={{
                    background: 'rgba(26, 26, 46, 0.95)',
                    border: '1px solid var(--glass-border)',
                    borderRadius: 'var(--radius-md)',
                    padding: 'var(--space-md)',
                    backdropFilter: 'blur(10px)'
                }}>
                    <p style={{ fontWeight: '600', marginBottom: '4px' }}>{label}</p>
                    {payload.map((entry, index) => (
                        <p key={index} style={{ color: entry.color, fontSize: '0.875rem' }}>
                            {entry.name}: {typeof entry.value === 'number' && entry.name.includes('revenue')
                                ? `$${entry.value.toLocaleString()}`
                                : entry.value}
                        </p>
                    ))}
                </div>
            )
        }
        return null
    }

    return (
        <div className="dashboard-layout">
            <Sidebar />

            <main className="main-content">
                <div className="dashboard-header">
                    <div>
                        <h1 className="dashboard-title">Analytics</h1>
                        <p className="dashboard-subtitle">Business insights and performance metrics</p>
                    </div>
                    <div style={{ display: 'flex', gap: 'var(--space-sm)' }}>
                        {['day', 'week', 'month', 'year'].map((range) => (
                            <button
                                key={range}
                                className={`btn ${timeRange === range ? 'btn-primary' : 'btn-secondary'} btn-sm`}
                                onClick={() => setTimeRange(range)}
                            >
                                {range.charAt(0).toUpperCase() + range.slice(1)}
                            </button>
                        ))}
                    </div>
                </div>

                {/* Stats Cards */}
                <div style={{ display: 'grid', gridTemplateColumns: 'repeat(4, 1fr)', gap: 'var(--space-lg)', marginBottom: 'var(--space-xl)' }}>
                    {stats.map((stat, index) => (
                        <motion.div
                            key={index}
                            className="glass-card"
                            style={{ padding: 'var(--space-lg)' }}
                            initial={{ opacity: 0, y: 20 }}
                            animate={{ opacity: 1, y: 0 }}
                            transition={{ delay: index * 0.1 }}
                        >
                            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', marginBottom: 'var(--space-md)' }}>
                                <div style={{
                                    width: '48px',
                                    height: '48px',
                                    borderRadius: 'var(--radius-lg)',
                                    background: 'rgba(255,107,53,0.15)',
                                    display: 'flex',
                                    alignItems: 'center',
                                    justifyContent: 'center',
                                    color: 'var(--primary)'
                                }}>
                                    {stat.icon}
                                </div>
                                <div style={{
                                    display: 'flex',
                                    alignItems: 'center',
                                    gap: '4px',
                                    color: stat.positive ? 'var(--success)' : 'var(--danger)',
                                    fontSize: '0.875rem',
                                    fontWeight: '500'
                                }}>
                                    {stat.positive ? <ArrowUpRight size={16} /> : <ArrowDownRight size={16} />}
                                    {stat.change}
                                </div>
                            </div>
                            <h3 style={{ fontWeight: '700', marginBottom: '4px' }}>{stat.value}</h3>
                            <p style={{ color: 'var(--gray-400)', fontSize: '0.875rem' }}>{stat.label}</p>
                        </motion.div>
                    ))}
                </div>

                {/* Charts Row */}
                <div style={{ display: 'grid', gridTemplateColumns: '2fr 1fr', gap: 'var(--space-lg)', marginBottom: 'var(--space-xl)' }}>
                    {/* Revenue Chart */}
                    <motion.div
                        className="glass-card-static"
                        style={{ padding: 'var(--space-xl)' }}
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ delay: 0.2 }}
                    >
                        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 'var(--space-lg)' }}>
                            <div>
                                <h4>Revenue Overview</h4>
                                <p style={{ color: 'var(--gray-400)', fontSize: '0.875rem' }}>Weekly revenue and customer trends</p>
                            </div>
                            <div style={{ display: 'flex', gap: 'var(--space-md)' }}>
                                <div style={{ display: 'flex', alignItems: 'center', gap: '6px' }}>
                                    <div style={{ width: '12px', height: '12px', borderRadius: '3px', background: 'var(--primary)' }}></div>
                                    <span style={{ fontSize: '0.875rem', color: 'var(--gray-400)' }}>Revenue</span>
                                </div>
                                <div style={{ display: 'flex', alignItems: 'center', gap: '6px' }}>
                                    <div style={{ width: '12px', height: '12px', borderRadius: '3px', background: 'var(--accent-teal)' }}></div>
                                    <span style={{ fontSize: '0.875rem', color: 'var(--gray-400)' }}>Customers</span>
                                </div>
                            </div>
                        </div>
                        <div style={{ height: '300px' }}>
                            <ResponsiveContainer width="100%" height="100%">
                                <AreaChart data={revenueData}>
                                    <defs>
                                        <linearGradient id="colorRevenue" x1="0" y1="0" x2="0" y2="1">
                                            <stop offset="5%" stopColor="#FF6B35" stopOpacity={0.3} />
                                            <stop offset="95%" stopColor="#FF6B35" stopOpacity={0} />
                                        </linearGradient>
                                        <linearGradient id="colorCustomers" x1="0" y1="0" x2="0" y2="1">
                                            <stop offset="5%" stopColor="#00D9C4" stopOpacity={0.3} />
                                            <stop offset="95%" stopColor="#00D9C4" stopOpacity={0} />
                                        </linearGradient>
                                    </defs>
                                    <CartesianGrid strokeDasharray="3 3" stroke="rgba(255,255,255,0.1)" />
                                    <XAxis dataKey="name" stroke="var(--gray-400)" fontSize={12} />
                                    <YAxis stroke="var(--gray-400)" fontSize={12} />
                                    <Tooltip content={<CustomTooltip />} />
                                    <Area type="monotone" dataKey="revenue" stroke="#FF6B35" strokeWidth={2} fill="url(#colorRevenue)" />
                                    <Area type="monotone" dataKey="customers" stroke="#00D9C4" strokeWidth={2} fill="url(#colorCustomers)" />
                                </AreaChart>
                            </ResponsiveContainer>
                        </div>
                    </motion.div>

                    {/* Table Utilization */}
                    <motion.div
                        className="glass-card-static"
                        style={{ padding: 'var(--space-xl)' }}
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ delay: 0.3 }}
                    >
                        <h4 style={{ marginBottom: 'var(--space-lg)' }}>Table Utilization</h4>
                        <div style={{ height: '200px' }}>
                            <ResponsiveContainer width="100%" height="100%">
                                <RechartsPie>
                                    <Pie
                                        data={tableUtilization}
                                        cx="50%"
                                        cy="50%"
                                        innerRadius={60}
                                        outerRadius={80}
                                        paddingAngle={5}
                                        dataKey="value"
                                    >
                                        {tableUtilization.map((entry, index) => (
                                            <Cell key={`cell-${index}`} fill={entry.color} />
                                        ))}
                                    </Pie>
                                    <Tooltip />
                                </RechartsPie>
                            </ResponsiveContainer>
                        </div>
                        <div style={{ display: 'flex', flexDirection: 'column', gap: 'var(--space-sm)', marginTop: 'var(--space-md)' }}>
                            {tableUtilization.map((item, index) => (
                                <div key={index} style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
                                    <div style={{ display: 'flex', alignItems: 'center', gap: 'var(--space-sm)' }}>
                                        <div style={{ width: '12px', height: '12px', borderRadius: '3px', background: item.color }}></div>
                                        <span style={{ fontSize: '0.875rem', color: 'var(--gray-300)' }}>{item.name}</span>
                                    </div>
                                    <span style={{ fontWeight: '600' }}>{item.value}%</span>
                                </div>
                            ))}
                        </div>
                    </motion.div>
                </div>

                {/* Second Row */}
                <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 'var(--space-lg)' }}>
                    {/* Wait Time Analysis */}
                    <motion.div
                        className="glass-card-static"
                        style={{ padding: 'var(--space-xl)' }}
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ delay: 0.4 }}
                    >
                        <h4 style={{ marginBottom: 'var(--space-lg)' }}>Wait Time Analysis</h4>
                        <div style={{ height: '250px' }}>
                            <ResponsiveContainer width="100%" height="100%">
                                <BarChart data={waitTimeData}>
                                    <CartesianGrid strokeDasharray="3 3" stroke="rgba(255,255,255,0.1)" />
                                    <XAxis dataKey="time" stroke="var(--gray-400)" fontSize={12} />
                                    <YAxis stroke="var(--gray-400)" fontSize={12} />
                                    <Tooltip content={<CustomTooltip />} />
                                    <Bar dataKey="avg" fill="#FF6B35" radius={[4, 4, 0, 0]} name="Average" />
                                    <Bar dataKey="max" fill="rgba(255,107,53,0.3)" radius={[4, 4, 0, 0]} name="Peak" />
                                </BarChart>
                            </ResponsiveContainer>
                        </div>
                    </motion.div>

                    {/* Top Dishes */}
                    <motion.div
                        className="glass-card-static"
                        style={{ padding: 'var(--space-xl)' }}
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ delay: 0.5 }}
                    >
                        <h4 style={{ marginBottom: 'var(--space-lg)' }}>Top Performing Dishes</h4>
                        <div style={{ display: 'flex', flexDirection: 'column', gap: 'var(--space-md)' }}>
                            {topDishes.map((dish, index) => (
                                <div key={index} style={{
                                    display: 'flex',
                                    alignItems: 'center',
                                    gap: 'var(--space-md)',
                                    padding: 'var(--space-sm)',
                                    background: 'rgba(255,255,255,0.03)',
                                    borderRadius: 'var(--radius-md)'
                                }}>
                                    <div style={{
                                        width: '32px',
                                        height: '32px',
                                        background: index === 0 ? 'var(--primary-gradient)' : 'rgba(255,255,255,0.1)',
                                        borderRadius: 'var(--radius-full)',
                                        display: 'flex',
                                        alignItems: 'center',
                                        justifyContent: 'center',
                                        fontWeight: '700',
                                        fontSize: '0.875rem'
                                    }}>
                                        {index + 1}
                                    </div>
                                    <div style={{ flex: 1 }}>
                                        <div style={{ fontWeight: '500', marginBottom: '2px' }}>{dish.name}</div>
                                        <div style={{ fontSize: '0.75rem', color: 'var(--gray-400)' }}>{dish.orders} orders</div>
                                    </div>
                                    <div style={{ textAlign: 'right' }}>
                                        <div style={{ fontWeight: '600', color: 'var(--primary)' }}>${dish.revenue.toLocaleString()}</div>
                                        <div style={{ fontSize: '0.75rem', color: 'var(--gray-400)' }}>revenue</div>
                                    </div>
                                </div>
                            ))}
                        </div>
                    </motion.div>
                </div>
            </main>
        </div>
    )
}
