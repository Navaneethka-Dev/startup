import { useState, useEffect } from 'react'
import { Link, useLocation } from 'react-router-dom'
import { motion } from 'framer-motion'

export default function Navbar() {
    const [scrolled, setScrolled] = useState(false)
    const location = useLocation()

    useEffect(() => {
        const handleScroll = () => {
            setScrolled(window.scrollY > 50)
        }
        window.addEventListener('scroll', handleScroll)
        return () => window.removeEventListener('scroll', handleScroll)
    }, [])

    const isLanding = location.pathname === '/'

    return (
        <nav className={`navbar ${scrolled ? 'scrolled' : ''}`}>
            <div className="container">
                <div className="navbar-content">
                    <Link to="/" className="navbar-brand">
                        <div className="navbar-logo">Q</div>
                        <span className="navbar-name">QDine</span>
                    </Link>

                    {isLanding && (
                        <div className="navbar-links">
                            <a href="#features" className="navbar-link">Features</a>
                            <a href="#how-it-works" className="navbar-link">How It Works</a>
                            <Link to="/app" className="navbar-link">Restaurants</Link>
                            <Link to="/dashboard" className="navbar-link">For Business</Link>
                        </div>
                    )}

                    <div className="navbar-actions">
                        {isLanding ? (
                            <>
                                <Link to="/dashboard" className="btn btn-ghost">Sign In</Link>
                                <Link to="/app" className="btn btn-primary">Get Started</Link>
                            </>
                        ) : (
                            <>
                                <Link to="/" className="btn btn-ghost">Home</Link>
                                <Link to={location.pathname.includes('dashboard') ? '/app' : '/dashboard'} className="btn btn-secondary">
                                    {location.pathname.includes('dashboard') ? 'Customer App' : 'Dashboard'}
                                </Link>
                            </>
                        )}
                    </div>
                </div>
            </div>
        </nav>
    )
}
