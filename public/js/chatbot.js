/**
 * Simple Chatbot for Civic Portal
 * Provides answers to common questions
 */

const chatbotResponses = {
    'how to submit': 'To submit a complaint: 1) Login to your account 2) Click "Submit Complaint" 3) Fill in the form with category, description, and location 4) Upload an image (optional) 5) Record voice message (optional) 6) Click Submit. You will receive a unique Complaint ID.',
    
    'how to track': 'To track your complaint: 1) Go to "Track Complaints" page 2) Use the search box to find your complaint by ID or title 3) Click "View Details" to see the complete timeline and current status.',
    
    'complaint categories': 'We handle 5 types of complaints: 1) Pothole - Road damage issues 2) Garbage - Waste management problems 3) Water Leakage - Water supply issues 4) Streetlight - Street lighting problems 5) Drainage - Drainage and sewage issues',
    
    'status meaning': 'Complaint Status Flow: SUBMITTED → New complaint received | ASSIGNED → Assigned to department worker | IN PROGRESS → Worker is fixing the issue | RESOLVED → Issue has been fixed | REJECTED → Complaint was invalid or duplicate',
    
    'how long': 'Resolution time varies by priority: Critical (Water/Drainage) - 24-48 hours | High (Pothole/Streetlight) - 3-5 days | Medium (Garbage) - 5-7 days. You will receive email notifications on status updates.',
    
    'priority': 'Priority is automatically assigned based on: Category (Water leakage = Critical) | Community upvotes (50+ votes = Critical) | Duplicate reports (Multiple reports increase priority)',
    
    'duplicate': 'If your complaint is marked as duplicate, it means a similar issue was already reported nearby (within 500m). Your complaint will be linked to the existing one and increase its priority.',
    
    'upvote': 'You can upvote any complaint to increase its priority. More upvotes = Higher priority = Faster resolution. This helps the community highlight urgent issues.',
    
    'account': 'To create an account: 1) Click "Register" 2) Enter your name, email, and password 3) Click "Create Account" 4) Login with your credentials',
    
    'forgot password': 'Currently, password reset is not available. Please contact admin at admin@civic.com for assistance.',
    
    'contact': 'For urgent issues or support: Email: admin@civic.com | Phone: 1800-CIVIC-HELP | Office Hours: Mon-Fri 9AM-6PM',
    
    'badge': 'Earn badges by submitting complaints: Bronze (5 complaints) | Silver (20 complaints) | Gold (50 complaints). Badges show your contribution to the community!',
    
    'admin': 'Admin accounts can: View all complaints | Assign to workers | Update status | View analytics | Manage users. Contact your city administrator for admin access.',
    
    'worker': 'Worker accounts can: View assigned complaints | Update progress | Upload resolution photos | Mark as resolved. Workers are city department employees.',
    
    'map': 'The map shows all active complaints in your area. Red markers = High priority | Yellow = Medium priority | Green = Resolved. Click any marker to see details.',
    
    'image': 'You can upload up to 5 images per complaint. Supported formats: JPG, PNG, GIF. Max size: 5MB per image. Clear photos help workers understand the issue better.',
    
    'voice': 'Voice recording allows you to describe the issue verbally. Click the microphone icon, allow browser access, record your message (max 2 minutes), and it will be attached to your complaint.',
    
    'feedback': 'After your complaint is resolved, you can rate the service (1-5 stars) and provide feedback. This helps improve our services!',
    
    'nearby': 'The system shows nearby complaints within 2km of your location. This helps you see if others have reported similar issues in your area.',
    
    'default': 'I can help you with: How to submit complaints | How to track complaints | Complaint categories | Status meanings | Priority system | Account creation | Contact information. Just ask me!'
};

class Chatbot {
    constructor() {
        this.isOpen = false;
        this.messages = [];
        this.init();
    }

    init() {
        this.createChatWidget();
        this.addWelcomeMessage();
    }

    createChatWidget() {
        const chatHTML = `
            <div id="chatbot-widget" class="chatbot-widget">
                <div id="chatbot-button" class="chatbot-button" onclick="chatbot.toggle()">
                    <i class="bi bi-chat-dots-fill"></i>
                    <span class="chatbot-badge">?</span>
                </div>
                <div id="chatbot-window" class="chatbot-window" style="display: none;">
                    <div class="chatbot-header">
                        <div>
                            <i class="bi bi-robot"></i>
                            <strong>Civic Assistant</strong>
                        </div>
                        <button onclick="chatbot.toggle()" class="chatbot-close">
                            <i class="bi bi-x"></i>
                        </button>
                    </div>
                    <div id="chatbot-messages" class="chatbot-messages"></div>
                    <div class="chatbot-quick-replies" id="quickReplies">
                        <button onclick="chatbot.sendMessage('how to submit')" class="quick-reply-btn">How to submit?</button>
                        <button onclick="chatbot.sendMessage('how to track')" class="quick-reply-btn">Track complaint</button>
                        <button onclick="chatbot.sendMessage('complaint categories')" class="quick-reply-btn">Categories</button>
                        <button onclick="chatbot.sendMessage('status meaning')" class="quick-reply-btn">Status info</button>
                    </div>
                    <div class="chatbot-input">
                        <input type="text" id="chatbot-input-field" placeholder="Ask me anything..." 
                               onkeypress="if(event.key==='Enter') chatbot.sendUserMessage()">
                        <button onclick="chatbot.sendUserMessage()" class="chatbot-send-btn">
                            <i class="bi bi-send-fill"></i>
                        </button>
                    </div>
                </div>
            </div>
        `;

        document.body.insertAdjacentHTML('beforeend', chatHTML);
    }

    toggle() {
        this.isOpen = !this.isOpen;
        const window = document.getElementById('chatbot-window');
        window.style.display = this.isOpen ? 'flex' : 'none';
        
        if (this.isOpen) {
            document.getElementById('chatbot-input-field').focus();
        }
    }

    addWelcomeMessage() {
        this.addMessage('bot', 'Hello! 👋 I\'m your Civic Assistant. I can help you with questions about submitting and tracking complaints. How can I help you today?');
    }

    addMessage(sender, text) {
        const messagesDiv = document.getElementById('chatbot-messages');
        const messageDiv = document.createElement('div');
        messageDiv.className = `chatbot-message ${sender}-message`;
        
        const time = new Date().toLocaleTimeString('en-US', { hour: '2-digit', minute: '2-digit' });
        
        messageDiv.innerHTML = `
            <div class="message-content">${text}</div>
            <div class="message-time">${time}</div>
        `;
        
        messagesDiv.appendChild(messageDiv);
        messagesDiv.scrollTop = messagesDiv.scrollHeight;
    }

    sendUserMessage() {
        const input = document.getElementById('chatbot-input-field');
        const message = input.value.trim();
        
        if (!message) return;
        
        this.addMessage('user', message);
        input.value = '';
        
        // Simulate typing delay
        setTimeout(() => {
            this.sendMessage(message);
        }, 500);
    }

    sendMessage(userMessage) {
        const lowerMessage = userMessage.toLowerCase();
        let response = chatbotResponses['default'];
        
        // Find matching response
        for (const [key, value] of Object.entries(chatbotResponses)) {
            if (lowerMessage.includes(key)) {
                response = value;
                break;
            }
        }
        
        this.addMessage('bot', response);
    }
}

// Initialize chatbot when page loads
let chatbot;
document.addEventListener('DOMContentLoaded', () => {
    chatbot = new Chatbot();
});
