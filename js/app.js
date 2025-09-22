// EcoLearn India - Main Application Logic
class EcoLearnApp {
    constructor() {
        this.currentUser = null;
        this.currentView = 'auth';
        this.isLoading = true;
        
        this.init();
    }
    
    init() {
        this.setupEventListeners();
        this.showLoadingScreen();
        
        // Simulate loading time
        setTimeout(() => {
            this.hideLoadingScreen();
            this.showAuthScreen();
        }, 3000);
    }
    
    setupEventListeners() {
        // Auth form
        const authForm = document.getElementById('auth-form');
        if (authForm) {
            authForm.addEventListener('submit', this.handleAuth.bind(this));
        }
        
        // Auth tabs
        const authTabs = document.querySelectorAll('.auth-tab');
        authTabs.forEach(tab => {
            tab.addEventListener('click', this.handleAuthTab.bind(this));
        });
        
        // Navigation
        const navItems = document.querySelectorAll('.nav-item');
        navItems.forEach(item => {
            item.addEventListener('click', this.handleNavigation.bind(this));
        });
        
        // Logout
        const logoutBtn = document.getElementById('logout-btn');
        if (logoutBtn) {
            logoutBtn.addEventListener('click', this.handleLogout.bind(this));
        }
        
        // Quick Actions
        const actionBtns = document.querySelectorAll('.action-btn');
        actionBtns.forEach(btn => {
            btn.addEventListener('click', this.handleQuickAction.bind(this));
        });
        
        // Upload functionality
        const photoUpload = document.getElementById('photo-upload');
        const submitUpload = document.getElementById('submit-upload');
        const cancelUpload = document.getElementById('cancel-upload');
        
        if (photoUpload) {
            photoUpload.addEventListener('change', this.handlePhotoUpload.bind(this));
        }
        if (submitUpload) {
            submitUpload.addEventListener('click', this.handleSubmitAction.bind(this));
        }
        if (cancelUpload) {
            cancelUpload.addEventListener('click', this.handleCancelUpload.bind(this));
        }
        
        // Learning tabs
        const learningTabs = document.querySelectorAll('.learning-tab');
        learningTabs.forEach(tab => {
            tab.addEventListener('click', this.handleLearningTab.bind(this));
        });
        
        // Quiz options
        const quizOptions = document.querySelectorAll('.quiz-option');
        quizOptions.forEach(option => {
            option.addEventListener('click', this.handleQuizOption.bind(this));
        });
        
        // Story cards
        const storyCards = document.querySelectorAll('.story-card .btn-primary');
        storyCards.forEach(btn => {
            btn.addEventListener('click', this.handleStoryStart.bind(this));
        });
    }
    
    showLoadingScreen() {
        const loadingScreen = document.getElementById('loading-screen');
        if (loadingScreen) {
            loadingScreen.classList.remove('hidden');
        }
    }
    
    hideLoadingScreen() {
        const loadingScreen = document.getElementById('loading-screen');
        if (loadingScreen) {
            loadingScreen.classList.add('hidden');
        }
    }
    
    showAuthScreen() {
        const authScreen = document.getElementById('auth-screen');
        const mainApp = document.getElementById('main-app');
        
        if (authScreen && mainApp) {
            authScreen.classList.remove('hidden');
            mainApp.classList.add('hidden');
        }
    }
    
    showMainApp() {
        const authScreen = document.getElementById('auth-screen');
        const mainApp = document.getElementById('main-app');
        
        if (authScreen && mainApp) {
            authScreen.classList.add('hidden');
            mainApp.classList.remove('hidden');
        }
    }
    
    handleAuthTab(event) {
        const clickedTab = event.target;
        const tabName = clickedTab.dataset.tab;
        
        // Update tab appearance
        document.querySelectorAll('.auth-tab').forEach(tab => {
            tab.classList.remove('active');
        });
        clickedTab.classList.add('active');
        
        // Show/hide name field for registration
        const nameField = document.getElementById('name').parentElement;
        if (tabName === 'register') {
            nameField.style.display = 'flex';
        } else {
            nameField.style.display = 'none';
        }
    }
    
    handleAuth(event) {
        event.preventDefault();
        
        const formData = new FormData(event.target);
        const userData = Object.fromEntries(formData);
        
        // Mock authentication - in real app would connect to backend
        this.currentUser = {
            id: '1',
            name: userData.name || 'Arjun Sharma',
            email: userData.email,
            userType: userData.userType,
            earthHealthScore: 75,
            coins: 850,
            avatar: {
                gender: 'male',
                outfit: 'traditional',
                accessories: ['lotus_pin']
            },
            completedActions: ['tree_plant_1', 'cleanup_1', 'water_save_1', 'solar_panel_1', 'recycle_1', 'biodiversity_1'],
            teamId: 'green_warriors',
            schoolId: 'delhi_public_school'
        };
        
        this.updateUserDisplay();
        this.showMainApp();
        this.showView('dashboard');
        
        // Show success message
        this.showToast('Welcome to EcoLearn India! 🌍', 'success');
    }
    
    handleLogout() {
        this.currentUser = null;
        this.currentView = 'auth';
        this.showAuthScreen();
        this.showToast('Logged out successfully', 'info');
    }
    
    handleNavigation(event) {
        const navItem = event.currentTarget;
        const view = navItem.dataset.view;
        
        if (view) {
            this.showView(view);
            
            // Update active nav item
            document.querySelectorAll('.nav-item').forEach(item => {
                item.classList.remove('active');
            });
            navItem.classList.add('active');
        }
    }
    
    showView(viewName) {
        this.currentView = viewName;
        
        // Hide all views
        document.querySelectorAll('.view-container').forEach(view => {
            view.classList.remove('active');
        });
        
        // Show selected view
        const targetView = document.getElementById(`${viewName}-view`);
        if (targetView) {
            targetView.classList.add('active');
        }
    }
    
    updateUserDisplay() {
        if (!this.currentUser) return;
        
        const userName = document.getElementById('user-name');
        const userCoins = document.getElementById('user-coins');
        
        if (userName) {
            userName.textContent = this.currentUser.name;
        }
        if (userCoins) {
            userCoins.textContent = `${this.currentUser.coins} Coins`;
        }
    }
    
    handleQuickAction(event) {
        const actionBtn = event.currentTarget;
        const action = actionBtn.dataset.action;
        
        // Remove active state from all buttons
        document.querySelectorAll('.action-btn').forEach(btn => {
            btn.classList.remove('active');
        });
        
        // Add active state to clicked button
        actionBtn.classList.add('active');
        
        // Show upload section
        const uploadSection = document.getElementById('upload-section');
        if (uploadSection) {
            uploadSection.classList.remove('hidden');
        }
        
        // Store selected action
        this.selectedAction = action;
    }
    
    handlePhotoUpload(event) {
        const file = event.target.files[0];
        if (file) {
            const label = event.target.nextElementSibling;
            if (label) {
                label.innerHTML = `<span class="upload-icon">✅</span><span>${file.name}</span>`;
            }
        }
    }
    
    handleSubmitAction() {
        if (!this.selectedAction) return;
        
        // Simulate action submission
        const rewards = {
            tree: { coins: 10, health: 5 },
            cleanup: { coins: 8, health: 4 },
            water: { coins: 6, health: 3 },
            recycle: { coins: 7, health: 4 }
        };
        
        const reward = rewards[this.selectedAction];
        
        if (this.currentUser && reward) {
            this.currentUser.coins += reward.coins;
            this.currentUser.earthHealthScore = Math.min(100, this.currentUser.earthHealthScore + reward.health);
            
            this.updateUserDisplay();
            this.updateEarthDisplay();
            this.showSuccessAnimation(reward.health);
            
            this.showToast(`Great job! +${reward.coins} coins, +${reward.health} health`, 'success');
        }
        
        this.handleCancelUpload();
    }
    
    handleCancelUpload() {
        const uploadSection = document.getElementById('upload-section');
        if (uploadSection) {
            uploadSection.classList.add('hidden');
        }
        
        // Reset upload form
        const photoUpload = document.getElementById('photo-upload');
        if (photoUpload) {
            photoUpload.value = '';
            const label = photoUpload.nextElementSibling;
            if (label) {
                label.innerHTML = '<span class="upload-icon">📷</span><span>Choose Photo</span>';
            }
        }
        
        // Remove active state from action buttons
        document.querySelectorAll('.action-btn').forEach(btn => {
            btn.classList.remove('active');
        });
        
        this.selectedAction = null;
    }
    
    updateEarthDisplay() {
        if (!this.currentUser) return;
        
        const healthScore = this.currentUser.earthHealthScore;
        
        // Update health badge
        const healthBadge = document.getElementById('health-badge');
        if (healthBadge) {
            const scoreSpan = healthBadge.querySelector('.health-score');
            if (scoreSpan) {
                scoreSpan.textContent = `${healthScore}/100`;
            }
        }
        
        // Update earth message
        const earthMessage = document.getElementById('earth-message');
        if (earthMessage) {
            if (healthScore >= 90) {
                earthMessage.textContent = "🌟 Paradise Achieved! Your Earth is a thriving ecosystem!";
            } else if (healthScore >= 75) {
                earthMessage.textContent = "🌿 Excellent Progress! Your Earth is flourishing beautifully!";
            } else if (healthScore >= 50) {
                earthMessage.textContent = "🌱 Great Work! Your Earth is healing and growing stronger!";
            } else if (healthScore >= 25) {
                earthMessage.textContent = "🌾 Keep Going! Your Earth is starting to recover!";
            } else {
                earthMessage.textContent = "🌍 Every Action Counts! Your Earth needs your help to heal!";
            }
        }
        
        // Update progress indicators
        const progressFills = document.querySelectorAll('.progress-fill');
        progressFills.forEach(fill => {
            fill.style.width = `${healthScore}%`;
        });
        
        const progressPercentages = document.querySelectorAll('.progress-percentage');
        progressPercentages.forEach(percentage => {
            percentage.textContent = `${healthScore}%`;
        });
    }
    
    showSuccessAnimation(healthGain) {
        const successAnimation = document.getElementById('success-animation');
        if (successAnimation) {
            const successText = successAnimation.querySelector('.success-text');
            if (successText) {
                successText.textContent = `Earth Healing! +${healthGain} Health`;
            }
            
            successAnimation.classList.remove('hidden');
            successAnimation.classList.add('show');
            
            setTimeout(() => {
                successAnimation.classList.add('hidden');
                successAnimation.classList.remove('show');
            }, 3000);
        }
    }
    
    handleLearningTab(event) {
        const clickedTab = event.target;
        const tabName = clickedTab.dataset.tab;
        
        // Update tab appearance
        document.querySelectorAll('.learning-tab').forEach(tab => {
            tab.classList.remove('active');
        });
        clickedTab.classList.add('active');
        
        // Show corresponding content
        document.querySelectorAll('.tab-content').forEach(content => {
            content.classList.remove('active');
        });
        
        const targetContent = document.getElementById(`${tabName}-tab`);
        if (targetContent) {
            targetContent.classList.add('active');
        }
    }
    
    handleQuizOption(event) {
        const option = event.currentTarget;
        
        // Remove selected state from all options
        document.querySelectorAll('.quiz-option').forEach(opt => {
            opt.classList.remove('selected');
        });
        
        // Add selected state to clicked option
        option.classList.add('selected');
    }
    
    handleStoryStart(event) {
        const storyCard = event.currentTarget.closest('.story-card');
        const storyTitle = storyCard.querySelector('h3').textContent;
        
        this.showToast(`Starting: ${storyTitle}`, 'info');
        
        // In a real app, this would navigate to the story page
        console.log('Starting story:', storyTitle);
    }
    
    showToast(message, type = 'info') {
        // Create toast element
        const toast = document.createElement('div');
        toast.className = `toast toast-${type}`;
        toast.innerHTML = `
            <div class="toast-content">
                <span class="toast-icon">${type === 'success' ? '✅' : type === 'error' ? '❌' : 'ℹ️'}</span>
                <span class="toast-message">${message}</span>
            </div>
        `;
        
        // Add toast styles if not already present
        if (!document.querySelector('#toast-styles')) {
            const style = document.createElement('style');
            style.id = 'toast-styles';
            style.textContent = `
                .toast {
                    position: fixed;
                    top: 20px;
                    right: 20px;
                    background: white;
                    padding: 1rem 1.5rem;
                    border-radius: 12px;
                    box-shadow: 0 8px 32px rgba(0, 0, 0, 0.15);
                    z-index: 1000;
                    animation: slideInRight 0.3s ease-out;
                    border-left: 4px solid;
                }
                .toast-success { border-left-color: #10b981; }
                .toast-error { border-left-color: #ef4444; }
                .toast-info { border-left-color: #06b6d4; }
                .toast-content {
                    display: flex;
                    align-items: center;
                    gap: 0.75rem;
                }
                .toast-icon { font-size: 1.2rem; }
                .toast-message { font-weight: 500; color: #374151; }
            `;
            document.head.appendChild(style);
        }
        
        // Add to document
        document.body.appendChild(toast);
        
        // Remove after 3 seconds
        setTimeout(() => {
            toast.style.animation = 'slideOutRight 0.3s ease-in forwards';
            setTimeout(() => {
                if (toast.parentNode) {
                    toast.parentNode.removeChild(toast);
                }
            }, 300);
        }, 3000);
    }
}

// Initialize app when DOM is loaded
document.addEventListener('DOMContentLoaded', () => {
    window.ecoLearnApp = new EcoLearnApp();
});

// Add slide out animation
const additionalStyles = `
@keyframes slideOutRight {
    from {
        opacity: 1;
        transform: translateX(0);
    }
    to {
        opacity: 0;
        transform: translateX(100%);
    }
}
`;

const styleSheet = document.createElement('style');
styleSheet.textContent = additionalStyles;
document.head.appendChild(styleSheet);