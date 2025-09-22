// EcoBot AI Assistant
class EcoBot {
    constructor() {
        this.isOpen = false;
        this.messages = [];
        this.isTyping = false;
        
        this.knowledgeBase = {
            trees: {
                keywords: ['tree', 'plant', 'forest', 'wood', 'leaf', 'branch'],
                responses: [
                    "🌳 Trees are amazing! Did you know a single tree can produce oxygen for 2 people per day? Try planting native species like Neem, Banyan, or Peepal in India!",
                    "🌿 Here's a tree-planting tip: Dig a hole twice as wide as the root ball but only as deep. Water regularly for the first year!",
                    "🍃 Trees help reduce air pollution by absorbing CO2 and releasing oxygen. A mature tree can absorb 22kg of CO2 per year!",
                    "🌱 The best time to plant trees in India is during monsoon season (June-September) when there's plenty of natural water!"
                ]
            },
            water: {
                keywords: ['water', 'save', 'conservation', 'river', 'ocean', 'rain'],
                responses: [
                    "💧 Water conservation is crucial! Simple steps like fixing leaks, taking shorter showers, and collecting rainwater can save thousands of liters per year!",
                    "🚿 Here's a water-saving tip: Turn off the tap while brushing teeth or soaping dishes. This can save up to 25 liters per day!",
                    "🌧️ Rainwater harvesting is perfect for India! Collect rainwater in tanks or underground systems to recharge groundwater.",
                    "🏞️ India's rivers are precious! Avoid throwing waste in water bodies and support local river cleaning initiatives."
                ]
            },
            recycle: {
                keywords: ['recycle', 'waste', 'plastic', 'reuse', 'reduce', 'garbage'],
                responses: [
                    "♻️ The 3 R's: Reduce, Reuse, Recycle! Start by reducing plastic use, reusing containers, and properly sorting waste for recycling.",
                    "🗑️ In India, segregate waste into wet (organic) and dry (recyclable) categories. This helps waste management and composting!",
                    "🛍️ Carry cloth bags instead of plastic ones! A single cloth bag can replace hundreds of plastic bags over its lifetime.",
                    "📦 Get creative with waste! Plastic bottles can become planters, old clothes can be cleaning rags, and cardboard makes great craft material!"
                ]
            },
            energy: {
                keywords: ['energy', 'solar', 'electricity', 'power', 'fuel', 'battery'],
                responses: [
                    "⚡ Solar energy is perfect for India's sunny climate! Even small solar panels can power LED lights and charge phones.",
                    "💡 Switch to LED bulbs - they use 75% less energy and last 25 times longer than regular bulbs!",
                    "🔋 Unplug devices when not in use. Many electronics draw power even when turned off - this is called 'vampire power'!",
                    "🌞 India has amazing potential for renewable energy! Support solar and wind power initiatives in your community."
                ]
            },
            animals: {
                keywords: ['animal', 'wildlife', 'bird', 'tiger', 'elephant', 'biodiversity'],
                responses: [
                    "🐅 India is home to 70% of the world's tigers! Support wildlife conservation by visiting national parks and learning about local species.",
                    "🐘 Elephants are ecosystem engineers! They help forests grow by spreading seeds through their dung across vast distances.",
                    "🦜 Create bird-friendly spaces by planting native flowering plants and providing water sources. Birds help control pests naturally!",
                    "🐝 Bees are super important pollinators! Plant flowers like marigold, sunflower, and mustard to support local bee populations."
                ]
            },
            pollution: {
                keywords: ['pollution', 'air', 'smoke', 'smog', 'clean', 'dirty'],
                responses: [
                    "😷 Air pollution is a big challenge in Indian cities. Use public transport, carpool, or cycle to reduce vehicle emissions!",
                    "🚲 Cycling is great exercise AND helps reduce air pollution! Many Indian cities are building dedicated cycling lanes.",
                    "🏭 Support clean industries and renewable energy. Industrial pollution can be reduced through better technology and regulations.",
                    "🌬️ Indoor plants like Spider Plant, Peace Lily, and Areca Palm can help purify air inside your home!"
                ]
            },
            general: [
                "🌍 Every small action counts! Your Virtual Earth at 75% health shows you're making a real difference!",
                "🌟 You're doing amazing work! Keep uploading your eco-actions to inspire others and heal your Virtual Earth.",
                "💚 Sustainability is a journey, not a destination. Every step you take helps create a better future for India and the world!",
                "🎯 Remember: Think globally, act locally! Start with your home, school, and community.",
                "🤝 Share your knowledge with friends and family. Together, we can create a more sustainable India!"
            ]
        };
        
        this.init();
    }
    
    init() {
        this.setupEventListeners();
        this.showWelcomeMessage();
    }
    
    setupEventListeners() {
        const toggleBtn = document.getElementById('ecobot-toggle');
        const closeBtn = document.getElementById('chat-close');
        const sendBtn = document.getElementById('send-btn');
        const chatInput = document.getElementById('chat-input');
        const suggestionBtns = document.querySelectorAll('.suggestion-btn');
        
        if (toggleBtn) {
            toggleBtn.addEventListener('click', this.toggleChat.bind(this));
        }
        
        if (closeBtn) {
            closeBtn.addEventListener('click', this.closeChat.bind(this));
        }
        
        if (sendBtn) {
            sendBtn.addEventListener('click', this.sendMessage.bind(this));
        }
        
        if (chatInput) {
            chatInput.addEventListener('keypress', (e) => {
                if (e.key === 'Enter') {
                    this.sendMessage();
                }
            });
            
            chatInput.addEventListener('input', this.handleTyping.bind(this));
        }
        
        suggestionBtns.forEach(btn => {
            btn.addEventListener('click', () => {
                const suggestion = btn.textContent.replace(/^[🌳♻️💧]+\s*/, '');
                this.handleSuggestionClick(suggestion);
            });
        });
    }
    
    toggleChat() {
        this.isOpen = !this.isOpen;
        const chatContainer = document.getElementById('ecobot-chat');
        const toggleBtn = document.getElementById('ecobot-toggle');
        
        if (chatContainer && toggleBtn) {
            if (this.isOpen) {
                chatContainer.classList.remove('hidden');
                toggleBtn.classList.add('chat-open');
                this.addPulsePingEffect();
            } else {
                chatContainer.classList.add('hidden');
                toggleBtn.classList.remove('chat-open');
            }
        }
    }
    
    closeChat() {
        this.isOpen = false;
        const chatContainer = document.getElementById('ecobot-chat');
        const toggleBtn = document.getElementById('ecobot-toggle');
        
        if (chatContainer && toggleBtn) {
            chatContainer.classList.add('hidden');
            toggleBtn.classList.remove('chat-open');
        }
    }
    
    showWelcomeMessage() {
        setTimeout(() => {
            const userName = window.ecoLearnApp?.currentUser?.name || 'there';
            const earthHealth = window.ecoLearnApp?.currentUser?.earthHealthScore || 75;
            
            const welcomeMsg = `Hello ${userName}! 🌟 I see your Virtual Earth is thriving at ${earthHealth}% health - that's amazing progress! What eco-action would you like to learn about today?`;
            
            this.addMessage(welcomeMsg, 'bot');
        }, 1000);
    }
    
    sendMessage() {
        const chatInput = document.getElementById('chat-input');
        if (!chatInput) return;
        
        const message = chatInput.value.trim();
        if (!message) return;
        
        // Add user message
        this.addMessage(message, 'user');
        chatInput.value = '';
        
        // Show typing indicator
        this.showTypingIndicator();
        
        // Generate response after delay
        setTimeout(() => {
            this.hideTypingIndicator();
            const response = this.generateResponse(message);
            this.addMessage(response, 'bot');
        }, 1500 + Math.random() * 1000); // Random delay 1.5-2.5s
    }
    
    handleSuggestionClick(suggestion) {
        const chatInput = document.getElementById('chat-input');
        if (chatInput) {
            chatInput.value = suggestion;
            this.sendMessage();
        }
    }
    
    addMessage(content, sender) {
        const messagesContainer = document.getElementById('chat-messages');
        if (!messagesContainer) return;
        
        const messageDiv = document.createElement('div');
        messageDiv.className = `message ${sender}-message`;
        
        if (sender === 'bot') {
            messageDiv.innerHTML = `
                <div class="message-avatar">🤖</div>
                <div class="message-content">
                    <p>${content}</p>
                </div>
            `;
        } else {
            messageDiv.innerHTML = `
                <div class="message-content">
                    <p>${content}</p>
                </div>
                <div class="message-avatar">👤</div>
            `;
        }
        
        messagesContainer.appendChild(messageDiv);
        messagesContainer.scrollTop = messagesContainer.scrollHeight;
        
        // Store message
        this.messages.push({ content, sender, timestamp: Date.now() });
        
        // Animate message in
        messageDiv.style.opacity = '0';
        messageDiv.style.transform = 'translateY(20px)';
        setTimeout(() => {
            messageDiv.style.transition = 'all 0.3s ease-out';
            messageDiv.style.opacity = '1';
            messageDiv.style.transform = 'translateY(0)';
        }, 100);
    }
    
    showTypingIndicator() {
        const messagesContainer = document.getElementById('chat-messages');
        if (!messagesContainer) return;
        
        const typingDiv = document.createElement('div');
        typingDiv.id = 'typing-indicator';
        typingDiv.className = 'message bot-message';
        typingDiv.innerHTML = `
            <div class="message-avatar">🤖</div>
            <div class="message-content">
                <div class="typing-dots">
                    <span></span>
                    <span></span>
                    <span></span>
                </div>
            </div>
        `;
        
        messagesContainer.appendChild(typingDiv);
        messagesContainer.scrollTop = messagesContainer.scrollHeight;
        
        this.isTyping = true;
    }
    
    hideTypingIndicator() {
        const typingIndicator = document.getElementById('typing-indicator');
        if (typingIndicator) {
            typingIndicator.remove();
        }
        this.isTyping = false;
    }
    
    generateResponse(userMessage) {
        const message = userMessage.toLowerCase();
        
        // Check each knowledge category
        for (const [category, data] of Object.entries(this.knowledgeBase)) {
            if (category === 'general') continue;
            
            const keywords = data.keywords;
            const responses = data.responses;
            
            if (keywords.some(keyword => message.includes(keyword))) {
                return responses[Math.floor(Math.random() * responses.length)];
            }
        }
        
        // Special responses for specific patterns
        if (message.includes('hello') || message.includes('hi') || message.includes('hey')) {
            return "Hello! 👋 I'm here to help you learn about sustainability and eco-friendly practices. What would you like to know about?";
        }
        
        if (message.includes('help') || message.includes('guide')) {
            return "I'm here to help! 🌟 I can guide you on topics like tree planting, water conservation, recycling, renewable energy, wildlife protection, and pollution reduction. What interests you most?";
        }
        
        if (message.includes('thank')) {
            return "You're very welcome! 😊 Keep up the great work protecting our environment. Every action you take makes a difference!";
        }
        
        if (message.includes('virtual earth') || message.includes('progress')) {
            const earthHealth = window.ecoLearnApp?.currentUser?.earthHealthScore || 75;
            return `Your Virtual Earth is looking fantastic at ${earthHealth}% health! 🌍 You're doing an excellent job. Keep uploading eco-actions to reach 100% - imagine how beautiful it will be! 🌟`;
        }
        
        if (message.includes('india') || message.includes('indian')) {
            return "India has such rich biodiversity and natural beauty! 🇮🇳 From the Himalayas to the Western Ghats, from mangroves in Sundarbans to deserts in Rajasthan - every ecosystem needs our protection. What aspect of Indian environment interests you?";
        }
        
        // Fallback to general responses
        const generalResponses = this.knowledgeBase.general;
        return generalResponses[Math.floor(Math.random() * generalResponses.length)];
    }
    
    handleTyping() {
        // Show quick suggestions based on what user is typing
        const chatInput = document.getElementById('chat-input');
        if (!chatInput) return;
        
        const value = chatInput.value.toLowerCase();
        
        if (value.length > 2) {
            this.showQuickSuggestions(value);
        } else {
            this.hideQuickSuggestions();
        }
    }
    
    showQuickSuggestions(input) {
        // Remove existing suggestions
        this.hideQuickSuggestions();
        
        const suggestions = [];
        
        if (input.includes('tree') || input.includes('plant')) {
            suggestions.push('How to plant trees?', 'Best trees for India', 'Tree care tips');
        }
        if (input.includes('water')) {
            suggestions.push('Water conservation tips', 'Rainwater harvesting', 'Save water at home');
        }
        if (input.includes('recycle') || input.includes('waste')) {
            suggestions.push('How to recycle properly?', 'Reduce plastic waste', 'Composting guide');
        }
        
        if (suggestions.length > 0) {
            this.displayQuickSuggestions(suggestions);
        }
    }
    
    displayQuickSuggestions(suggestions) {
        const chatContainer = document.getElementById('ecobot-chat');
        if (!chatContainer) return;
        
        const suggestionsDiv = document.createElement('div');
        suggestionsDiv.id = 'quick-suggestions';
        suggestionsDiv.className = 'quick-suggestions';
        
        suggestions.forEach(suggestion => {
            const btn = document.createElement('button');
            btn.className = 'quick-suggestion-btn';
            btn.textContent = suggestion;
            btn.addEventListener('click', () => {
                document.getElementById('chat-input').value = suggestion;
                this.sendMessage();
                this.hideQuickSuggestions();
            });
            suggestionsDiv.appendChild(btn);
        });
        
        chatContainer.appendChild(suggestionsDiv);
    }
    
    hideQuickSuggestions() {
        const quickSuggestions = document.getElementById('quick-suggestions');
        if (quickSuggestions) {
            quickSuggestions.remove();
        }
    }
    
    addPulsePingEffect() {
        const toggleBtn = document.getElementById('ecobot-toggle');
        if (toggleBtn) {
            toggleBtn.classList.add('pulse-ping');
            setTimeout(() => {
                toggleBtn.classList.remove('pulse-ping');
            }, 2000);
        }
    }
    
    // Proactive suggestions based on user activity
    suggestBasedOnActivity(activity) {
        if (!this.isOpen) {
            this.addPulsePingEffect();
        }
        
        const suggestions = {
            'tree_plant': "🌳 Great tree planting! Want to learn about the best native trees for your region?",
            'cleanup': "🧹 Awesome cleanup work! Curious about proper waste segregation techniques?",
            'water_save': "💧 Nice water conservation! Interested in rainwater harvesting tips?",
            'recycle': "♻️ Excellent recycling! Want to know about creative ways to reuse materials?"
        };
        
        const suggestion = suggestions[activity];
        if (suggestion) {
            setTimeout(() => {
                this.addMessage(suggestion, 'bot');
                if (!this.isOpen) {
                    this.addPulsePingEffect();
                }
            }, 2000);
        }
    }
}

// Initialize EcoBot when DOM is loaded
document.addEventListener('DOMContentLoaded', () => {
    // Wait a bit for other components to load
    setTimeout(() => {
        window.ecoBot = new EcoBot();
    }, 2000);
});

// Add EcoBot specific styles
const ecoBotStyles = `
.ecobot {
    position: fixed;
    bottom: 2rem;
    right: 2rem;
    z-index: 1000;
}

.ecobot-toggle {
    width: 60px;
    height: 60px;
    background: linear-gradient(135deg, #10b981, #06b6d4);
    border-radius: 50%;
    display: flex;
    align-items: center;
    justify-content: center;
    cursor: pointer;
    box-shadow: 0 4px 12px rgba(16, 185, 129, 0.3);
    transition: all 0.3s ease;
    position: relative;
}

.ecobot-toggle:hover {
    transform: translateY(-2px);
    box-shadow: 0 8px 20px rgba(16, 185, 129, 0.4);
}

.ecobot-toggle.chat-open {
    transform: rotate(45deg);
}

.ecobot-toggle.pulse-ping::before {
    content: '';
    position: absolute;
    inset: -4px;
    border-radius: 50%;
    background: linear-gradient(135deg, #10b981, #06b6d4);
    opacity: 0.7;
    animation: ping 2s cubic-bezier(0, 0, 0.2, 1) infinite;
}

.bot-icon {
    font-size: 1.5rem;
    color: white;
}

.bot-pulse {
    position: absolute;
    inset: -8px;
    border-radius: 50%;
    background: linear-gradient(135deg, #10b981, #06b6d4);
    opacity: 0;
    animation: pulse 2s ease-in-out infinite;
}

.ecobot-chat {
    position: absolute;
    bottom: 80px;
    right: 0;
    width: 350px;
    height: 500px;
    background: white;
    border-radius: 16px;
    box-shadow: 0 8px 32px rgba(0, 0, 0, 0.15);
    display: flex;
    flex-direction: column;
    overflow: hidden;
    border: 1px solid #e5e7eb;
}

.chat-header {
    background: linear-gradient(135deg, #10b981, #06b6d4);
    color: white;
    padding: 1rem;
    display: flex;
    align-items: center;
    gap: 0.75rem;
}

.bot-avatar {
    width: 40px;
    height: 40px;
    background: rgba(255, 255, 255, 0.2);
    border-radius: 50%;
    display: flex;
    align-items: center;
    justify-content: center;
    font-size: 1.2rem;
}

.bot-info h4 {
    margin: 0 0 0.25rem 0;
    font-size: 1.1rem;
}

.bot-info p {
    margin: 0;
    font-size: 0.875rem;
    opacity: 0.9;
}

.chat-close {
    margin-left: auto;
    background: none;
    border: none;
    color: white;
    font-size: 1.5rem;
    cursor: pointer;
    width: 30px;
    height: 30px;
    border-radius: 50%;
    display: flex;
    align-items: center;
    justify-content: center;
    transition: background 0.3s;
}

.chat-close:hover {
    background: rgba(255, 255, 255, 0.2);
}

.chat-messages {
    flex: 1;
    padding: 1rem;
    overflow-y: auto;
    display: flex;
    flex-direction: column;
    gap: 1rem;
}

.message {
    display: flex;
    gap: 0.75rem;
    align-items: flex-start;
}

.user-message {
    flex-direction: row-reverse;
}

.message-avatar {
    width: 32px;
    height: 32px;
    border-radius: 50%;
    display: flex;
    align-items: center;
    justify-content: center;
    font-size: 1rem;
    flex-shrink: 0;
}

.bot-message .message-avatar {
    background: linear-gradient(135deg, #10b981, #06b6d4);
    color: white;
}

.user-message .message-avatar {
    background: #f3f4f6;
}

.message-content {
    background: #f3f4f6;
    padding: 0.75rem 1rem;
    border-radius: 12px;
    max-width: 250px;
}

.bot-message .message-content {
    background: #f0f9ff;
    border: 1px solid #e0f2fe;
}

.user-message .message-content {
    background: linear-gradient(135deg, #10b981, #06b6d4);
    color: white;
}

.message-content p {
    margin: 0;
    font-size: 0.9rem;
    line-height: 1.4;
}

.typing-dots {
    display: flex;
    gap: 4px;
    align-items: center;
    padding: 0.5rem 0;
}

.typing-dots span {
    width: 6px;
    height: 6px;
    background: #06b6d4;
    border-radius: 50%;
    animation: typingDot 1.4s ease-in-out infinite both;
}

.typing-dots span:nth-child(1) { animation-delay: -0.32s; }
.typing-dots span:nth-child(2) { animation-delay: -0.16s; }

.chat-suggestions {
    padding: 0.75rem 1rem;
    background: #f8fafc;
    border-top: 1px solid #e5e7eb;
    display: flex;
    flex-wrap: wrap;
    gap: 0.5rem;
}

.suggestion-btn {
    background: white;
    border: 1px solid #d1d5db;
    border-radius: 16px;
    padding: 0.5rem 0.75rem;
    font-size: 0.8rem;
    cursor: pointer;
    transition: all 0.3s;
}

.suggestion-btn:hover {
    background: #10b981;
    color: white;
    border-color: #10b981;
}

.chat-input {
    display: flex;
    padding: 1rem;
    background: white;
    border-top: 1px solid #e5e7eb;
    gap: 0.75rem;
}

.chat-input input {
    flex: 1;
    padding: 0.75rem 1rem;
    border: 1px solid #d1d5db;
    border-radius: 20px;
    font-size: 0.9rem;
    outline: none;
    transition: border-color 0.3s;
}

.chat-input input:focus {
    border-color: #10b981;
    box-shadow: 0 0 0 3px rgba(16, 185, 129, 0.1);
}

.send-btn {
    width: 40px;
    height: 40px;
    background: linear-gradient(135deg, #10b981, #06b6d4);
    border: none;
    border-radius: 50%;
    color: white;
    cursor: pointer;
    transition: all 0.3s;
    display: flex;
    align-items: center;
    justify-content: center;
}

.send-btn:hover {
    transform: scale(1.05);
    box-shadow: 0 4px 12px rgba(16, 185, 129, 0.3);
}

.quick-suggestions {
    position: absolute;
    bottom: 60px;
    left: 1rem;
    right: 1rem;
    background: white;
    border-radius: 8px;
    box-shadow: 0 4px 12px rgba(0, 0, 0, 0.15);
    padding: 0.5rem;
    display: flex;
    flex-direction: column;
    gap: 0.5rem;
    z-index: 10;
}

.quick-suggestion-btn {
    background: none;
    border: none;
    padding: 0.5rem 0.75rem;
    text-align: left;
    border-radius: 6px;
    cursor: pointer;
    font-size: 0.85rem;
    transition: background 0.3s;
}

.quick-suggestion-btn:hover {
    background: #f3f4f6;
}

@keyframes ping {
    75%, 100% {
        transform: scale(2);
        opacity: 0;
    }
}

@keyframes typingDot {
    0%, 80%, 100% {
        transform: scale(0);
        opacity: 0.5;
    }
    40% {
        transform: scale(1);
        opacity: 1;
    }
}

@media (max-width: 768px) {
    .ecobot {
        bottom: 1rem;
        right: 1rem;
    }
    
    .ecobot-chat {
        width: 300px;
        height: 400px;
    }
    
    .message-content {
        max-width: 200px;
    }
}
`;

const ecoBotStyleSheet = document.createElement('style');
ecoBotStyleSheet.textContent = ecoBotStyles;
document.head.appendChild(ecoBotStyleSheet);