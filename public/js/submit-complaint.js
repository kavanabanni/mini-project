// Protect page - only authenticated users
if (!protectPage()) {
    throw new Error('Unauthorized');
}

let map;
let marker;
let selectedLocation = null;

// Initialize map
function initMap() {
    // Default location (you can change this)
    const defaultLat = 28.6139;
    const defaultLng = 77.2090;
    
    map = L.map('map').setView([defaultLat, defaultLng], 13);
    
    L.tileLayer('https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png', {
        attribution: '© OpenStreetMap contributors'
    }).addTo(map);
    
    // Add click event to map
    map.on('click', function(e) {
        selectLocation(e.latlng.lat, e.latlng.lng);
    });
}

// Select location on map
async function selectLocation(lat, lng) {
    selectedLocation = { lat, lng };
    
    // Remove existing marker
    if (marker) {
        map.removeLayer(marker);
    }
    
    // Add new marker
    marker = L.marker([lat, lng]).addTo(map);
    
    // Update form fields
    document.getElementById('latitude').value = lat;
    document.getElementById('longitude').value = lng;
    
    // Reverse geocode to get address
    try {
        const response = await fetch(`https://nominatim.openstreetmap.org/reverse?format=json&lat=${lat}&lon=${lng}`);
        const data = await response.json();
        document.getElementById('address').value = data.display_name;
    } catch (error) {
        console.error('Geocoding error:', error);
    }
    
    // Load nearby complaints
    loadNearbyComplaints(lat, lng);
}

// Get current location
function getCurrentLocation() {
    if (navigator.geolocation) {
        navigator.geolocation.getCurrentPosition(
            (position) => {
                const lat = position.coords.latitude;
                const lng = position.coords.longitude;
                map.setView([lat, lng], 15);
                selectLocation(lat, lng);
                showToast('Location detected successfully', 'success');
            },
            (error) => {
                showToast('Unable to get your location', 'error');
            }
        );
    } else {
        showToast('Geolocation is not supported by your browser', 'error');
    }
}

// Load nearby complaints
async function loadNearbyComplaints(lat, lng) {
    try {
        const data = await apiRequest(API_ENDPOINTS.NEARBY_COMPLAINTS(lat, lng));
        
        if (data.success && data.data.length > 0) {
            const nearbyCard = document.getElementById('nearbyComplaintsCard');
            const nearbyContainer = document.getElementById('nearbyComplaints');
            
            nearbyCard.style.display = 'block';
            
            nearbyContainer.innerHTML = data.data.map(complaint => `
                <div class="card mb-2">
                    <div class="card-body">
                        <h6 class="card-title">${complaint.complaintId}</h6>
                        <p class="card-text mb-1"><small>${formatCategory(complaint.category)}</small></p>
                        <p class="card-text mb-0"><small class="text-muted">${complaint.location.address}</small></p>
                    </div>
                </div>
            `).join('');
        }
    } catch (error) {
        console.error('Error loading nearby complaints:', error);
    }
}

// Handle image preview
document.getElementById('images').addEventListener('change', function(e) {
    const files = e.target.files;
    const preview = document.getElementById('imagePreview');
    preview.innerHTML = '';
    
    if (files.length > 5) {
        showToast('Maximum 5 images allowed', 'error');
        e.target.value = '';
        return;
    }
    
    Array.from(files).forEach((file, index) => {
        if (file.size > 5242880) { // 5MB
            showToast(`Image ${index + 1} is too large. Max size is 5MB`, 'error');
            return;
        }
        
        const reader = new FileReader();
        reader.onload = function(e) {
            const div = document.createElement('div');
            div.className = 'image-preview-item';
            div.innerHTML = `
                <img src="${e.target.result}" alt="Preview">
                <button type="button" class="remove-image" onclick="removeImage(${index})">
                    <i class="bi bi-x"></i>
                </button>
            `;
            preview.appendChild(div);
        };
        reader.readAsDataURL(file);
    });
});

// Remove image from preview
function removeImage(index) {
    const input = document.getElementById('images');
    const dt = new DataTransfer();
    const files = input.files;
    
    for (let i = 0; i < files.length; i++) {
        if (i !== index) {
            dt.items.add(files[i]);
        }
    }
    
    input.files = dt.files;
    input.dispatchEvent(new Event('change'));
}

// Submit complaint form
document.getElementById('complaintForm').addEventListener('submit', async (e) => {
    e.preventDefault();
    
    // Validate location
    if (!selectedLocation) {
        showToast('Please select a location on the map', 'error');
        return;
    }
    
    const formData = new FormData();
    formData.append('category', document.getElementById('category').value);
    formData.append('title', document.getElementById('title').value);
    formData.append('description', document.getElementById('description').value);
    
    // Add location data
    const locationData = {
        address: document.getElementById('address').value,
        coordinates: {
            lat: selectedLocation.lat,
            lng: selectedLocation.lng
        }
    };
    formData.append('location', JSON.stringify(locationData));
    
    // Add images
    const images = document.getElementById('images').files;
    for (let i = 0; i < images.length; i++) {
        formData.append('images', images[i]);
    }
    
    const submitBtn = e.target.querySelector('button[type="submit"]');
    const originalText = submitBtn.innerHTML;
    submitBtn.disabled = true;
    submitBtn.innerHTML = '<span class="spinner-border spinner-border-sm me-2"></span>Submitting...';
    
    try {
        const response = await fetch(API_ENDPOINTS.COMPLAINTS, {
            method: 'POST',
            headers: {
                'Authorization': `Bearer ${getAuthToken()}`
            },
            body: formData
        });
        
        const data = await response.json();
        
        if (!response.ok) {
            throw new Error(data.message || 'Failed to submit complaint');
        }
        
        if (data.success) {
            // Check for duplicate
            if (data.isDuplicate) {
                const duplicateAlert = document.getElementById('duplicateAlert');
                const duplicateMessage = document.getElementById('duplicateMessage');
                duplicateAlert.classList.remove('d-none');
                duplicateMessage.textContent = `A similar ${formatCategory(data.duplicateComplaint.category)} complaint already exists nearby (ID: ${data.duplicateComplaint.complaintId}). Your complaint has been linked to it.`;
            }
            
            // Show office routing information
            let successMessage = `Complaint submitted successfully! ID: ${data.data.complaintId}`;
            if (data.routedTo) {
                successMessage += `\n\nRouted to: ${data.routedTo.details.name}\nArea: ${data.routedTo.details.area}\nContact: ${data.routedTo.details.phone}`;
            }
            
            showToast(successMessage, 'success');
            
            // Show detailed routing modal
            if (data.routedTo) {
                showRoutingModal(data.data.complaintId, data.routedTo);
            }
            
            setTimeout(() => {
                window.location.href = 'track-complaint.html';
            }, 3000);
        }
    } catch (error) {
        showToast(error.message || 'Failed to submit complaint', 'error');
        submitBtn.disabled = false;
        submitBtn.innerHTML = originalText;
    }
});

// Initialize on page load
document.addEventListener('DOMContentLoaded', () => {
    initMap();
});


// Show routing modal with office details
function showRoutingModal(complaintId, routingInfo) {
    const officeTypeNames = {
        'pdo': 'Panchayat Development Office (PDO)',
        'municipal': 'Municipal Corporation',
        'ward_office': 'Ward Office',
        'district_office': 'District Office'
    };
    
    const modalHTML = `
        <div class="modal fade" id="routingModal" tabindex="-1">
            <div class="modal-dialog modal-dialog-centered">
                <div class="modal-content">
                    <div class="modal-header bg-success text-white">
                        <h5 class="modal-title">
                            <i class="bi bi-check-circle"></i> Complaint Submitted Successfully!
                        </h5>
                        <button type="button" class="btn-close btn-close-white" data-bs-dismiss="modal"></button>
                    </div>
                    <div class="modal-body">
                        <div class="text-center mb-3">
                            <i class="bi bi-building" style="font-size: 3rem; color: #0d6efd;"></i>
                        </div>
                        <h6 class="text-center mb-3">Your complaint has been automatically routed to:</h6>
                        
                        <div class="card bg-light">
                            <div class="card-body">
                                <h5 class="card-title text-primary">${routingInfo.details.name}</h5>
                                <p class="card-text mb-2">
                                    <strong>Office Type:</strong> ${officeTypeNames[routingInfo.office] || routingInfo.office}
                                </p>
                                <p class="card-text mb-2">
                                    <strong>Area:</strong> ${routingInfo.details.area}
                                </p>
                                <p class="card-text mb-2">
                                    <strong>Address:</strong> ${routingInfo.details.address}
                                </p>
                                <p class="card-text mb-2">
                                    <strong>Phone:</strong> <a href="tel:${routingInfo.details.phone}">${routingInfo.details.phone}</a>
                                </p>
                                <p class="card-text mb-0">
                                    <strong>Email:</strong> <a href="mailto:${routingInfo.details.email}">${routingInfo.details.email}</a>
                                </p>
                            </div>
                        </div>
                        
                        <div class="alert alert-info mt-3 mb-0">
                            <i class="bi bi-info-circle"></i> 
                            <strong>Complaint ID:</strong> ${complaintId}
                            <br>
                            <small>The office will review and process your complaint shortly.</small>
                        </div>
                    </div>
                    <div class="modal-footer">
                        <button type="button" class="btn btn-primary" data-bs-dismiss="modal">
                            <i class="bi bi-eye"></i> Track My Complaint
                        </button>
                    </div>
                </div>
            </div>
        </div>
    `;
    
    // Remove existing modal if any
    const existingModal = document.getElementById('routingModal');
    if (existingModal) {
        existingModal.remove();
    }
    
    // Add modal to body
    document.body.insertAdjacentHTML('beforeend', modalHTML);
    
    // Show modal
    const modal = new bootstrap.Modal(document.getElementById('routingModal'));
    modal.show();
    
    // Redirect when modal is closed
    document.getElementById('routingModal').addEventListener('hidden.bs.modal', () => {
        window.location.href = 'track-complaint.html';
    });
}
