// Advanced Animation Controller for EcoLearn India
class AnimationController {
    constructor() {
        this.observers = [];
        this.particleAnimations = [];
        this.backgroundAnimations = [];
        
        this.init();
    }
    
    init() {
        this.setupIntersectionObserver();
        this.setupScrollAnimations();
        this.setupHoverEffects();
        this.setupClickEffects();
        this.startGlobalAnimations();
    }
    
    setupIntersectionObserver() {
        // Create intersection observer for scroll animations
        const observerOptions = {
            threshold: 0.1,
            rootMargin: '0px 0px -50px 0px'
        };
        
        const observer = new IntersectionObserver((entries) => {
            entries.forEach(entry => {
                if (entry.isIntersecting) {
                    this.animateElementIn(entry.target);
                }
            });
        }, observerOptions);
        
        // Observe all cards and major elements
        const elementsToObserve = document.querySelectorAll('.card, .story-card, .competition-card, .community-card, .stat-card');
        elementsToObserve.forEach(el => {
            observer.observe(el);
        });
        
        this.observers.push(observer);
    }
    
    animateElementIn(element) {
        element.style.opacity = '0';
        element.style.transform = 'translateY(30px)';
        element.style.transition = 'all 0.6s cubic-bezier(0.4, 0, 0.2, 1)';
        
        // Stagger animation for multiple elements
        const delay = Array.from(element.parentNode.children).indexOf(element) * 100;
        
        setTimeout(() => {
            element.style.opacity = '1';
            element.style.transform = 'translateY(0)';
        }, delay);
    }
    
    setupScrollAnimations() {
        // Parallax effect for background elements
        window.addEventListener('scroll', this.handleScroll.bind(this));
        
        // Smooth scroll for navigation
        document.querySelectorAll('a[href^="#"]').forEach(anchor => {
            anchor.addEventListener('click', (e) => {
                e.preventDefault();
                const target = document.querySelector(anchor.getAttribute('href'));
                if (target) {
                    target.scrollIntoView({
                        behavior: 'smooth',
                        block: 'start'
                    });
                }
            });
        });
    }
    
    handleScroll() {
        const scrollY = window.scrollY;
        const windowHeight = window.innerHeight;
        
        // Parallax effect for Virtual Earth
        const virtualEarth = document.getElementById('virtual-earth');
        if (virtualEarth) {
            const rect = virtualEarth.getBoundingClientRect();
            if (rect.top < windowHeight && rect.bottom > 0) {
                const parallaxSpeed = 0.5;
                const yPos = -(scrollY * parallaxSpeed);
                virtualEarth.style.transform = `translateY(${yPos}px)`;
            }
        }
        
        // Floating elements animation
        const floatingElements = document.querySelectorAll('.particle, .butterfly, .animal');
        floatingElements.forEach((element, index) => {
            const speed = 0.2 + (index % 3) * 0.1;
            const yPos = Math.sin((scrollY + index * 100) * 0.01) * 5;
            element.style.transform += ` translateY(${yPos}px)`;
        });
    }
    
    setupHoverEffects() {
        // Enhanced card hover effects
        const cards = document.querySelectorAll('.card, .story-card, .competition-card, .community-card');
        cards.forEach(card => {
            card.addEventListener('mouseenter', (e) => this.handleCardHover(e, true));
            card.addEventListener('mouseleave', (e) => this.handleCardHover(e, false));
            card.addEventListener('mousemove', (e) => this.handleCardMouseMove(e));
        });
        
        // Button hover effects
        const buttons = document.querySelectorAll('.btn-primary, .btn-secondary, .action-btn');
        buttons.forEach(button => {
            button.addEventListener('mouseenter', (e) => this.handleButtonHover(e, true));
            button.addEventListener('mouseleave', (e) => this.handleButtonHover(e, false));
        });
        
        // Navigation item hover effects
        const navItems = document.querySelectorAll('.nav-item');
        navItems.forEach(item => {
            item.addEventListener('mouseenter', (e) => this.handleNavHover(e, true));
            item.addEventListener('mouseleave', (e) => this.handleNavHover(e, false));
        });
    }
    
    handleCardHover(event, isEntering) {
        const card = event.currentTarget;
        
        if (isEntering) {
            card.style.transition = 'all 0.3s cubic-bezier(0.4, 0, 0.2, 1)';
            card.style.transform = 'translateY(-8px) scale(1.02)';
            card.style.boxShadow = '0 20px 40px rgba(0, 0, 0, 0.15)';
            
            // Add glow effect
            this.addGlowEffect(card);
        } else {
            card.style.transform = 'translateY(0) scale(1)';
            card.style.boxShadow = '0 4px 6px rgba(0, 0, 0, 0.05)';
            
            // Remove glow effect
            this.removeGlowEffect(card);
        }
    }
    
    handleCardMouseMove(event) {
        const card = event.currentTarget;
        const rect = card.getBoundingClientRect();
        const x = event.clientX - rect.left;
        const y = event.clientY - rect.top;
        
        const centerX = rect.width / 2;
        const centerY = rect.height / 2;
        
        const rotateX = (y - centerY) / centerY * 5;
        const rotateY = (centerX - x) / centerX * 5;
        
        card.style.transform = `translateY(-8px) scale(1.02) rotateX(${rotateX}deg) rotateY(${rotateY}deg)`;
    }
    
    handleButtonHover(event, isEntering) {
        const button = event.currentTarget;
        
        if (isEntering) {
            button.style.transform = 'translateY(-2px) scale(1.05)';
            this.createRippleEffect(button, event);
        } else {
            button.style.transform = 'translateY(0) scale(1)';
        }
    }
    
    handleNavHover(event, isEntering) {
        const navItem = event.currentTarget;
        
        if (isEntering) {
            navItem.style.transform = 'translateY(-2px)';
            this.addPulseEffect(navItem);
        } else {
            navItem.style.transform = 'translateY(0)';
            this.removePulseEffect(navItem);
        }
    }
    
    setupClickEffects() {
        // Click ripple effect for buttons
        document.addEventListener('click', (event) => {
            if (event.target.matches('.btn-primary, .btn-secondary, .action-btn, .quiz-option')) {
                this.createClickRipple(event.target, event);
            }
            
            // Special effects for Virtual Earth elements
            if (event.target.matches('.tree, .flower, .animal, .butterfly')) {
                this.createElementClickEffect(event.target);
            }
        });
        
        // Double-click effects
        document.addEventListener('dblclick', (event) => {
            if (event.target.matches('.virtual-earth, .virtual-earth *')) {
                this.createDoubleClickEffect(event);
            }
        });
    }
    
    createRippleEffect(element, event) {
        const ripple = document.createElement('div');
        ripple.className = 'ripple-effect';
        
        const rect = element.getBoundingClientRect();
        const size = Math.max(rect.width, rect.height);
        const x = event.clientX - rect.left - size / 2;
        const y = event.clientY - rect.top - size / 2;
        
        ripple.style.cssText = `
            position: absolute;
            width: ${size}px;
            height: ${size}px;
            left: ${x}px;
            top: ${y}px;
            background: rgba(255, 255, 255, 0.3);
            border-radius: 50%;
            transform: scale(0);
            animation: ripple 0.6s ease-out;
            pointer-events: none;
            z-index: 10;
        `;
        
        element.style.position = 'relative';
        element.style.overflow = 'hidden';
        element.appendChild(ripple);
        
        setTimeout(() => {
            if (ripple.parentNode) {
                ripple.parentNode.removeChild(ripple);
            }
        }, 600);
    }
    
    createClickRipple(element, event) {
        this.createRippleEffect(element, event);
        
        // Add bounce effect
        element.style.transform = 'scale(0.95)';
        element.style.transition = 'transform 0.1s ease-out';
        
        setTimeout(() => {
            element.style.transform = 'scale(1)';
        }, 100);
    }
    
    createElementClickEffect(element) {
        // Create explosion of particles
        const particles = [];
        const colors = ['#10b981', '#06b6d4', '#f59e0b', '#ef4444', '#8b5cf6'];
        
        for (let i = 0; i < 8; i++) {
            const particle = document.createElement('div');
            particle.style.cssText = `
                position: absolute;
                width: 6px;
                height: 6px;
                background: ${colors[i % colors.length]};
                border-radius: 50%;
                pointer-events: none;
                z-index: 20;
            `;
            
            const rect = element.getBoundingClientRect();
            const container = element.closest('#virtual-earth');
            const containerRect = container.getBoundingClientRect();
            
            particle.style.left = `${rect.left - containerRect.left + rect.width / 2}px`;
            particle.style.top = `${rect.top - containerRect.top + rect.height / 2}px`;
            
            const angle = (i / 8) * Math.PI * 2;
            const velocity = 30 + Math.random() * 30;
            const vx = Math.cos(angle) * velocity;
            const vy = Math.sin(angle) * velocity;
            
            particle.style.animation = `particleExplode 1s ease-out forwards`;
            particle.style.setProperty('--vx', `${vx}px`);
            particle.style.setProperty('--vy', `${vy}px`);
            
            container.appendChild(particle);
            particles.push(particle);
        }
        
        // Clean up particles
        setTimeout(() => {
            particles.forEach(particle => {
                if (particle.parentNode) {
                    particle.parentNode.removeChild(particle);
                }
            });
        }, 1000);
    }
    
    createDoubleClickEffect(event) {
        const container = document.getElementById('virtual-earth');
        if (!container) return;
        
        const rect = container.getBoundingClientRect();
        const x = event.clientX - rect.left;
        const y = event.clientY - rect.top;
        
        // Create heart effect
        const heart = document.createElement('div');
        heart.textContent = '💚';
        heart.style.cssText = `
            position: absolute;
            left: ${x}px;
            top: ${y}px;
            font-size: 2rem;
            pointer-events: none;
            z-index: 25;
            animation: heartFloat 2s ease-out forwards;
        `;
        
        container.appendChild(heart);
        
        setTimeout(() => {
            if (heart.parentNode) {
                heart.parentNode.removeChild(heart);
            }
        }, 2000);
    }
    
    addGlowEffect(element) {
        element.style.boxShadow += ', 0 0 20px rgba(16, 185, 129, 0.3)';
    }
    
    removeGlowEffect(element) {
        element.style.boxShadow = element.style.boxShadow.replace(', 0 0 20px rgba(16, 185, 129, 0.3)', '');
    }
    
    addPulseEffect(element) {
        element.classList.add('pulse-animation');
    }
    
    removePulseEffect(element) {
        element.classList.remove('pulse-animation');
    }
    
    startGlobalAnimations() {
        // Floating background particles
        this.createBackgroundParticles();
        
        // Twinkling stars effect
        this.createTwinklingStars();
        
        // Breathing animation for major elements
        this.startBreathingAnimation();
    }
    
    createBackgroundParticles() {
        const particleCount = 20;
        const body = document.body;
        
        for (let i = 0; i < particleCount; i++) {
            const particle = document.createElement('div');
            particle.className = 'bg-particle';
            particle.style.cssText = `
                position: fixed;
                width: 4px;
                height: 4px;
                background: rgba(16, 185, 129, 0.3);
                border-radius: 50%;
                pointer-events: none;
                z-index: 1;
                left: ${Math.random() * 100}vw;
                top: ${Math.random() * 100}vh;
                animation: floatBackground ${8 + Math.random() * 10}s linear infinite;
                animation-delay: ${Math.random() * 10}s;
            `;
            
            body.appendChild(particle);
        }
    }
    
    createTwinklingStars() {
        const starCount = 15;
        const body = document.body;
        
        for (let i = 0; i < starCount; i++) {
            const star = document.createElement('div');
            star.textContent = '✨';
            star.className = 'twinkling-star';
            star.style.cssText = `
                position: fixed;
                font-size: 0.8rem;
                pointer-events: none;
                z-index: 1;
                left: ${Math.random() * 100}vw;
                top: ${Math.random() * 100}vh;
                animation: twinkle ${2 + Math.random() * 3}s ease-in-out infinite;
                animation-delay: ${Math.random() * 5}s;
                opacity: 0;
            `;
            
            body.appendChild(star);
        }
    }
    
    startBreathingAnimation() {
        const breathingElements = document.querySelectorAll('.virtual-earth-card, .health-badge');
        breathingElements.forEach((element, index) => {
            element.style.animation = `breathe ${4 + index}s ease-in-out infinite`;
            element.style.animationDelay = `${index * 0.5}s`;
        });
    }
    
    // Weather effects
    createWeatherEffect(type) {
        const container = document.getElementById('virtual-earth');
        if (!container) return;
        
        switch (type) {
            case 'rain':
                this.createRainEffect(container);
                break;
            case 'snow':
                this.createSnowEffect(container);
                break;
            case 'wind':
                this.createWindEffect(container);
                break;
            case 'sunshine':
                this.createSunshineEffect(container);
                break;
        }
    }
    
    createRainEffect(container) {
        for (let i = 0; i < 30; i++) {
            const drop = document.createElement('div');
            drop.className = 'rain-drop';
            drop.style.cssText = `
                position: absolute;
                left: ${Math.random() * 100}%;
                top: -10px;
                width: 2px;
                height: 15px;
                background: linear-gradient(to bottom, transparent, #06b6d4, transparent);
                animation: rainDrop ${1 + Math.random()}s linear infinite;
                animation-delay: ${Math.random() * 2}s;
                z-index: 15;
            `;
            
            container.appendChild(drop);
        }
        
        // Auto-cleanup after 10 seconds
        setTimeout(() => {
            const rainDrops = container.querySelectorAll('.rain-drop');
            rainDrops.forEach(drop => {
                if (drop.parentNode) {
                    drop.parentNode.removeChild(drop);
                }
            });
        }, 10000);
    }
    
    createSnowEffect(container) {
        for (let i = 0; i < 25; i++) {
            const flake = document.createElement('div');
            flake.textContent = '❄️';
            flake.className = 'snow-flake';
            flake.style.cssText = `
                position: absolute;
                left: ${Math.random() * 100}%;
                top: -20px;
                font-size: ${0.8 + Math.random() * 0.8}rem;
                animation: snowFall ${3 + Math.random() * 4}s linear infinite;
                animation-delay: ${Math.random() * 3}s;
                z-index: 15;
                opacity: 0.8;
            `;
            
            container.appendChild(flake);
        }
        
        setTimeout(() => {
            const snowFlakes = container.querySelectorAll('.snow-flake');
            snowFlakes.forEach(flake => {
                if (flake.parentNode) {
                    flake.parentNode.removeChild(flake);
                }
            });
        }, 15000);
    }
    
    createSunshineEffect(container) {
        const rays = document.createElement('div');
        rays.className = 'sunshine-rays';
        rays.style.cssText = `
            position: absolute;
            top: 20px;
            right: 20px;
            width: 80px;
            height: 80px;
            background: radial-gradient(circle, rgba(255, 215, 0, 0.3) 0%, transparent 70%);
            border-radius: 50%;
            animation: rotate 10s linear infinite;
            z-index: 12;
        `;
        
        // Add sun rays
        for (let i = 0; i < 8; i++) {
            const ray = document.createElement('div');
            ray.style.cssText = `
                position: absolute;
                top: 50%;
                left: 50%;
                width: 40px;
                height: 2px;
                background: linear-gradient(to right, transparent, rgba(255, 215, 0, 0.6), transparent);
                transform-origin: left center;
                transform: rotate(${i * 45}deg);
            `;
            rays.appendChild(ray);
        }
        
        container.appendChild(rays);
        
        setTimeout(() => {
            if (rays.parentNode) {
                rays.parentNode.removeChild(rays);
            }
        }, 8000);
    }
    
    // Celebration effects
    triggerCelebration(type = 'achievement') {
        switch (type) {
            case 'achievement':
                this.createConfettiEffect();
                break;
            case 'levelup':
                this.createLevelUpEffect();
                break;
            case 'earthheal':
                this.createEarthHealEffect();
                break;
        }
    }
    
    createConfettiEffect() {
        const colors = ['#10b981', '#06b6d4', '#f59e0b', '#ef4444', '#8b5cf6', '#ec4899'];
        const shapes = ['▲', '●', '■', '◆', '★'];
        
        for (let i = 0; i < 50; i++) {
            const confetti = document.createElement('div');
            confetti.textContent = shapes[Math.floor(Math.random() * shapes.length)];
            confetti.style.cssText = `
                position: fixed;
                left: ${Math.random() * 100}vw;
                top: -20px;
                color: ${colors[Math.floor(Math.random() * colors.length)]};
                font-size: ${0.8 + Math.random() * 1}rem;
                animation: confettiFall ${2 + Math.random() * 3}s ease-out forwards;
                animation-delay: ${Math.random() * 2}s;
                z-index: 1000;
                pointer-events: none;
            `;
            
            document.body.appendChild(confetti);
        }
        
        // Cleanup
        setTimeout(() => {
            const confettiElements = document.querySelectorAll('.confetti');
            confettiElements.forEach(el => {
                if (el.parentNode) {
                    el.parentNode.removeChild(el);
                }
            });
        }, 5000);
    }
    
    createLevelUpEffect() {
        const levelUp = document.createElement('div');
        levelUp.innerHTML = `
            <div style="font-size: 3rem; margin-bottom: 1rem;">🎉</div>
            <div style="font-size: 1.5rem; font-weight: bold; color: #10b981;">LEVEL UP!</div>
            <div>Your Earth is evolving!</div>
        `;
        levelUp.style.cssText = `
            position: fixed;
            top: 50%;
            left: 50%;
            transform: translate(-50%, -50%);
            background: white;
            padding: 2rem;
            border-radius: 20px;
            box-shadow: 0 20px 40px rgba(0, 0, 0, 0.2);
            text-align: center;
            z-index: 1001;
            animation: levelUpAppear 3s ease-out forwards;
        `;
        
        document.body.appendChild(levelUp);
        
        setTimeout(() => {
            if (levelUp.parentNode) {
                levelUp.parentNode.removeChild(levelUp);
            }
        }, 3000);
    }
    
    createEarthHealEffect() {
        const container = document.getElementById('virtual-earth');
        if (!container) return;
        
        // Create healing wave
        const wave = document.createElement('div');
        wave.style.cssText = `
            position: absolute;
            top: 50%;
            left: 50%;
            width: 0;
            height: 0;
            border: 2px solid rgba(16, 185, 129, 0.6);
            border-radius: 50%;
            transform: translate(-50%, -50%);
            animation: healingWave 2s ease-out forwards;
            z-index: 20;
        `;
        
        container.appendChild(wave);
        
        // Create healing particles
        for (let i = 0; i < 12; i++) {
            const particle = document.createElement('div');
            particle.textContent = '✨';
            particle.style.cssText = `
                position: absolute;
                top: 50%;
                left: 50%;
                font-size: 1.2rem;
                color: #10b981;
                transform: translate(-50%, -50%);
                animation: healingParticle 2s ease-out forwards;
                animation-delay: ${i * 0.1}s;
                z-index: 21;
            `;
            
            const angle = (i / 12) * Math.PI * 2;
            particle.style.setProperty('--angle', `${angle}rad`);
            
            container.appendChild(particle);
        }
        
        // Cleanup
        setTimeout(() => {
            if (wave.parentNode) wave.parentNode.removeChild(wave);
            const particles = container.querySelectorAll('[style*="healingParticle"]');
            particles.forEach(p => {
                if (p.parentNode) p.parentNode.removeChild(p);
            });
        }, 2000);
    }
}

// Initialize Animation Controller
document.addEventListener('DOMContentLoaded', () => {
    window.animationController = new AnimationController();
});

// Add all the CSS animations
const animationStyles = `
@keyframes ripple {
    0% { transform: scale(0); opacity: 1; }
    100% { transform: scale(2); opacity: 0; }
}

@keyframes particleExplode {
    0% { 
        transform: translate(0, 0) scale(1);
        opacity: 1;
    }
    100% { 
        transform: translate(var(--vx), var(--vy)) scale(0);
        opacity: 0;
    }
}

@keyframes heartFloat {
    0% { 
        transform: translateY(0) scale(1);
        opacity: 1;
    }
    100% { 
        transform: translateY(-100px) scale(1.5);
        opacity: 0;
    }
}

@keyframes floatBackground {
    0% { 
        transform: translateY(100vh) rotate(0deg);
        opacity: 0;
    }
    10% { opacity: 1; }
    90% { opacity: 1; }
    100% { 
        transform: translateY(-100px) rotate(360deg);
        opacity: 0;
    }
}

@keyframes twinkle {
    0%, 100% { opacity: 0; }
    50% { opacity: 1; }
}

@keyframes breathe {
    0%, 100% { transform: scale(1); }
    50% { transform: scale(1.02); }
}

@keyframes rainDrop {
    0% { transform: translateY(0); opacity: 0; }
    10% { opacity: 1; }
    90% { opacity: 1; }
    100% { transform: translateY(450px); opacity: 0; }
}

@keyframes snowFall {
    0% { 
        transform: translateY(0) rotate(0deg);
        opacity: 0;
    }
    10% { opacity: 1; }
    90% { opacity: 1; }
    100% { 
        transform: translateY(450px) rotate(360deg);
        opacity: 0;
    }
}

@keyframes confettiFall {
    0% { 
        transform: translateY(0) rotate(0deg);
        opacity: 1;
    }
    100% { 
        transform: translateY(100vh) rotate(720deg);
        opacity: 0;
    }
}

@keyframes levelUpAppear {
    0% { 
        opacity: 0;
        transform: translate(-50%, -50%) scale(0.5);
    }
    20% { 
        opacity: 1;
        transform: translate(-50%, -50%) scale(1.1);
    }
    30% { 
        transform: translate(-50%, -50%) scale(1);
    }
    90% { 
        opacity: 1;
        transform: translate(-50%, -50%) scale(1);
    }
    100% { 
        opacity: 0;
        transform: translate(-50%, -50%) scale(0.8);
    }
}

@keyframes healingWave {
    0% { 
        width: 0;
        height: 0;
        opacity: 1;
    }
    100% { 
        width: 300px;
        height: 300px;
        opacity: 0;
    }
}

@keyframes healingParticle {
    0% { 
        transform: translate(-50%, -50%) scale(1);
        opacity: 1;
    }
    100% { 
        transform: translate(-50%, -50%) translate(calc(cos(var(--angle)) * 100px), calc(sin(var(--angle)) * 100px)) scale(0);
        opacity: 0;
    }
}

.pulse-animation {
    animation: pulse 2s ease-in-out infinite;
}

.ripple-effect {
    position: absolute;
    background: rgba(255, 255, 255, 0.3);
    border-radius: 50%;
    transform: scale(0);
    animation: ripple 0.6s ease-out;
    pointer-events: none;
}

/* Accessibility - Reduced motion */
@media (prefers-reduced-motion: reduce) {
    * {
        animation-duration: 0.01ms !important;
        animation-iteration-count: 1 !important;
        transition-duration: 0.01ms !important;
    }
    
    .pulse-animation,
    .floating,
    .swaying,
    .drifting,
    .rotating {
        animation: none !important;
    }
}

/* Mobile optimizations */
@media (max-width: 768px) {
    .bg-particle,
    .twinkling-star {
        display: none;
    }
    
    .rain-drop,
    .snow-flake {
        animation-duration: 2s !important;
    }
}
`;

const animationStyleSheet = document.createElement('style');
animationStyleSheet.textContent = animationStyles;
document.head.appendChild(animationStyleSheet);