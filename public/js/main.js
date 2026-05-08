// Main JavaScript for home page

// Load statistics on home page
async function loadHomeStatistics() {
    try {
        const data = await apiRequest(API_ENDPOINTS.COMPLAINT_STATS);
        
        if (data.success) {
            document.getElementById('totalComplaintsHome').textContent = data.data.total || 0;
            document.getElementById('resolvedComplaintsHome').textContent = data.data.resolved || 0;
            document.getElementById('pendingComplaintsHome').textContent = data.data.pending || 0;
        }
    } catch (error) {
        console.error('Error loading statistics:', error);
    }
}

// Initialize home page
document.addEventListener('DOMContentLoaded', () => {
    // Load statistics if on home page
    if (document.getElementById('totalComplaintsHome')) {
        loadHomeStatistics();
    }
});
