// Protect page
if (!protectPage()) {
    throw new Error('Unauthorized');
}

let allComplaints = [];

// Load complaints
async function loadComplaints() {
    const container = document.getElementById('complaintsContainer');
    container.innerHTML = '<div class="loading-spinner"><div class="spinner-border text-primary"></div></div>';
    
    try {
        const statusFilter = document.getElementById('statusFilter').value;
        const categoryFilter = document.getElementById('categoryFilter').value;
        const priorityFilter = document.getElementById('priorityFilter').value;
        
        let url = API_ENDPOINTS.COMPLAINTS + '?';
        if (statusFilter) url += `status=${statusFilter}&`;
        if (categoryFilter) url += `category=${categoryFilter}&`;
        if (priorityFilter) url += `priority=${priorityFilter}&`;
        
        const data = await apiRequest(url);
        
        if (data.success) {
            allComplaints = data.data;
            displayComplaints(allComplaints);
        }
    } catch (error) {
        container.innerHTML = `
            <div class="alert alert-danger">
                <i class="bi bi-exclamation-triangle"></i> ${error.message}
            </div>
        `;
    }
}

// Display complaints
function displayComplaints(complaints) {
    const container = document.getElementById('complaintsContainer');
    
    if (complaints.length === 0) {
        container.innerHTML = `
            <div class="empty-state">
                <i class="bi bi-inbox"></i>
                <h4>No complaints found</h4>
                <p class="text-muted">Submit your first complaint to get started</p>
                <a href="submit-complaint.html" class="btn btn-primary">
                    <i class="bi bi-plus-circle"></i> Submit Complaint
                </a>
            </div>
        `;
        return;
    }
    
    container.innerHTML = complaints.map(complaint => `
        <div class="card complaint-card priority-${complaint.priority} shadow-sm mb-3 fade-in">
            <div class="card-body">
                <div class="row">
                    <div class="col-md-8">
                        <h5 class="card-title">
                            ${complaint.title}
                            ${complaint.isDuplicate ? '<span class="badge bg-warning ms-2">Duplicate</span>' : ''}
                        </h5>
                        <p class="text-muted mb-2">
                            <strong>ID:</strong> ${complaint.complaintId} | 
                            <strong>Category:</strong> ${formatCategory(complaint.category)}
                        </p>
                        <p class="card-text">${complaint.description.substring(0, 150)}${complaint.description.length > 150 ? '...' : ''}</p>
                        <p class="text-muted mb-0">
                            <i class="bi bi-geo-alt"></i> ${complaint.location.address}
                        </p>
                    </div>
                    <div class="col-md-4 text-md-end">
                        <span class="badge ${getStatusBadgeClass(complaint.status)} status-badge mb-2">${complaint.status.replace('_', ' ').toUpperCase()}</span>
                        <span class="badge ${getPriorityBadgeClass(complaint.priority)} priority-badge d-block mb-2">${complaint.priority.toUpperCase()}</span>
                        <p class="text-muted mb-2"><small>${formatDate(complaint.createdAt)}</small></p>
                        <button class="btn btn-sm btn-primary" onclick="viewComplaint('${complaint._id}')">
                            <i class="bi bi-eye"></i> View Details
                        </button>
                        <button class="btn btn-sm btn-outline-primary" onclick="upvoteComplaint('${complaint._id}')">
                            <i class="bi bi-hand-thumbs-up"></i> ${complaint.upvotes}
                        </button>
                    </div>
                </div>
            </div>
        </div>
    `).join('');
}

// View complaint details
async function viewComplaint(id) {
    try {
        const data = await apiRequest(API_ENDPOINTS.COMPLAINT_BY_ID(id));
        
        if (data.success) {
            const complaint = data.data;
            const modalBody = document.getElementById('modalBody');
            
            modalBody.innerHTML = `
                <div class="mb-3">
                    <h6>Complaint ID</h6>
                    <p>${complaint.complaintId}</p>
                </div>
                <div class="mb-3">
                    <h6>Title</h6>
                    <p>${complaint.title}</p>
                </div>
                <div class="mb-3">
                    <h6>Category</h6>
                    <p>${formatCategory(complaint.category)}</p>
                </div>
                <div class="mb-3">
                    <h6>Description</h6>
                    <p>${complaint.description}</p>
                </div>
                <div class="mb-3">
                    <h6>Location</h6>
                    <p><i class="bi bi-geo-alt"></i> ${complaint.location.address}</p>
                </div>
                <div class="mb-3">
                    <h6>Status</h6>
                    <span class="badge ${getStatusBadgeClass(complaint.status)}">${complaint.status.replace('_', ' ').toUpperCase()}</span>
                </div>
                <div class="mb-3">
                    <h6>Priority</h6>
                    <span class="badge ${getPriorityBadgeClass(complaint.priority)}">${complaint.priority.toUpperCase()}</span>
                </div>
                ${complaint.officeDetails ? `
                    <div class="mb-3">
                        <h6><i class="bi bi-building"></i> Routed To Office</h6>
                        <div class="card bg-light">
                            <div class="card-body">
                                <p class="mb-1"><strong>${complaint.officeDetails.name}</strong></p>
                                <p class="mb-1 text-muted"><small><i class="bi bi-geo-alt"></i> ${complaint.officeDetails.area}</small></p>
                                <p class="mb-1 text-muted"><small><i class="bi bi-telephone"></i> ${complaint.officeDetails.phone}</small></p>
                                <p class="mb-0 text-muted"><small><i class="bi bi-envelope"></i> ${complaint.officeDetails.email}</small></p>
                            </div>
                        </div>
                    </div>
                ` : ''}
                ${complaint.images && complaint.images.length > 0 ? `
                    <div class="mb-3">
                        <h6>Images</h6>
                        <div class="row g-2">
                            ${complaint.images.map(img => `
                                <div class="col-md-4">
                                    <img src="/uploads/${img}" class="img-fluid rounded" alt="Complaint image">
                                </div>
                            `).join('')}
                        </div>
                    </div>
                ` : ''}
                ${complaint.assignedTo ? `
                    <div class="mb-3">
                        <h6>Assigned To</h6>
                        <p>${complaint.assignedTo.name}</p>
                    </div>
                ` : ''}
                ${complaint.resolutionImage ? `
                    <div class="mb-3">
                        <h6>Resolution Image</h6>
                        <img src="/uploads/${complaint.resolutionImage}" class="img-fluid rounded" alt="Resolution">
                    </div>
                ` : ''}
                ${complaint.resolutionComment ? `
                    <div class="mb-3">
                        <h6>Resolution Comment</h6>
                        <p>${complaint.resolutionComment}</p>
                    </div>
                ` : ''}
                <div class="mb-3">
                    <h6>Timeline</h6>
                    <div class="timeline">
                        ${complaint.timeline.map(item => `
                            <div class="timeline-item">
                                <div class="timeline-icon"></div>
                                <div class="timeline-content">
                                    <strong>${item.status.replace('_', ' ').toUpperCase()}</strong>
                                    <p class="mb-1">${item.comment}</p>
                                    <small class="text-muted">${formatDate(item.timestamp)}</small>
                                </div>
                            </div>
                        `).join('')}
                    </div>
                </div>
            `;
            
            const modal = new bootstrap.Modal(document.getElementById('complaintModal'));
            modal.show();
        }
    } catch (error) {
        showToast('Failed to load complaint details', 'error');
    }
}

// Upvote complaint
async function upvoteComplaint(id) {
    try {
        const data = await apiRequest(API_ENDPOINTS.UPVOTE_COMPLAINT(id), {
            method: 'PUT'
        });
        
        if (data.success) {
            showToast('Upvoted successfully!', 'success');
            loadComplaints();
        }
    } catch (error) {
        showToast(error.message || 'Failed to upvote', 'error');
    }
}

// Search complaints
function searchComplaints() {
    const searchTerm = document.getElementById('searchInput').value.toLowerCase();
    
    if (!searchTerm) {
        displayComplaints(allComplaints);
        return;
    }
    
    const filtered = allComplaints.filter(complaint => 
        complaint.complaintId.toLowerCase().includes(searchTerm) ||
        complaint.title.toLowerCase().includes(searchTerm) ||
        complaint.description.toLowerCase().includes(searchTerm)
    );
    
    displayComplaints(filtered);
}

// Reset filters
function resetFilters() {
    document.getElementById('statusFilter').value = '';
    document.getElementById('categoryFilter').value = '';
    document.getElementById('priorityFilter').value = '';
    document.getElementById('searchInput').value = '';
    loadComplaints();
}

// Initialize
document.addEventListener('DOMContentLoaded', () => {
    loadComplaints();
    
    // Add search on enter key
    document.getElementById('searchInput').addEventListener('keypress', (e) => {
        if (e.key === 'Enter') {
            searchComplaints();
        }
    });
});
