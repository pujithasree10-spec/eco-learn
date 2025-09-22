// Virtual Earth Animation Controller
class VirtualEarthController {
    constructor() {
        this.timeOfDay = 'day';
        this.weatherState = 'clear';
        this.seasonalElements = [];
        this.particleSystem = new ParticleSystem();
        
        this.init();
    }
    
    init() {
        this.setupTimeOfDaycycle();
        this.setupInteractiveElements();
        this.setupWeatherSystem();
        this.particleSystem.init();
        
        // Start animation loops
        this.startAnimationLoop();
    }
    
    setupTimeOfDaycycle() {
        // Cycle through different times of day every 12 seconds
        setInterval(() => {
            this.cycleTimeOfDay();
        }, 12000);
    }
    
    cycleTimeOfDay() {
        const times = ['dawn', 'day', 'dusk', 'night'];
        const currentIndex = times.indexOf(this.timeOfDay);
        this.timeOfDay = times[(currentIndex + 1) % times.length];
        
        this.updateSkyGradient();
        this.updateLighting();
    }
    
    updateSkyGradient() {
        const skyGradient = document.querySelector('.sky-gradient');
        if (!skyGradient) return;
        
        // Remove existing time classes
        skyGradient.classList.remove('dawn', 'day', 'dusk', 'night');
        
        // Add new time class
        skyGradient.classList.add(this.timeOfDay);
        
        const gradients = {
            dawn: 'linear-gradient(to bottom, #ff6b35 0%, #f7931e 50%, #ffdc00 100%)',
            day: 'linear-gradient(to bottom, #87ceeb 0%, #98fb98 100%)',
            dusk: 'linear-gradient(to bottom, #ff6b35 0%, #f7931e 50%, #8b4513 100%)',
            night: 'linear-gradient(to bottom, #2c1810 0%, #4a4a4a 50%, #228b22 100%)'
        };
        
        skyGradient.style.background = gradients[this.timeOfDay];
        
        // Update sun/moon
        this.updateCelestialBodies();
    }
    
    updateCelestialBodies() {
        const sun = document.querySelector('.sun');
        if (!sun) return;
        
        switch (this.timeOfDay) {
            case 'dawn':
                sun.textContent = '🌅';
                sun.style.color = '#ff6b35';
                break;
            case 'day':
                sun.textContent = '☀️';
                sun.style.color = '#ffd700';
                break;
            case 'dusk':
                sun.textContent = '🌇';
                sun.style.color = '#ff6b35';
                break;
            case 'night':
                sun.textContent = '🌙';
                sun.style.color = '#f0f0f0';
                break;
        }
    }
    
    updateLighting() {
        const atmosphereOverlay = document.querySelector('.atmosphere-overlay');
        if (!atmosphereOverlay) return;
        
        const lightingEffects = {
            dawn: 'background: linear-gradient(135deg, rgba(255, 107, 53, 0.2), rgba(247, 147, 30, 0.15))',
            day: 'background: linear-gradient(135deg, rgba(16, 185, 129, 0.1), rgba(6, 182, 212, 0.1))',
            dusk: 'background: linear-gradient(135deg, rgba(255, 107, 53, 0.25), rgba(139, 69, 19, 0.2))',
            night: 'background: linear-gradient(135deg, rgba(44, 24, 16, 0.4), rgba(74, 74, 74, 0.3))'
        };
        
        atmosphereOverlay.style.cssText = lightingEffects[this.timeOfDay];
    }
    
    setupInteractiveElements() {
        // Make trees interactive
        const trees = document.querySelectorAll('.tree');
        trees.forEach((tree, index) => {
            tree.addEventListener('click', () => this.handleTreeClick(tree, index));
            tree.addEventListener('mouseenter', () => this.handleTreeHover(tree));
        });
        
        // Make flowers interactive
        const flowers = document.querySelectorAll('.flower');
        flowers.forEach((flower, index) => {
            flower.addEventListener('click', () => this.handleFlowerClick(flower, index));
        });
        
        // Make animals interactive
        const animals = document.querySelectorAll('.animal');
        animals.forEach((animal, index) => {
            animal.addEventListener('click', () => this.handleAnimalClick(animal, index));
        });
        
        // Make butterflies interactive
        const butterflies = document.querySelectorAll('.butterfly');
        butterflies.forEach((butterfly, index) => {
            butterfly.addEventListener('click', () => this.handleButterflyClick(butterfly, index));
        });
    }
    
    handleTreeClick(tree, index) {
        // Create fruit or flower bloom effect
        this.createBloomEffect(tree);
        this.playSound('tree-rustle');
        
        // Add temporary glow effect
        tree.style.filter = 'drop-shadow(0 0 15px rgba(34, 197, 94, 0.8))';
        setTimeout(() => {
            tree.style.filter = 'drop-shadow(2px 2px 4px rgba(0, 0, 0, 0.2))';
        }, 2000);
    }
    
    handleTreeHover(tree) {
        // Enhance sway animation on hover
        tree.style.animationDuration = '0.8s';
        tree.style.animationIterationCount = '3';
        
        setTimeout(() => {
            tree.style.animationDuration = '4s';
            tree.style.animationIterationCount = 'infinite';
        }, 2400);
    }
    
    handleFlowerClick(flower, index) {
        // Create pollen effect
        this.createPollenEffect(flower);
        this.playSound('flower-bloom');
        
        // Change flower type temporarily
        const flowers = ['🌸', '🌺', '🌼', '🌻', '🌷', '🌹', '🏵️', '🌵'];
        const originalFlower = flower.textContent;
        const randomFlower = flowers[Math.floor(Math.random() * flowers.length)];
        
        flower.textContent = randomFlower;
        setTimeout(() => {
            flower.textContent = originalFlower;
        }, 3000);
    }
    
    handleAnimalClick(animal, index) {
        // Create movement trail
        this.createMovementTrail(animal);
        this.playSound('bird-chirp');
        
        // Temporary speed boost
        animal.style.animationDuration = '0.5s';
        setTimeout(() => {
            animal.style.animationDuration = '3s';
        }, 3000);
    }
    
    handleButterflyClick(butterfly, index) {
        // Create sparkle trail
        this.createSparkleTrail(butterfly);
        this.playSound('butterfly-flutter');
        
        // Add rainbow effect
        butterfly.style.filter = 'drop-shadow(0 0 10px rgba(168, 85, 247, 0.8)) hue-rotate(45deg)';
        setTimeout(() => {
            butterfly.style.filter = 'drop-shadow(0 0 5px rgba(168, 85, 247, 0.4))';
        }, 2000);
    }
    
    createBloomEffect(element) {
        const rect = element.getBoundingClientRect();
        const earthContainer = document.getElementById('virtual-earth');
        
        for (let i = 0; i < 5; i++) {
            const petal = document.createElement('div');
            petal.textContent = '🌸';
            petal.style.position = 'absolute';
            petal.style.left = `${rect.left - earthContainer.getBoundingClientRect().left}px`;
            petal.style.top = `${rect.top - earthContainer.getBoundingClientRect().top}px`;
            petal.style.fontSize = '1rem';
            petal.style.pointerEvents = 'none';
            petal.style.zIndex = '20';
            petal.style.animation = `bloomFloat 3s ease-out forwards`;
            petal.style.animationDelay = `${i * 0.2}s`;
            
            earthContainer.appendChild(petal);
            
            setTimeout(() => {
                if (petal.parentNode) {
                    petal.parentNode.removeChild(petal);
                }
            }, 3000 + i * 200);
        }
    }
    
    createPollenEffect(element) {
        const rect = element.getBoundingClientRect();
        const earthContainer = document.getElementById('virtual-earth');
        
        for (let i = 0; i < 8; i++) {
            const pollen = document.createElement('div');
            pollen.style.position = 'absolute';
            pollen.style.left = `${rect.left - earthContainer.getBoundingClientRect().left}px`;
            pollen.style.top = `${rect.top - earthContainer.getBoundingClientRect().top}px`;
            pollen.style.width = '4px';
            pollen.style.height = '4px';
            pollen.style.background = '#fbbf24';
            pollen.style.borderRadius = '50%';
            pollen.style.pointerEvents = 'none';
            pollen.style.zIndex = '20';
            pollen.style.animation = `pollenDrift 4s ease-out forwards`;
            pollen.style.animationDelay = `${i * 0.1}s`;
            
            earthContainer.appendChild(pollen);
            
            setTimeout(() => {
                if (pollen.parentNode) {
                    pollen.parentNode.removeChild(pollen);
                }
            }, 4000 + i * 100);
        }
    }
    
    createMovementTrail(element) {
        const rect = element.getBoundingClientRect();
        const earthContainer = document.getElementById('virtual-earth');
        
        for (let i = 0; i < 3; i++) {
            const trail = document.createElement('div');
            trail.textContent = '✨';
            trail.style.position = 'absolute';
            trail.style.left = `${rect.left - earthContainer.getBoundingClientRect().left}px`;
            trail.style.top = `${rect.top - earthContainer.getBoundingClientRect().top}px`;
            trail.style.fontSize = '0.8rem';
            trail.style.pointerEvents = 'none';
            trail.style.zIndex = '20';
            trail.style.animation = `trailFade 2s ease-out forwards`;
            trail.style.animationDelay = `${i * 0.3}s`;
            
            earthContainer.appendChild(trail);
            
            setTimeout(() => {
                if (trail.parentNode) {
                    trail.parentNode.removeChild(trail);
                }
            }, 2000 + i * 300);
        }
    }
    
    createSparkleTrail(element) {
        const rect = element.getBoundingClientRect();
        const earthContainer = document.getElementById('virtual-earth');
        
        for (let i = 0; i < 6; i++) {
            const sparkle = document.createElement('div');
            sparkle.textContent = '✨';
            sparkle.style.position = 'absolute';
            sparkle.style.left = `${rect.left - earthContainer.getBoundingClientRect().left + Math.random() * 20 - 10}px`;
            sparkle.style.top = `${rect.top - earthContainer.getBoundingClientRect().top + Math.random() * 20 - 10}px`;
            sparkle.style.fontSize = '0.6rem';
            sparkle.style.pointerEvents = 'none';
            sparkle.style.zIndex = '20';
            sparkle.style.animation = `sparkleTrail 2.5s ease-out forwards`;
            sparkle.style.animationDelay = `${i * 0.2}s`;
            
            earthContainer.appendChild(sparkle);
            
            setTimeout(() => {
                if (sparkle.parentNode) {
                    sparkle.parentNode.removeChild(sparkle);
                }
            }, 2500 + i * 200);
        }
    }
    
    setupWeatherSystem() {
        // Random weather changes
        setInterval(() => {
            if (Math.random() < 0.3) { // 30% chance
                this.changeWeather();
            }
        }, 20000); // Check every 20 seconds
    }
    
    changeWeather() {
        const weathers = ['clear', 'cloudy', 'rainy', 'windy'];
        const newWeather = weathers[Math.floor(Math.random() * weathers.length)];
        
        if (newWeather !== this.weatherState) {
            this.weatherState = newWeather;
            this.applyWeatherEffects();
        }
    }
    
    applyWeatherEffects() {
        const earthContainer = document.getElementById('virtual-earth');
        if (!earthContainer) return;
        
        // Remove existing weather classes
        earthContainer.classList.remove('weather-clear', 'weather-cloudy', 'weather-rainy', 'weather-windy');
        
        // Add new weather class
        earthContainer.classList.add(`weather-${this.weatherState}`);
        
        switch (this.weatherState) {
            case 'rainy':
                this.createRainEffect();
                break;
            case 'windy':
                this.enhanceWindEffect();
                break;
            case 'cloudy':
                this.increaseClouds();
                break;
        }
    }
    
    createRainEffect() {
        const earthContainer = document.getElementById('virtual-earth');
        
        for (let i = 0; i < 20; i++) {
            const raindrop = document.createElement('div');
            raindrop.className = 'raindrop';
            raindrop.style.position = 'absolute';
            raindrop.style.left = `${Math.random() * 100}%`;
            raindrop.style.top = '-10px';
            raindrop.style.width = '2px';
            raindrop.style.height = '10px';
            raindrop.style.background = 'linear-gradient(to bottom, transparent, #06b6d4)';
            raindrop.style.animation = `rainFall 1s linear infinite`;
            raindrop.style.animationDelay = `${Math.random() * 2}s`;
            raindrop.style.zIndex = '15';
            
            earthContainer.appendChild(raindrop);
            
            setTimeout(() => {
                if (raindrop.parentNode) {
                    raindrop.parentNode.removeChild(raindrop);
                }
            }, 10000);
        }
    }
    
    enhanceWindEffect() {
        const windElements = document.querySelectorAll('.tree, .flower, .particle');
        windElements.forEach(element => {
            element.style.animationDuration = '0.8s';
            element.style.transform = 'translateX(5px)';
        });
        
        setTimeout(() => {
            windElements.forEach(element => {
                element.style.animationDuration = '';
                element.style.transform = '';
            });
        }, 5000);
    }
    
    increaseClouds() {
        const clouds = document.querySelectorAll('.cloud');
        clouds.forEach(cloud => {
            cloud.style.opacity = '1';
            cloud.style.fontSize = '3rem';
        });
        
        setTimeout(() => {
            clouds.forEach(cloud => {
                cloud.style.opacity = '';
                cloud.style.fontSize = '';
            });
        }, 8000);
    }
    
    playSound(soundType) {
        // In a real app, this would play actual sound files
        console.log(`Playing sound: ${soundType}`);
    }
    
    startAnimationLoop() {
        const updateElements = () => {
            this.updateParticlePositions();
            this.updateSeasonalElements();
            
            requestAnimationFrame(updateElements);
        };
        
        updateElements();
    }
    
    updateParticlePositions() {
        const particles = document.querySelectorAll('.particle');
        particles.forEach(particle => {
            // Add subtle random movement
            if (Math.random() < 0.1) { // 10% chance each frame
                const currentTransform = particle.style.transform || '';
                const randomX = (Math.random() - 0.5) * 2;
                const randomY = (Math.random() - 0.5) * 2;
                particle.style.transform = `${currentTransform} translate(${randomX}px, ${randomY}px)`;
            }
        });
    }
    
    updateSeasonalElements() {
        // Add seasonal variations based on time and user progress
        const healthScore = window.ecoLearnApp?.currentUser?.earthHealthScore || 75;
        
        if (healthScore > 80 && Math.random() < 0.05) { // 5% chance for high health
            this.spawnBonusElement();
        }
    }
    
    spawnBonusElement() {
        const earthContainer = document.getElementById('virtual-earth');
        if (!earthContainer) return;
        
        const bonusElements = ['🦋', '🐝', '🐛', '🌺', '🍄', '🌿'];
        const element = document.createElement('div');
        element.textContent = bonusElements[Math.floor(Math.random() * bonusElements.length)];
        element.style.position = 'absolute';
        element.style.left = `${Math.random() * 80 + 10}%`;
        element.style.top = `${Math.random() * 60 + 20}%`;
        element.style.fontSize = '1.2rem';
        element.style.zIndex = '10';
        element.style.animation = 'bonusAppear 5s ease-out forwards';
        element.style.pointerEvents = 'none';
        
        earthContainer.appendChild(element);
        
        setTimeout(() => {
            if (element.parentNode) {
                element.parentNode.removeChild(element);
            }
        }, 5000);
    }
}

// Particle System for enhanced effects
class ParticleSystem {
    constructor() {
        this.particles = [];
        this.maxParticles = 15;
    }
    
    init() {
        this.createParticles();
        this.startParticleAnimation();
    }
    
    createParticles() {
        const earthContainer = document.getElementById('virtual-earth');
        if (!earthContainer) return;
        
        for (let i = 0; i < this.maxParticles; i++) {
            const particle = {
                element: this.createParticleElement(),
                x: Math.random() * 100,
                y: Math.random() * 100,
                vx: (Math.random() - 0.5) * 0.5,
                vy: (Math.random() - 0.5) * 0.5,
                life: Math.random() * 5 + 3
            };
            
            earthContainer.appendChild(particle.element);
            this.particles.push(particle);
        }
    }
    
    createParticleElement() {
        const particle = document.createElement('div');
        const types = ['✨', '🍃', '💫', '🌟'];
        particle.textContent = types[Math.floor(Math.random() * types.length)];
        particle.style.position = 'absolute';
        particle.style.fontSize = '0.8rem';
        particle.style.pointerEvents = 'none';
        particle.style.zIndex = '9';
        particle.style.opacity = '0.7';
        return particle;
    }
    
    startParticleAnimation() {
        const animate = () => {
            this.updateParticles();
            requestAnimationFrame(animate);
        };
        animate();
    }
    
    updateParticles() {
        this.particles.forEach((particle, index) => {
            particle.x += particle.vx;
            particle.y += particle.vy;
            particle.life -= 0.016; // Roughly 60fps
            
            // Boundary checking
            if (particle.x < 0 || particle.x > 100) particle.vx *= -1;
            if (particle.y < 0 || particle.y > 100) particle.vy *= -1;
            
            // Update DOM element
            particle.element.style.left = `${particle.x}%`;
            particle.element.style.top = `${particle.y}%`;
            particle.element.style.opacity = Math.max(0, particle.life / 8);
            
            // Respawn particle if life is over
            if (particle.life <= 0) {
                particle.x = Math.random() * 100;
                particle.y = Math.random() * 100;
                particle.vx = (Math.random() - 0.5) * 0.5;
                particle.vy = (Math.random() - 0.5) * 0.5;
                particle.life = Math.random() * 5 + 3;
            }
        });
    }
}

// Initialize Virtual Earth when DOM is loaded
document.addEventListener('DOMContentLoaded', () => {
    // Wait for main app to initialize first
    setTimeout(() => {
        window.virtualEarthController = new VirtualEarthController();
    }, 1000);
});

// Add additional CSS animations
const earthAnimationStyles = `
@keyframes bloomFloat {
    0% { transform: translateY(0) rotate(0deg); opacity: 1; }
    100% { transform: translateY(-50px) rotate(360deg); opacity: 0; }
}

@keyframes pollenDrift {
    0% { transform: translateY(0) translateX(0); opacity: 1; }
    100% { transform: translateY(-30px) translateX(20px); opacity: 0; }
}

@keyframes trailFade {
    0% { opacity: 1; transform: scale(1); }
    100% { opacity: 0; transform: scale(0.5); }
}

@keyframes sparkleTrail {
    0% { opacity: 1; transform: scale(1) rotate(0deg); }
    100% { opacity: 0; transform: scale(0.3) rotate(180deg); }
}

@keyframes rainFall {
    0% { transform: translateY(-10px); opacity: 0; }
    10% { opacity: 1; }
    90% { opacity: 1; }
    100% { transform: translateY(420px); opacity: 0; }
}

@keyframes bonusAppear {
    0% { opacity: 0; transform: scale(0) rotate(0deg); }
    20% { opacity: 1; transform: scale(1.2) rotate(180deg); }
    80% { opacity: 1; transform: scale(1) rotate(360deg); }
    100% { opacity: 0; transform: scale(0.8) rotate(540deg); }
}

.weather-rainy .tree, .weather-rainy .flower {
    animation-duration: 0.5s !important;
}

.weather-windy .particle {
    animation-duration: 1s !important;
}

.weather-cloudy .cloud {
    opacity: 1 !important;
    filter: drop-shadow(2px 2px 8px rgba(0, 0, 0, 0.2));
}
`;

const earthStyleSheet = document.createElement('style');
earthStyleSheet.textContent = earthAnimationStyles;
document.head.appendChild(earthStyleSheet);