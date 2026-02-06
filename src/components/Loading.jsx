import { motion } from 'framer-motion'

export function LoadingSpinner({ size = 40, color = 'var(--primary)' }) {
    return (
        <motion.div
            style={{
                width: size,
                height: size,
                border: `3px solid rgba(255, 255, 255, 0.1)`,
                borderTopColor: color,
                borderRadius: '50%'
            }}
            animate={{ rotate: 360 }}
            transition={{
                duration: 1,
                repeat: Infinity,
                ease: 'linear'
            }}
        />
    )
}

export function LoadingOverlay({ message = 'Loading...' }) {
    return (
        <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            style={{
                position: 'fixed',
                inset: 0,
                background: 'rgba(10, 10, 20, 0.85)',
                backdropFilter: 'blur(8px)',
                display: 'flex',
                flexDirection: 'column',
                alignItems: 'center',
                justifyContent: 'center',
                gap: 'var(--space-lg)',
                zIndex: 9999
            }}
        >
            <LoadingSpinner size={60} />
            <motion.p
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.2 }}
                style={{ color: 'var(--gray-300)', fontSize: '1.125rem' }}
            >
                {message}
            </motion.p>
        </motion.div>
    )
}

export function LoadingCard() {
    return (
        <div className="glass-card" style={{ padding: 'var(--space-xl)', textAlign: 'center' }}>
            <LoadingSpinner />
            <p style={{ marginTop: 'var(--space-md)', color: 'var(--gray-400)' }}>Loading...</p>
        </div>
    )
}

export function Skeleton({ width = '100%', height = 20, borderRadius = 'var(--radius-md)' }) {
    return (
        <motion.div
            style={{
                width,
                height,
                borderRadius,
                background: 'linear-gradient(90deg, rgba(255,255,255,0.05) 25%, rgba(255,255,255,0.1) 50%, rgba(255,255,255,0.05) 75%)',
                backgroundSize: '200% 100%'
            }}
            animate={{
                backgroundPosition: ['200% 0', '-200% 0']
            }}
            transition={{
                duration: 1.5,
                repeat: Infinity,
                ease: 'linear'
            }}
        />
    )
}

export function SkeletonCard() {
    return (
        <div className="glass-card" style={{ padding: 'var(--space-lg)' }}>
            <Skeleton height={150} borderRadius="var(--radius-lg)" />
            <div style={{ marginTop: 'var(--space-md)' }}>
                <Skeleton width="70%" height={24} />
            </div>
            <div style={{ marginTop: 'var(--space-sm)' }}>
                <Skeleton width="50%" height={16} />
            </div>
            <div style={{ marginTop: 'var(--space-md)', display: 'flex', gap: 'var(--space-sm)' }}>
                <Skeleton width={80} height={32} borderRadius="var(--radius-full)" />
                <Skeleton width={80} height={32} borderRadius="var(--radius-full)" />
            </div>
        </div>
    )
}

export default LoadingSpinner
