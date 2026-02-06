// WebSocket service for real-time updates
class WebSocketService {
    constructor() {
        this.ws = null;
        this.listeners = new Map();
        this.reconnectAttempts = 0;
        this.maxReconnectAttempts = 5;
        this.reconnectDelay = 3000;
    }

    connect(url) {
        if (this.ws?.readyState === WebSocket.OPEN) return;

        try {
            this.ws = new WebSocket(url);

            this.ws.onopen = () => {
                console.log('🔌 WebSocket connected');
                this.reconnectAttempts = 0;
                this.emit('connected', { status: 'connected' });
            };

            this.ws.onmessage = (event) => {
                try {
                    const data = JSON.parse(event.data);
                    this.emit(data.type, data.payload);
                } catch (e) {
                    console.error('Failed to parse WebSocket message:', e);
                }
            };

            this.ws.onclose = () => {
                console.log('🔌 WebSocket disconnected');
                this.emit('disconnected', { status: 'disconnected' });
                this.attemptReconnect(url);
            };

            this.ws.onerror = (error) => {
                console.error('WebSocket error:', error);
                this.emit('error', { error });
            };
        } catch (error) {
            console.error('Failed to create WebSocket:', error);
        }
    }

    attemptReconnect(url) {
        if (this.reconnectAttempts < this.maxReconnectAttempts) {
            this.reconnectAttempts++;
            console.log(`Reconnecting... Attempt ${this.reconnectAttempts}`);
            setTimeout(() => this.connect(url), this.reconnectDelay);
        }
    }

    disconnect() {
        if (this.ws) {
            this.ws.close();
            this.ws = null;
        }
    }

    send(type, payload) {
        if (this.ws?.readyState === WebSocket.OPEN) {
            this.ws.send(JSON.stringify({ type, payload }));
        }
    }

    on(event, callback) {
        if (!this.listeners.has(event)) {
            this.listeners.set(event, new Set());
        }
        this.listeners.get(event).add(callback);

        // Return unsubscribe function
        return () => {
            this.listeners.get(event)?.delete(callback);
        };
    }

    off(event, callback) {
        this.listeners.get(event)?.delete(callback);
    }

    emit(event, data) {
        this.listeners.get(event)?.forEach(callback => callback(data));
    }
}

// Singleton instance
export const wsService = new WebSocketService();

// Event types
export const WS_EVENTS = {
    // Queue events
    QUEUE_UPDATED: 'queue:updated',
    QUEUE_POSITION_CHANGED: 'queue:position_changed',
    QUEUE_YOUR_TURN: 'queue:your_turn',

    // Table events
    TABLE_STATUS_CHANGED: 'table:status_changed',
    TABLE_AVAILABLE: 'table:available',

    // Order events
    ORDER_STATUS_CHANGED: 'order:status_changed',
    ORDER_READY: 'order:ready',

    // Notification events
    NOTIFICATION: 'notification'
};

export default wsService;
