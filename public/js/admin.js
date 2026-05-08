document.addEventListener('DOMContentLoaded', async () => {
    const session = await checkSession();
    if (!session || session.role !== 'admin') {
        window.location.href = 'login.html';
        return;
    }
    
    loadComplaints();
    
    document.getElementById('filterStatus').addEventListener('change', loadComplaints);
});

async function loadComplaints() {
    const container = document.getElementById('complaintsContainer');
    const filter = document.getElementById('filterStatus').value;
    
    try {
        const response = await fetch('/api/complaints/all');
        let complaints = await response.json();
        
        if (filter !== 'all') {
            complaints = complaints.filter(c => c.status === filter);
        }
        
        updateStats(complaints);
        
        if (complaints.length === 0) {
            container.innerHTML = '<p class="loading">No complaints found.</p>';
            return;
        }
        
        container.innerHTML = complaints.map(complaint => `
            <div class="complaint-card">
                <div class="complaint-header">
                    <span class="complaint-id">ID: ${complaint.id}</span>
                    <span class="status-badge ${complaint.status.toLowerCase().replace(' ', '-')}">${complaint.status}</span>
                </div>
                <div class="complaint-details">
                    <p><strong>Citizen:</strong> ${complaint.userName}</p>
                    <p><strong>Category:</strong> ${complaint.category}</p>
                    <p><strong>Location:</strong> ${complaint.location}</p>
                    <p><strong>Description:</strong> ${complaint.description}</p>
                    <p><strong>Date:</strong> ${new Date(complaint.createdAt).toLocaleDateString()}</p>
                    ${complaint.image ? `<img src="/uploads/${complaint.image}" alt="Complaint" class="complaint-image">` : ''}
                </div>
                <div class="status-update">
                    <label>Update Status:</label>
                    <select onchange="updateStatus(${complaint.id}, this.value)">
                        <option value="Pending" ${complaint.status === 'Pending' ? 'selected' : ''}>Pending</option>
                        <option value="In Progress" ${complaint.status === 'In Progress' ? 'selected' : ''}>In Progress</option>
                        <option value="Resolved" ${complaint.status === 'Resolved' ? 'selected' : ''}>Resolved</option>
                    </select>
                </div>
            </div>
        `).join('');
    } catch (error) {
        container.innerHTML = '<p class="loading">Failed to load complaints.</p>';
    }
}

function updateStats(complaints) {
    const allComplaints = complaints;
    document.getElementById('totalComplaints').textContent = allComplaints.length;
    document.getElementById('pendingComplaints').textContent = allComplaints.filter(c => c.status === 'Pending').length;
    document.getElementById('inProgressComplaints').textContent = allComplaints.filter(c => c.status === 'In Progress').length;
    document.getElementById('resolvedComplaints').textContent = allComplaints.filter(c => c.status === 'Resolved').length;
}

async function updateStatus(id, status) {
    try {
        const response = await fetch(`/api/complaints/${id}/status`, {
            method: 'PUT',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({ status })
        });
        
        if (response.ok) {
            loadComplaints();
        }
    } catch (error) {
        alert('Failed to update status');
    }
}
