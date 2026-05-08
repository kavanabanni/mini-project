// Check authentication status and update navigation
async function checkAuth() {
    const token = getAuthToken();
    const user = getUser();
    
    if (token && user) {
        updateNavigation(user);
        return user;
    } else {
        updateNavigation(null);
        return null;
    }
}

// Update navigation based on user role
function updateNavigation(user) {
    const registerNav = document.getElementById('registerNav');
    const loginNav = document.getElementById('loginNav');
    const submitNav = document.getElementById('submitNav');
    const trackNav = document.getElementById('trackNav');
    const adminNav = document.getElementById('adminNav');
    const workerNav = document.getElementById('workerNav');
    const profileNav = document.getElementById('profileNav');
    const logoutNav = document.getElementById('logoutNav');
    
    if (user) {
        // Hide public links
        if (registerNav) registerNav.classList.add('d-none');
        if (loginNav) loginNav.classList.add('d-none');
        
        // Show authenticated links
        if (submitNav) submitNav.classList.remove('d-none');
        if (trackNav) trackNav.classList.remove('d-none');
        if (profileNav) profileNav.classList.remove('d-none');
        if (logoutNav) logoutNav.classList.remove('d-none');
        
        // Show role-specific links
        if (user.role === 'admin' && adminNav) {
            adminNav.classList.remove('d-none');
        }
        if (user.role === 'worker' && workerNav) {
            workerNav.classList.remove('d-none');
        }
    } else {
        // Show public links
        if (registerNav) registerNav.classList.remove('d-none');
        if (loginNav) loginNav.classList.remove('d-none');
        
        // Hide authenticated links
        if (submitNav) submitNav.classList.add('d-none');
        if (trackNav) trackNav.classList.add('d-none');
        if (adminNav) adminNav.classList.add('d-none');
        if (workerNav) workerNav.classList.add('d-none');
        if (profileNav) profileNav.classList.add('d-none');
        if (logoutNav) logoutNav.classList.add('d-none');
    }
}

// Logout function
async function logout() {
    removeAuthToken();
    showToast('Logged out successfully', 'success');
    setTimeout(() => {
        window.location.href = 'index.html';
    }, 1000);
}

// Protect page - redirect if not authenticated
function protectPage(requiredRole = null) {
    const user = getUser();
    const token = getAuthToken();
    
    if (!token || !user) {
        showToast('Please login to access this page', 'error');
        setTimeout(() => {
            window.location.href = 'login.html';
        }, 1500);
        return false;
    }
    
    if (requiredRole && user.role !== requiredRole) {
        showToast('You do not have permission to access this page', 'error');
        setTimeout(() => {
            window.location.href = 'index.html';
        }, 1500);
        return false;
    }
    
    return true;
}

// Initialize auth on page load
document.addEventListener('DOMContentLoaded', () => {
    checkAuth();
});
