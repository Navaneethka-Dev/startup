import { useState } from 'react'
import { motion } from 'framer-motion'
import {
    Settings as SettingsIcon,
    User,
    Bell,
    Shield,
    Palette,
    Globe,
    CreditCard,
    HelpCircle,
    Save,
    ChevronRight,
    Toggle,
    Moon,
    Sun
} from 'lucide-react'
import Sidebar from '../components/Sidebar'

export default function Settings() {
    const [activeSection, setActiveSection] = useState('profile')
    const [notifications, setNotifications] = useState({
        emailUpdates: true,
        smsAlerts: true,
        queueNotifications: true,
        orderUpdates: true,
        marketingEmails: false
    })
    const [darkMode, setDarkMode] = useState(true)

    const sections = [
        { id: 'profile', label: 'Profile', icon: <User size={20} /> },
        { id: 'notifications', label: 'Notifications', icon: <Bell size={20} /> },
        { id: 'appearance', label: 'Appearance', icon: <Palette size={20} /> },
        { id: 'security', label: 'Security', icon: <Shield size={20} /> },
        { id: 'billing', label: 'Billing', icon: <CreditCard size={20} /> },
        { id: 'integrations', label: 'Integrations', icon: <Globe size={20} /> },
        { id: 'help', label: 'Help & Support', icon: <HelpCircle size={20} /> },
    ]

    const ToggleSwitch = ({ enabled, onChange }) => (
        <button
            onClick={() => onChange(!enabled)}
            style={{
                width: '52px',
                height: '28px',
                borderRadius: 'var(--radius-full)',
                background: enabled ? 'var(--primary-gradient)' : 'rgba(255,255,255,0.1)',
                border: 'none',
                cursor: 'pointer',
                position: 'relative',
                transition: 'background 0.2s'
            }}
        >
            <motion.div
                animate={{ x: enabled ? 24 : 2 }}
                style={{
                    width: '24px',
                    height: '24px',
                    borderRadius: '50%',
                    background: 'white',
                    position: 'absolute',
                    top: '2px',
                    boxShadow: '0 2px 8px rgba(0,0,0,0.2)'
                }}
            />
        </button>
    )

    const renderContent = () => {
        switch (activeSection) {
            case 'profile':
                return (
                    <div>
                        <h3 style={{ marginBottom: 'var(--space-lg)' }}>Restaurant Profile</h3>

                        <div style={{ display: 'flex', alignItems: 'center', gap: 'var(--space-xl)', marginBottom: 'var(--space-2xl)' }}>
                            <div style={{
                                width: '100px',
                                height: '100px',
                                borderRadius: 'var(--radius-xl)',
                                background: 'var(--primary-gradient)',
                                display: 'flex',
                                alignItems: 'center',
                                justifyContent: 'center',
                                fontSize: '2.5rem',
                                fontWeight: '700'
                            }}>
                                M
                            </div>
                            <div>
                                <h4>Marco's Bistro</h4>
                                <p style={{ color: 'var(--gray-400)', marginBottom: 'var(--space-sm)' }}>Italian Fine Dining</p>
                                <button className="btn btn-secondary btn-sm">Change Logo</button>
                            </div>
                        </div>

                        <div className="input-group">
                            <label className="input-label">Restaurant Name</label>
                            <input type="text" className="input-field" defaultValue="Marco's Bistro" />
                        </div>

                        <div className="input-group">
                            <label className="input-label">Description</label>
                            <textarea className="input-field" rows={3} defaultValue="Experience authentic Italian cuisine in an elegant atmosphere" />
                        </div>

                        <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 'var(--space-md)' }}>
                            <div className="input-group">
                                <label className="input-label">Phone</label>
                                <input type="tel" className="input-field" defaultValue="+1 (555) 123-4567" />
                            </div>
                            <div className="input-group">
                                <label className="input-label">Email</label>
                                <input type="email" className="input-field" defaultValue="hello@marcosbistro.com" />
                            </div>
                        </div>

                        <div className="input-group">
                            <label className="input-label">Address</label>
                            <input type="text" className="input-field" defaultValue="123 Main Street, Downtown" />
                        </div>

                        <button className="btn btn-primary" style={{ marginTop: 'var(--space-lg)' }}>
                            <Save size={18} />
                            Save Changes
                        </button>
                    </div>
                )

            case 'notifications':
                return (
                    <div>
                        <h3 style={{ marginBottom: 'var(--space-lg)' }}>Notification Preferences</h3>

                        <div style={{ display: 'flex', flexDirection: 'column', gap: 'var(--space-md)' }}>
                            {[
                                { key: 'emailUpdates', label: 'Email Updates', desc: 'Receive daily summary and reports via email' },
                                { key: 'smsAlerts', label: 'SMS Alerts', desc: 'Get SMS notifications for urgent matters' },
                                { key: 'queueNotifications', label: 'Queue Notifications', desc: 'Alerts when queue reaches capacity' },
                                { key: 'orderUpdates', label: 'Order Updates', desc: 'Notifications for new and updated orders' },
                                { key: 'marketingEmails', label: 'Marketing Emails', desc: 'Product updates and promotional content' },
                            ].map(item => (
                                <div key={item.key} style={{
                                    display: 'flex',
                                    justifyContent: 'space-between',
                                    alignItems: 'center',
                                    padding: 'var(--space-md)',
                                    background: 'rgba(255,255,255,0.03)',
                                    borderRadius: 'var(--radius-lg)'
                                }}>
                                    <div>
                                        <div style={{ fontWeight: '500', marginBottom: '4px' }}>{item.label}</div>
                                        <div style={{ color: 'var(--gray-400)', fontSize: '0.875rem' }}>{item.desc}</div>
                                    </div>
                                    <ToggleSwitch
                                        enabled={notifications[item.key]}
                                        onChange={(v) => setNotifications(prev => ({ ...prev, [item.key]: v }))}
                                    />
                                </div>
                            ))}
                        </div>
                    </div>
                )

            case 'appearance':
                return (
                    <div>
                        <h3 style={{ marginBottom: 'var(--space-lg)' }}>Appearance</h3>

                        <div style={{
                            display: 'flex',
                            justifyContent: 'space-between',
                            alignItems: 'center',
                            padding: 'var(--space-lg)',
                            background: 'rgba(255,255,255,0.03)',
                            borderRadius: 'var(--radius-lg)',
                            marginBottom: 'var(--space-xl)'
                        }}>
                            <div style={{ display: 'flex', alignItems: 'center', gap: 'var(--space-md)' }}>
                                {darkMode ? <Moon size={24} /> : <Sun size={24} />}
                                <div>
                                    <div style={{ fontWeight: '500' }}>Dark Mode</div>
                                    <div style={{ color: 'var(--gray-400)', fontSize: '0.875rem' }}>
                                        {darkMode ? 'Currently using dark theme' : 'Currently using light theme'}
                                    </div>
                                </div>
                            </div>
                            <ToggleSwitch enabled={darkMode} onChange={setDarkMode} />
                        </div>

                        <h4 style={{ marginBottom: 'var(--space-md)' }}>Accent Color</h4>
                        <div style={{ display: 'flex', gap: 'var(--space-md)', marginBottom: 'var(--space-xl)' }}>
                            {['#FF6B35', '#00D9C4', '#7B68EE', '#F59E0B', '#EF4444', '#10B981'].map(color => (
                                <button
                                    key={color}
                                    style={{
                                        width: '48px',
                                        height: '48px',
                                        borderRadius: 'var(--radius-lg)',
                                        background: color,
                                        border: color === '#FF6B35' ? '3px solid white' : 'none',
                                        cursor: 'pointer'
                                    }}
                                />
                            ))}
                        </div>
                    </div>
                )

            case 'security':
                return (
                    <div>
                        <h3 style={{ marginBottom: 'var(--space-lg)' }}>Security Settings</h3>

                        <div className="input-group">
                            <label className="input-label">Current Password</label>
                            <input type="password" className="input-field" />
                        </div>

                        <div className="input-group">
                            <label className="input-label">New Password</label>
                            <input type="password" className="input-field" />
                        </div>

                        <div className="input-group">
                            <label className="input-label">Confirm New Password</label>
                            <input type="password" className="input-field" />
                        </div>

                        <button className="btn btn-primary">Update Password</button>

                        <hr style={{ border: 'none', borderTop: '1px solid var(--glass-border)', margin: 'var(--space-2xl) 0' }} />

                        <h4 style={{ marginBottom: 'var(--space-md)' }}>Two-Factor Authentication</h4>
                        <p style={{ color: 'var(--gray-400)', marginBottom: 'var(--space-md)' }}>
                            Add an extra layer of security to your account
                        </p>
                        <button className="btn btn-secondary">Enable 2FA</button>
                    </div>
                )

            default:
                return (
                    <div style={{ textAlign: 'center', padding: 'var(--space-3xl)' }}>
                        <SettingsIcon size={64} style={{ color: 'var(--gray-500)', marginBottom: 'var(--space-lg)' }} />
                        <h3>Coming Soon</h3>
                        <p style={{ color: 'var(--gray-400)' }}>This section is under development</p>
                    </div>
                )
        }
    }

    return (
        <div className="dashboard-layout">
            <Sidebar />

            <main className="main-content">
                <div className="dashboard-header">
                    <div>
                        <h1 className="dashboard-title">Settings</h1>
                        <p className="dashboard-subtitle">Manage your restaurant preferences</p>
                    </div>
                </div>

                <div style={{ display: 'grid', gridTemplateColumns: '280px 1fr', gap: 'var(--space-xl)' }}>
                    {/* Settings Navigation */}
                    <div className="glass-card-static" style={{ padding: 'var(--space-md)', height: 'fit-content' }}>
                        {sections.map(section => (
                            <button
                                key={section.id}
                                onClick={() => setActiveSection(section.id)}
                                style={{
                                    width: '100%',
                                    display: 'flex',
                                    alignItems: 'center',
                                    justifyContent: 'space-between',
                                    padding: 'var(--space-md)',
                                    background: activeSection === section.id ? 'rgba(255,107,53,0.15)' : 'transparent',
                                    border: 'none',
                                    borderRadius: 'var(--radius-md)',
                                    cursor: 'pointer',
                                    color: activeSection === section.id ? 'var(--primary)' : 'var(--gray-300)',
                                    marginBottom: 'var(--space-xs)',
                                    transition: 'all 0.2s'
                                }}
                            >
                                <div style={{ display: 'flex', alignItems: 'center', gap: 'var(--space-md)' }}>
                                    {section.icon}
                                    <span>{section.label}</span>
                                </div>
                                <ChevronRight size={16} style={{ opacity: 0.5 }} />
                            </button>
                        ))}
                    </div>

                    {/* Settings Content */}
                    <motion.div
                        key={activeSection}
                        className="glass-card-static"
                        style={{ padding: 'var(--space-xl)' }}
                        initial={{ opacity: 0, x: 20 }}
                        animate={{ opacity: 1, x: 0 }}
                        transition={{ duration: 0.2 }}
                    >
                        {renderContent()}
                    </motion.div>
                </div>
            </main>
        </div>
    )
}
