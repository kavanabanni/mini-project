// API Configuration
const API_BASE_URL = 'http://localhost:3000/api';

// API Endpoints
const API_ENDPOINTS = {
    // Auth
    REGISTER: `${API_BASE_URL}/auth/register`,
    LOGIN: `${API_BASE_URL}/auth/login`,
    GET_ME: `${API_BASE_URL}/auth/me`,
    
    // Complaints
    COMPLAINTS: `${API_BASE_URL}/complaints`,
    COMPLAINT_BY_ID: (id) => `${API_BASE_URL}/complaints/${id}`,
    UPDATE_STATUS: (id) => `${API_BASE_URL}/complaints/${id}/status`,
    ASSIGN_COMPLAINT: (id) => `${API_BASE_URL}/complaints/${id}/assign`,
    RESOLVE_COMPLAINT: (id) => `${API_BASE_URL}/complaints/${id}/resolve`,
    UPVOTE_COMPLAINT: (id) => `${API_BASE_URL}/complaints/${id}/upvote`,
    NEARBY_COMPLAINTS: (lat, lng) => `${API_BASE_URL}/complaints/nearby/${lat}/${lng}`,
    COMPLAINT_STATS: `${API_BASE_URL}/complaints/stats`
};

// Get auth token from localStorage
const getAuthToken = () => {
    return localStorage.getItem('token');
};

// Set auth token
const setAuthToken = (token) => {
    localStorage.setItem('token', token);
};

// Remove auth token
const removeAuthToken = () => {
    localStorage.removeItem('token');
    localStorage.removeItem('user');
};

// Get user from localStorage
const getUser = () => {
    const user = localStorage.getItem('user');
    return user ? JSON.parse(user) : null;
};

// Set user
const setUser = (user) => {
    localStorage.setItem('user', JSON.stringify(user));
};

// API request helper with auth
const apiRequest = async (url, options = {}) => {
    const token = getAuthToken();
    
    const headers = {
        ...options.headers
    };
    
    // Add auth token if available
    if (token) {
        headers['Authorization'] = `Bearer ${token}`;
    }
    
    // Add Content-Type for JSON requests
    if (options.body && !(options.body instanceof FormData)) {
        headers['Content-Type'] = 'application/json';
    }
    
    try {
        const response = await fetch(url, {
            ...options,
            headers
        });
        
        const data = await response.json();
        
        if (!response.ok) {
            throw new Error(data.message || 'Request failed');
        }
        
        return data;
    } catch (error) {
        console.error('API Request Error:', error);
        throw error;
    }
};

// Show toast notification
const showToast = (message, type = 'info') => {
    const toastContainer = document.getElementById('toastContainer');
    if (!toastContainer) {
        const container = document.createElement('div');
        container.id = 'toastContainer';
        container.className = 'toast-container position-fixed top-0 end-0 p-3';
        document.body.appendChild(container);
    }
    
    const toastId = 'toast-' + Date.now();
    const bgClass = type === 'success' ? 'bg-success' : type === 'error' ? 'bg-danger' : 'bg-info';
    
    const toastHTML = `
        <div id="${toastId}" class="toast align-items-center text-white ${bgClass} border-0" role="alert">
            <div class="d-flex">
                <div class="toast-body">${message}</div>
                <button type="button" class="btn-close btn-close-white me-2 m-auto" data-bs-dismiss="toast"></button>
            </div>
        </div>
    `;
    
    document.getElementById('toastContainer').insertAdjacentHTML('beforeend', toastHTML);
    
    const toastElement = document.getElementById(toastId);
    const toast = new bootstrap.Toast(toastElement);
    toast.show();
    
    toastElement.addEventListener('hidden.bs.toast', () => {
        toastElement.remove();
    });
};

// Format date
const formatDate = (dateString) => {
    const options = { year: 'numeric', month: 'short', day: 'numeric', hour: '2-digit', minute: '2-digit' };
    return new Date(dateString).toLocaleDateString('en-US', options);
};

// Get status badge class
const getStatusBadgeClass = (status) => {
    const statusClasses = {
        'submitted': 'bg-info',
        'assigned': 'bg-primary',
        'in_progress': 'bg-warning',
        'resolved': 'bg-success',
        'rejected': 'bg-danger'
    };
    return statusClasses[status] || 'bg-secondary';
};

// Get priority badge class
const getPriorityBadgeClass = (priority) => {
    const priorityClasses = {
        'low': 'bg-secondary',
        'medium': 'bg-info',
        'high': 'bg-warning',
        'critical': 'bg-danger'
    };
    return priorityClasses[priority] || 'bg-secondary';
};

// Format category name
const formatCategory = (category) => {
    return category.replace(/_/g, ' ').replace(/\b\w/g, l => l.toUpperCase());
};
