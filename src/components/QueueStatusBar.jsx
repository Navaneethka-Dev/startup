import { useContext } from 'react'
import { motion } from 'framer-motion'
import { Clock, Users, X } from 'lucide-react'
import { AppContext } from '../App'

export default function QueueStatusBar() {
    const { userQueueStatus, leaveQueue, restaurants } = useContext(AppContext)

    if (!userQueueStatus) return null

    const restaurant = restaurants.find(r => r.id === userQueueStatus.restaurantId)

    return (
        <motion.div
            className="queue-status-card glass-card"
            initial={{ y: 100, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            exit={{ y: 100, opacity: 0 }}
        >
            <div className="queue-status-info">
                <div className="queue-status-icon">
                    <Clock size={24} />
                </div>
                <div className="queue-status-text">
                    <h4>You're #{userQueueStatus.position} in queue</h4>
                    <p>{restaurant?.name || 'Restaurant'} • {userQueueStatus.partySize} guests</p>
                </div>
            </div>

            <div className="queue-status-time">
                <span>{userQueueStatus.estimatedWait}</span>
                <small>min wait</small>
            </div>

            <button
                className="btn btn-ghost btn-icon"
                onClick={leaveQueue}
                style={{ marginLeft: 'var(--space-md)' }}
                title="Leave Queue"
            >
                <X size={20} />
            </button>
        </motion.div>
    )
}
