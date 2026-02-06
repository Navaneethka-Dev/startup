import { Link, useLocation } from 'react-router-dom'
import {
    LayoutDashboard,
    Users,
    UtensilsCrossed,
    BarChart3,
    Settings,
    LogOut,
    HelpCircle,
    Grid3X3,
    ClipboardList
} from 'lucide-react'

export default function Sidebar() {
    const location = useLocation()

    const navItems = [
        { path: '/dashboard', icon: <LayoutDashboard size={20} />, label: 'Dashboard' },
        { path: '/dashboard/queue', icon: <Users size={20} />, label: 'Queue' },
        { path: '/dashboard/tables', icon: <Grid3X3 size={20} />, label: 'Tables' },
        { path: '/dashboard/menu', icon: <UtensilsCrossed size={20} />, label: 'Menu' },
        { path: '/dashboard/orders', icon: <ClipboardList size={20} />, label: 'Orders' },
        { path: '/dashboard/analytics', icon: <BarChart3 size={20} />, label: 'Analytics' },
    ]

    const bottomItems = [
        { path: '/dashboard/settings', icon: <Settings size={20} />, label: 'Settings' },
        { path: '#', icon: <HelpCircle size={20} />, label: 'Help' },
    ]

    return (
        <aside className="sidebar">
            <div className="sidebar-brand">
                <div style={{
                    width: '45px',
                    height: '45px',
                    background: 'var(--primary-gradient)',
                    borderRadius: 'var(--radius-lg)',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    fontFamily: 'var(--font-display)',
                    fontWeight: '800',
                    fontSize: '1.5rem',
                    color: 'var(--white)',
                    boxShadow: '0 4px 15px rgba(255, 107, 53, 0.4)'
                }}>
                    Q
                </div>
                <div>
                    <div style={{ fontFamily: 'var(--font-display)', fontSize: '1.25rem', fontWeight: '700' }}>QDine</div>
                    <div style={{ fontSize: '0.75rem', color: 'var(--gray-500)' }}>Restaurant Portal</div>
                </div>
            </div>

            <nav className="sidebar-nav">
                {navItems.map((item) => (
                    <Link
                        key={item.path}
                        to={item.path}
                        className={`sidebar-link ${location.pathname === item.path ? 'active' : ''}`}
                    >
                        {item.icon}
                        {item.label}
                    </Link>
                ))}
            </nav>

            <div style={{ marginTop: 'auto', paddingTop: 'var(--space-xl)', borderTop: '1px solid var(--glass-border)' }}>
                {bottomItems.map((item, index) => (
                    <Link
                        key={index}
                        to={item.path}
                        className="sidebar-link"
                    >
                        {item.icon}
                        {item.label}
                    </Link>
                ))}

                <div style={{
                    display: 'flex',
                    alignItems: 'center',
                    gap: 'var(--space-md)',
                    padding: 'var(--space-md)',
                    marginTop: 'var(--space-lg)',
                    background: 'rgba(255,255,255,0.03)',
                    borderRadius: 'var(--radius-lg)'
                }}>
                    <div style={{
                        width: '40px',
                        height: '40px',
                        background: 'var(--primary-gradient)',
                        borderRadius: 'var(--radius-full)',
                        display: 'flex',
                        alignItems: 'center',
                        justifyContent: 'center',
                        fontWeight: '700'
                    }}>
                        M
                    </div>
                    <div style={{ flex: 1 }}>
                        <div style={{ fontWeight: '500', fontSize: '0.875rem' }}>Marco's Bistro</div>
                        <div style={{ fontSize: '0.75rem', color: 'var(--gray-500)' }}>Manager</div>
                    </div>
                    <button style={{
                        background: 'transparent',
                        border: 'none',
                        color: 'var(--gray-400)',
                        cursor: 'pointer',
                        padding: '4px'
                    }}>
                        <LogOut size={18} />
                    </button>
                </div>
            </div>
        </aside>
    )
}
