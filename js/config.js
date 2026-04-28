// config.js - Central configuration for the whole frontend
// Change this ONE line when deploying or switching environments

// ========== ENVIRONMENT CONFIGURATION ==========
// For PRODUCTION (after deployment):
const API_URL = 'https://nicechy-backend.onrender.com/api';
const SOCKET_URL = 'https://nicechy-backend.onrender.com';

// For LOCAL DEVELOPMENT (uncomment these and comment the ones above):
// const API_URL = 'http://localhost:5000/api';
// const SOCKET_URL = 'http://localhost:5000';

// ========== HELPER FUNCTION ==========
async function fetchWithAuth(url, options = {}) {
    const token = localStorage.getItem('token');
    const response = await fetch(url, {
        ...options,
        headers: {
            'Authorization': token ? `Bearer ${token}` : '',
            'Content-Type': 'application/json',
            ...options.headers
        }
    });
    if (response.status === 401) {
        localStorage.removeItem('token');
        localStorage.removeItem('currentUser');
        window.location.href = 'login-page.html';
        throw new Error('Session expired. Please log in again.');
    }
    return response;
}