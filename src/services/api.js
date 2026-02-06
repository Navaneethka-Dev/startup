// API Service for QDine
const API_URL = import.meta.env.VITE_API_URL || '';

class ApiService {
    constructor(baseUrl) {
        this.baseUrl = baseUrl;
    }

    async request(endpoint, options = {}) {
        const url = `${this.baseUrl}${endpoint}`;

        const config = {
            headers: {
                'Content-Type': 'application/json',
                ...options.headers,
            },
            ...options,
        };

        // Add auth token if available
        const token = localStorage.getItem('authToken');
        if (token) {
            config.headers.Authorization = `Bearer ${token}`;
        }

        try {
            const response = await fetch(url, config);

            if (!response.ok) {
                const error = await response.json().catch(() => ({ message: 'Network error' }));
                throw new Error(error.message || `HTTP error! status: ${response.status}`);
            }

            return await response.json();
        } catch (error) {
            console.error(`API Error [${endpoint}]:`, error);
            throw error;
        }
    }

    // GET request
    get(endpoint) {
        return this.request(endpoint, { method: 'GET' });
    }

    // POST request
    post(endpoint, data) {
        return this.request(endpoint, {
            method: 'POST',
            body: JSON.stringify(data),
        });
    }

    // PUT request
    put(endpoint, data) {
        return this.request(endpoint, {
            method: 'PUT',
            body: JSON.stringify(data),
        });
    }

    // DELETE request
    delete(endpoint) {
        return this.request(endpoint, { method: 'DELETE' });
    }
}

const api = new ApiService(API_URL);

// Restaurant endpoints
export const restaurantApi = {
    getAll: () => api.get('/api/restaurants'),
    getById: (id) => api.get(`/api/restaurants/${id}`),
    create: (data) => api.post('/api/restaurants', data),
    update: (id, data) => api.put(`/api/restaurants/${id}`, data),
    delete: (id) => api.delete(`/api/restaurants/${id}`),
};

// Queue endpoints
export const queueApi = {
    getByRestaurant: (restaurantId) => api.get(`/api/queue/restaurant/${restaurantId}`),
    join: (data) => api.post('/api/queue/join', data),
    getPosition: (id) => api.get(`/api/queue/${id}`),
    seat: (id, tableId) => api.put(`/api/queue/${id}/seat`, { table_id: tableId }),
    cancel: (id) => api.put(`/api/queue/${id}/cancel`),
    notify: (id, message) => api.post(`/api/queue/${id}/notify`, { message }),
};

// Table endpoints
export const tableApi = {
    getByRestaurant: (restaurantId) => api.get(`/api/tables/restaurant/${restaurantId}`),
    getById: (id) => api.get(`/api/tables/${id}`),
    updateStatus: (id, status, duration) => api.put(`/api/tables/${id}/status`, {
        status,
        estimated_duration_minutes: duration
    }),
    clear: (id) => api.put(`/api/tables/${id}/clear`),
    reserve: (id, data) => api.put(`/api/tables/${id}/reserve`, data),
    create: (data) => api.post('/api/tables', data),
    delete: (id) => api.delete(`/api/tables/${id}`),
    getPrediction: (id) => api.get(`/api/tables/${id}/prediction`),
};

// Menu endpoints
export const menuApi = {
    getByRestaurant: (restaurantId) => api.get(`/api/menu/restaurant/${restaurantId}`),
    getItemsByRestaurant: (restaurantId) => api.get(`/api/menu/restaurant/${restaurantId}/items`),
    getItem: (id) => api.get(`/api/menu/items/${id}`),
    createItem: (data) => api.post('/api/menu/items', data),
    updateItem: (id, data) => api.put(`/api/menu/items/${id}`, data),
    deleteItem: (id) => api.delete(`/api/menu/items/${id}`),
    createCategory: (data) => api.post('/api/menu/categories', data),
    updateCategory: (id, data) => api.put(`/api/menu/categories/${id}`, data),
    deleteCategory: (id) => api.delete(`/api/menu/categories/${id}`),
};

// Order endpoints
export const orderApi = {
    getByRestaurant: (restaurantId, status) => {
        let url = `/api/orders/restaurant/${restaurantId}`;
        if (status) url += `?status=${status}`;
        return api.get(url);
    },
    getById: (id) => api.get(`/api/orders/${id}`),
    create: (data) => api.post('/api/orders', data),
    updateStatus: (id, status) => api.put(`/api/orders/${id}/status`, { status }),
    addItem: (orderId, item) => api.post(`/api/orders/${orderId}/items`, item),
    cancel: (id) => api.put(`/api/orders/${id}/cancel`),
};

// Analytics endpoints
export const analyticsApi = {
    getOverview: (restaurantId, period = '7d') =>
        api.get(`/api/analytics/restaurant/${restaurantId}/overview?period=${period}`),
    getRevenue: (restaurantId, period = '7d') =>
        api.get(`/api/analytics/restaurant/${restaurantId}/revenue?period=${period}`),
    getWaitTimes: (restaurantId) =>
        api.get(`/api/analytics/restaurant/${restaurantId}/wait-times`),
    getTableUtilization: (restaurantId) =>
        api.get(`/api/analytics/restaurant/${restaurantId}/table-utilization`),
    getTopItems: (restaurantId, limit = 10) =>
        api.get(`/api/analytics/restaurant/${restaurantId}/top-items?limit=${limit}`),
    getPeakHours: (restaurantId) =>
        api.get(`/api/analytics/restaurant/${restaurantId}/peak-hours`),
    getCustomerFlow: (restaurantId) =>
        api.get(`/api/analytics/restaurant/${restaurantId}/customer-flow`),
};

// Health check
export const healthCheck = () => api.get('/api/health');

export default api;
