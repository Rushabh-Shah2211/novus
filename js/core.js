// =========================================
// NOVUS | CORE EXPERIENCE ENGINE
// =========================================

class NovusExperience {
    constructor() {
        this.cursor = null;
        this.currentSeries = 'GALLERY';
        this.audioEnabled = false;
        this.timeOfDay = this.getTimeOfDay();
        this.scrollPosition = 0;
        this.mousePosition = { x: 0, y: 0 };
        this.particles = [];
        this.init();
    }

    init() {
        this.createCursor();
        this.initLoadingScreen();
        this.initScrollAnimations();
        this.initParallax();
        this.initTimeBasedExperience();
        this.initMouseEffects();
        this.initFrame();
        this.initNavigation();
        this.bindEvents();
    }

    // Custom cursor with trail effect
    createCursor() {
        const cursor = document.createElement('div');
        cursor.id = 'custom-cursor';
        document.body.appendChild(cursor);
        this.cursor = cursor;

        // Create trail
        for (let i = 0; i < 5; i++) {
            const trail = document.createElement('div');
            trail.className = 'cursor-trail';
            trail.style.cssText = `
                position: fixed;
                width: 10px;
                height: 10px;
                border-radius: 50%;
                background: var(--neon-lime);
                pointer-events: none;
                z-index: 9998;
                opacity: ${0.2 - i * 0.03};
                transform: translate(-50%, -50%);
                transition: all 0.1s ease;
            `;
            document.body.appendChild(trail);
            this.particles.push({ element: trail, x: 0, y: 0 });
        }
    }

    initLoadingScreen() {
        const loader = document.getElementById('loading-screen');
        if (loader) {
            // Ensure minimum display time for dramatic effect
            setTimeout(() => {
                loader.style.opacity = '0';
                setTimeout(() => {
                    loader.style.display = 'none';
                    this.startAmbientAudio();
                }, 1500);
            }, 2500);
        }
    }

    startAmbientAudio() {
        // Check if user has interacted with page first
        const initAudio = () => {
            if (window.NovusAudio && !this.audioEnabled) {
                window.NovusAudio.init();
                this.audioEnabled = true;
                document.removeEventListener('click', initAudio);
            }
        };
        document.addEventListener('click', initAudio);
    }

    initScrollAnimations() {
        const observer = new IntersectionObserver((entries) => {
            entries.forEach(entry => {
                if (entry.isIntersecting) {
                    entry.target.classList.add('active');
                    
                    // Trigger series-specific animations
                    if (entry.target.dataset.series) {
                        this.animateSeriesEntry(entry.target.dataset.series);
                    }
                }
            });
        }, { 
            threshold: 0.1,
            rootMargin: '0px 0px -50px 0px'
        });

        document.querySelectorAll('.reveal, .reveal-left, .reveal-right, .series-card').forEach(el => {
            observer.observe(el);
        });

        // Progress bar for scroll position
        const progressBar = document.createElement('div');
        progressBar.style.cssText = `
            position: fixed;
            top: 0;
            left: 0;
            width: 0%;
            height: 2px;
            background: linear-gradient(90deg, var(--neon-lime), var(--neon-magenta));
            z-index: 10001;
            transition: width 0.1s ease;
        `;
        document.body.appendChild(progressBar);

        window.addEventListener('scroll', () => {
            const winScroll = document.documentElement.scrollTop;
            const height = document.documentElement.scrollHeight - document.documentElement.clientHeight;
            const scrolled = (winScroll / height) * 100;
            progressBar.style.width = scrolled + '%';
        });
    }

    initParallax() {
        window.addEventListener('scroll', () => {
            const scrolled = window.pageYOffset;
            document.querySelectorAll('.parallax').forEach(el => {
                const speed = el.dataset.speed || 0.5;
                el.style.transform = `translateY(${scrolled * speed}px)`;
            });
        });
    }

    getTimeOfDay() {
        const hour = new Date().getHours();
        if (hour >= 5 && hour < 12) return 'dawn';
        if (hour >= 12 && hour < 17) return 'afternoon';
        if (hour >= 17 && hour < 20) return 'dusk';
        return 'night';
    }

    initTimeBasedExperience() {
        const root = document.documentElement;
        
        switch(this.timeOfDay) {
            case 'dawn':
                root.style.setProperty('--neon-lime', '#aaffaa');
                root.style.setProperty('--neon-magenta', '#ffaa88');
                document.body.classList.add('dawn-mood');
                break;
            case 'afternoon':
                root.style.setProperty('--neon-magenta', '#ffaa00');
                document.body.classList.add('afternoon-mood');
                break;
            case 'dusk':
                root.style.setProperty('--neon-lime', '#ffaa66');
                root.style.setProperty('--neon-magenta', '#aa88ff');
                document.body.classList.add('dusk-mood');
                break;
            case 'night':
                root.style.setProperty('--neon-lime', '#88aaff');
                root.style.setProperty('--neon-magenta', '#ff88aa');
                document.body.classList.add('night-mood');
                break;
        }

        // Update frame time display
        this.updateFrameTime();
    }

    initMouseEffects() {
        document.addEventListener('mousemove', (e) => {
            this.mousePosition.x = e.clientX;
            this.mousePosition.y = e.clientY;

            if (this.cursor) {
                this.cursor.style.left = e.clientX + 'px';
                this.cursor.style.top = e.clientY + 'px';
            }

            // Update trail
            this.updateTrail(e.clientX, e.clientY);
        });

        // Hover effects for interactive elements
        document.querySelectorAll('a, button, .interactable, .product-card, .series-card').forEach(el => {
            el.addEventListener('mouseenter', () => {
                this.cursor.classList.add('hovered');
                if (window.NovusAudio) {
                    window.NovusAudio.playHover();
                }
            });
            el.addEventListener('mouseleave', () => {
                this.cursor.classList.remove('hovered');
            });
            el.addEventListener('click', () => {
                this.cursor.classList.add('active');
                setTimeout(() => this.cursor.classList.remove('active'), 200);
            });
        });
    }

    updateTrail(x, y) {
        // Update trail positions with delay
        this.particles.forEach((particle, index) => {
            setTimeout(() => {
                particle.element.style.left = x + 'px';
                particle.element.style.top = y + 'px';
            }, index * 50);
        });
    }

    initFrame() {
        const frame = document.createElement('div');
        frame.className = 'experience-frame';
        frame.innerHTML = `
            <div class="frame-corner top-left"></div>
            <div class="frame-corner top-right"></div>
            <div class="frame-corner bottom-left"></div>
            <div class="frame-corner bottom-right"></div>
            <div class="frame-text current-time" id="frame-time"></div>
            <div class="frame-text current-series" id="frame-series">SERIES ${this.currentSeries}</div>
        `;
        document.body.appendChild(frame);
    }

    updateFrameTime() {
        const timeElement = document.getElementById('frame-time');
        if (timeElement) {
            const updateTime = () => {
                const now = new Date();
                const timeStr = now.toLocaleTimeString('en-US', { 
                    hour: '2-digit', 
                    minute: '2-digit',
                    second: '2-digit',
                    hour12: false 
                });
                timeElement.textContent = `${timeStr} • ${this.timeOfDay.toUpperCase()}`;
            };
            updateTime();
            setInterval(updateTime, 1000);
        }
    }

    setCurrentSeries(series) {
        this.currentSeries = series;
        const seriesElement = document.getElementById('frame-series');
        if (seriesElement) {
            seriesElement.textContent = `SERIES ${series}`;
        }
    }

    initNavigation() {
        let lastScroll = 0;
        const nav = document.getElementById('main-nav');

        window.addEventListener('scroll', () => {
            const currentScroll = window.pageYOffset;
            
            if (currentScroll > lastScroll && currentScroll > 100) {
                nav.classList.add('hidden');
            } else {
                nav.classList.remove('hidden');
            }
            
            lastScroll = currentScroll;
        });

        // Smooth scroll for anchor links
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

    animateSeriesEntry(seriesName) {
        // Trigger series-specific animations
        const event = new CustomEvent('seriesEnter', { detail: { series: seriesName } });
        document.dispatchEvent(event);
    }

    bindEvents() {
        // Handle visibility change
        document.addEventListener('visibilitychange', () => {
            if (document.hidden) {
                // Pause audio when tab not visible
                if (window.NovusAudio) {
                    window.NovusAudio.pause();
                }
            } else {
                // Resume audio when tab visible
                if (window.NovusAudio && this.audioEnabled) {
                    window.NovusAudio.resume();
                }
            }
        });

        // Handle escape key for lightboxes
        document.addEventListener('keydown', (e) => {
            if (e.key === 'Escape') {
                document.querySelectorAll('.lightbox.active, .modal.active').forEach(el => {
                    el.classList.remove('active');
                });
            }
        });
    }
}

// Initialize when DOM is ready
document.addEventListener('DOMContentLoaded', () => {
    window.NovusExperience = new NovusExperience();
});