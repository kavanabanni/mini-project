// Login form handler
document.getElementById('loginForm').addEventListener('submit', async (e) => {
    e.preventDefault();
    
    const email = document.getElementById('email').value;
    const password = document.getElementById('password').value;
    const messageDiv = document.getElementById('message');
    const submitBtn = e.target.querySelector('button[type=\"submit\"]');
    
    submitBtn.disabled = true;
    submitBtn.innerHTML = '<span class=\"spinner-border spinner-border-sm me-2\"></span>Logging in...';
    
    try {
        const response = await fetch(API_ENDPOINTS.LOGIN, {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({ email, password })
        });
        
        const data = await response.json();
        
        if (data.success) {
            setAuthToken(data.token);
            setUser(data.user);
            
            messageDiv.style.display = 'block';
            messageDiv.className = 'alert alert-success';
            messageDiv.textContent = 'Login successful! Redirecting...';
            
            setTimeout(() => {
                if (data.user.role === 'admin') {
                    window.location.href = 'admin.html';
                } else if (data.user.role === 'worker') {
                    window.location.href = 'worker.html';
                } else {
                    window.location.href = 'submit-complaint.html';
                }
            }, 1500);
        } else {
            throw new Error(data.message || 'Login failed');
        }
    } catch (error) {
        messageDiv.style.display = 'block';
        messageDiv.className = 'alert alert-danger';
        messageDiv.textContent = error.message || 'Login failed. Please check your credentials.';
        submitBtn.disabled = false;
        submitBtn.innerHTML = '<i class=\"bi bi-box-arrow-in-right\"></i> Login';
    }
});
