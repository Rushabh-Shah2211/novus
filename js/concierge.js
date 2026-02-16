// Concierge AI Assistant
class NovusConcierge {
    constructor() {
        this.responses = {
            allocation: "Allocation status: Series 007 (50/50 sold), Series 008 (72/100 available), Series 009 (pre-order)",
            boutique: "Nearest boutique: Geneva (Rue du Rhône 42). Open Mon-Sat 10am-7pm",
            commission: "Commission inquiries typically respond within 24 hours. A specialist will contact you.",
            care: "Care guide: Avoid magnetic fields, clean with soft cloth, service every 3-5 years",
            vault: "Vault access requires biometric verification. Please visit the Vault page.",
            default: "How may I assist your collection today?"
        };
        
        this.init();
    }
    
    init() {
        // Listen for concierge queries
        document.addEventListener('concierge-query', (e) => {
            this.handleQuery(e.detail.query);
        });
    }
    
    handleQuery(query) {
        const response = this.responses[query] || this.responses.default;
        
        // Create notification
        const notification = document.createElement('div');
        notification.style.cssText = `
            position: fixed;
            bottom: 100px;
            right: 30px;
            background: rgba(10,10,15,0.95);
            border: 1px solid var(--neon-lime);
            border-radius: 10px;
            padding: 20px;
            max-width: 300px;
            z-index: 1001;
            animation: slideIn 0.5s ease;
        `;
        notification.innerHTML = `
            <h4 style="color: var(--neon-lime); margin-bottom: 10px;">CONCIERGE</h4>
            <p style="color: #fff;">${response}</p>
        `;
        
        document.body.appendChild(notification);
        
        setTimeout(() => {
            notification.style.animation = 'slideOut 0.5s ease';
            setTimeout(() => notification.remove(), 500);
        }, 5000);
    }
}

// Initialize concierge
window.NovusConcierge = new NovusConcierge();