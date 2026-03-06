// script.js - Complete animations and water ripple effect

// Throttle function for performance
function throttle(func, limit) {
    let inThrottle;
    return function() {
        const args = arguments;
        const context = this;
        if (!inThrottle) {
            func.apply(context, args);
            inThrottle = true;
            setTimeout(() => inThrottle = false, limit);
        }
    }
}

// Water ripple effect from scratch
class WaterRipple {
    constructor(canvasId) {
        this.canvas = document.getElementById(canvasId);
        if (!this.canvas) return;
        
        this.ctx = this.canvas.getContext('2d');
        if (!this.ctx) {
            console.error('Canvas 2D context not supported');
            return;
        }
        
        this.ripples = [];
        this.particles = [];
        this.width = window.innerWidth;
        this.height = this.canvas.parentElement.clientHeight;
        
        this.resize();
        this.init();
        this.animate();
        
        window.addEventListener('resize', () => this.resize());
        this.canvas.addEventListener('click', (e) => this.createRipple(e));
    }
    
    resize() {
        this.width = window.innerWidth;
        this.height = this.canvas.parentElement.clientHeight;
        this.canvas.width = this.width;
        this.canvas.height = this.height;
        
        // Regenerate particles for new size
        this.particles = [];
        for (let i = 0; i < 50; i++) {
            this.particles.push({
                x: Math.random() * this.width,
                y: Math.random() * this.height,
                size: Math.random() * 2 + 0.5,
                alpha: Math.random() * 0.3 + 0.1
            });
        }
    }
    
    init() {
        // Create base gradient
        this.gradient = this.ctx.createLinearGradient(0, 0, this.width, this.height);
        this.gradient.addColorStop(0, '#00ffff');
        this.gradient.addColorStop(0.5, '#ff00ff');
        this.gradient.addColorStop(1, '#00ffff');
        
        // Generate static particles
        this.particles = [];
        for (let i = 0; i < 50; i++) {
            this.particles.push({
                x: Math.random() * this.width,
                y: Math.random() * this.height,
                size: Math.random() * 2 + 0.5,
                alpha: Math.random() * 0.3 + 0.1
            });
        }
    }
    
    createRipple(e) {
        const rect = this.canvas.getBoundingClientRect();
        const x = e.clientX - rect.left;
        const y = e.clientY - rect.top;
        
        this.ripples.push({
            x: x,
            y: y,
            radius: 0,
            maxRadius: Math.max(this.width, this.height) * 0.5,
            alpha: 0.5
        });
    }
    
    drawRipple(ripple) {
        this.ctx.beginPath();
        this.ctx.arc(ripple.x, ripple.y, ripple.radius, 0, Math.PI * 2);
        this.ctx.strokeStyle = `rgba(255, 255, 255, ${ripple.alpha})`;
        this.ctx.lineWidth = 3;
        this.ctx.stroke();
        
        // Inner circle
        this.ctx.beginPath();
        this.ctx.arc(ripple.x, ripple.y, ripple.radius * 0.7, 0, Math.PI * 2);
        this.ctx.strokeStyle = `rgba(0, 255, 255, ${ripple.alpha * 0.5})`;
        this.ctx.lineWidth = 2;
        this.ctx.stroke();
    }
    
    updateRipples() {
        for (let i = this.ripples.length - 1; i >= 0; i--) {
            const ripple = this.ripples[i];
            ripple.radius += 5;
            ripple.alpha *= 0.98;
            
            if (ripple.radius > ripple.maxRadius || ripple.alpha < 0.01) {
                this.ripples.splice(i, 1);
            }
        }
    }
    
    drawBackground() {
        // Dark gradient background
        const gradient = this.ctx.createLinearGradient(0, 0, this.width, this.height);
        gradient.addColorStop(0, '#0a0a0a');
        gradient.addColorStop(1, '#1a1a1a');
        this.ctx.fillStyle = gradient;
        this.ctx.fillRect(0, 0, this.width, this.height);
        
        // Draw static particles
        this.particles.forEach(particle => {
            this.ctx.fillStyle = `rgba(255, 255, 255, ${particle.alpha})`;
            this.ctx.beginPath();
            this.ctx.arc(particle.x, particle.y, particle.size, 0, Math.PI * 2);
            this.ctx.fill();
        });
    }
    
    animate() {
        this.ctx.clearRect(0, 0, this.width, this.height);
        
        this.drawBackground();
        this.updateRipples();
        
        this.ripples.forEach(ripple => this.drawRipple(ripple));
        
        requestAnimationFrame(() => this.animate());
    }
}

// Typewriter effect for hero text
window.addEventListener('load', () => {
    const heroText = document.querySelector('.hero-content h1');
    if (heroText) {
        const text = heroText.textContent;
        heroText.textContent = '';
        let i = 0;
        
        function typeWriter() {
            if (i < text.length) {
                heroText.textContent += text.charAt(i);
                i++;
                setTimeout(typeWriter, 100);
            }
        }
        
        setTimeout(typeWriter, 1000); // Start after 1 second
    }
    
    new WaterRipple('waterCanvas');
    new WaterRipple('aboutCanvas');
    
    // Initialize floating particles for gallery
    initFloatingParticles();
});

// Floating particles for gallery background
function initFloatingParticles() {
    const gallery = document.querySelector('.gallery');
    if (!gallery) return;
    
    for (let i = 0; i < 20; i++) {
        const particle = document.createElement('div');
        particle.className = 'floating-particle';
        particle.style.left = Math.random() * 100 + '%';
        particle.style.top = Math.random() * 100 + '%';
        particle.style.animationDelay = Math.random() * 10 + 's';
        particle.style.animationDuration = (Math.random() * 10 + 10) + 's';
        gallery.appendChild(particle);
    }
}

// Smooth scroll for navigation
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function (e) {
        e.preventDefault();
        const target = document.querySelector(this.getAttribute('href'));
        if (target) {
            target.scrollIntoView({
                behavior: 'smooth',
                block: 'start'
            });
        }
    });
});

// Parallax effect on scroll
window.addEventListener('scroll', throttle(() => {
    const scrolled = window.pageYOffset;
    const hero = document.querySelector('.hero');
    const aboutHero = document.querySelector('.about-hero');
    
    if (hero) {
        hero.style.transform = `translateY(${scrolled * 0.5}px)`;
    }
    if (aboutHero) {
        aboutHero.style.transform = `translateY(${scrolled * 0.3}px)`;
    }
}, 16));

// Mouse move effect on cards
document.querySelectorAll('.feature-card').forEach(card => {
    card.addEventListener('mousemove', (e) => {
        const rect = card.getBoundingClientRect();
        const x = e.clientX - rect.left;
        const y = e.clientY - rect.top;
        
        const centerX = rect.width / 2;
        const centerY = rect.height / 2;
        
        const angleX = (y - centerY) / 20;
        const angleY = (centerX - x) / 20;
        
        card.style.transform = `perspective(1000px) rotateX(${angleX}deg) rotateY(${angleY}deg)`;
    });
    
    card.addEventListener('mouseleave', () => {
        card.style.transform = 'perspective(1000px) rotateX(0) rotateY(0)';
    });
    
    card.addEventListener('focus', () => {
        card.style.transform = 'perspective(1000px) rotateX(0) rotateY(0)';
    });
    
    card.addEventListener('blur', () => {
        card.style.transform = 'perspective(1000px) rotateX(0) rotateY(0)';
    });
});

// Enhanced hover effect for gallery items
document.querySelectorAll('.gallery-item').forEach(item => {
    const img = item.querySelector('img');
    if (img) {
        img.addEventListener('load', () => {
            img.parentElement.classList.add('loaded');
        });
        
        // Fallback for cached images
        if (img.complete) {
            img.parentElement.classList.add('loaded');
        }
    }
    
    item.addEventListener('click', () => {
        const imageSrc = item.dataset.image;
        const title = item.querySelector('.gallery-text h3').textContent;
        const description = item.querySelector('.gallery-text p').textContent;
        
        openLightbox(imageSrc, title, description);
    });
    
    item.addEventListener('mousemove', (e) => {
        const rect = item.getBoundingClientRect();
        const x = e.clientX - rect.left;
        const y = e.clientY - rect.top;
        
        const centerX = rect.width / 2;
        const centerY = rect.height / 2;
        
        const rotateX = (y - centerY) / 8;
        const rotateY = (centerX - x) / 8;
        
        item.style.transform = `perspective(1000px) rotateX(${rotateX}deg) rotateY(${rotateY}deg) translateY(-15px) scale(1.03)`;
    });
    
    item.addEventListener('mouseleave', () => {
        item.style.transform = 'perspective(1000px) rotateX(0) rotateY(0) translateY(0) scale(1)';
    });
});

// Lightbox functionality
function openLightbox(imageSrc, title, description) {
    const lightbox = document.getElementById('lightbox');
    const lightboxImage = document.getElementById('lightbox-image');
    const lightboxTitle = document.getElementById('lightbox-title');
    const lightboxDescription = document.getElementById('lightbox-description');
    
    lightboxImage.src = imageSrc;
    lightboxTitle.textContent = title;
    lightboxDescription.textContent = description;
    
    lightbox.classList.add('active');
    
    // Close lightbox on click outside or close button
    const closeHandler = (e) => {
        if (e.target === lightbox || e.target.classList.contains('lightbox-close')) {
            closeLightbox();
            lightbox.removeEventListener('click', closeHandler);
        }
    };
    lightbox.addEventListener('click', closeHandler);
    
    // Close on escape key
    const handleEscape = (e) => {
        if (e.key === 'Escape') {
            closeLightbox();
            document.removeEventListener('keydown', handleEscape);
        }
    };
    document.addEventListener('keydown', handleEscape);
}

function closeLightbox() {
    const lightbox = document.getElementById('lightbox');
    lightbox.classList.remove('active');
}

// Text reveal on scroll
const observerOptions = {
    threshold: 0.1,
    rootMargin: '0px 0px -50px 0px'
};

const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            entry.target.style.opacity = '1';
            entry.target.style.transform = 'translateY(0)';
        }
    });
}, observerOptions);

document.querySelectorAll('.feature-card, .profile-text, .section-title, .gallery-item').forEach(el => {
    el.style.opacity = '0';
    el.style.transform = 'translateY(20px)';
    el.style.transition = 'opacity 0.6s ease, transform 0.6s ease';
    observer.observe(el);
});

// Dynamic background color on scroll
window.addEventListener('scroll', throttle(() => {
    const scrollPosition = window.scrollY;
    const maxScroll = document.body.scrollHeight - window.innerHeight;
    const scrollPercentage = scrollPosition / maxScroll;
    
    // Change accent color slightly based on scroll
    const hue1 = 180 + (scrollPercentage * 60); // cyan to something
    const hue2 = 300 + (scrollPercentage * 60); // magenta to something
    
    document.documentElement.style.setProperty('--accent', `hsl(${hue1}, 100%, 50%)`);
    document.documentElement.style.setProperty('--accent-secondary', `hsl(${hue2}, 100%, 50%)`);
}, 16));

// Custom Cursor Effects
const cursor = document.querySelector('.cursor');
const mouseFollower = document.querySelector('.mouse-follower');
let mouseX = 0;
let mouseY = 0;
let cursorX = 0;
let cursorY = 0;
let followerX = 0;
let followerY = 0;
let trailElements = [];
let lastRippleTime = 0;

document.addEventListener('mousemove', (e) => {
    mouseX = e.clientX;
    mouseY = e.clientY;
    
    // Create water ripple effect
    const currentTime = Date.now();
    if (currentTime - lastRippleTime > 200) { // Limit ripple frequency
        createWaterRipple(mouseX, mouseY);
        lastRippleTime = currentTime;
    }
    
    // Create trail particle
    if (Math.random() > 0.8) {
        const trail = document.createElement('div');
        trail.className = 'cursor-trail';
        trail.style.left = mouseX + 'px';
        trail.style.top = mouseY + 'px';
        document.body.appendChild(trail);
        
        trailElements.push(trail);
        
        setTimeout(() => {
            if (trail.parentNode) {
                trail.parentNode.removeChild(trail);
            }
            trailElements = trailElements.filter(t => t !== trail);
        }, 500);
    }
    
    // Create water drop occasionally
    if (Math.random() > 0.95) {
        createWaterDrop(mouseX, mouseY);
    }
});

function createWaterRipple(x, y) {
    const ripple = document.createElement('div');
    ripple.className = 'water-ripple';
    ripple.style.left = x + 'px';
    ripple.style.top = y + 'px';
    document.body.appendChild(ripple);
    
    setTimeout(() => {
        if (ripple.parentNode) {
            ripple.parentNode.removeChild(ripple);
        }
    }, 1000);
}

function createWaterDrop(x, y) {
    const drop = document.createElement('div');
    drop.className = 'water-drop';
    drop.style.left = x + 'px';
    drop.style.top = y + 'px';
    document.body.appendChild(drop);
    
    setTimeout(() => {
        if (drop.parentNode) {
            drop.parentNode.removeChild(drop);
        }
    }, 2000);
}

function updateCursor() {
    const dx = mouseX - cursorX;
    const dy = mouseY - cursorY;
    
    cursorX += dx * 0.15;
    cursorY += dy * 0.15;
    
    cursor.style.left = cursorX + 'px';
    cursor.style.top = cursorY + 'px';
    
    // Update mouse follower with delay
    const fdx = mouseX - followerX;
    const fdy = mouseY - followerY;
    
    followerX += fdx * 0.05;
    followerY += fdy * 0.05;
    
    mouseFollower.style.left = followerX + 'px';
    mouseFollower.style.top = followerY + 'px';
    
    requestAnimationFrame(updateCursor);
}

updateCursor();

// Cursor hover effects
document.querySelectorAll('a, button, .gallery-item, .feature-card, .btn').forEach(el => {
    el.addEventListener('mouseenter', () => {
        cursor.classList.add('hover');
        mouseFollower.classList.add('active');
    });
    
    el.addEventListener('mouseleave', () => {
        cursor.classList.remove('hover');
        mouseFollower.classList.remove('active');
    });
});

// Cursor click effect
document.addEventListener('mousedown', (e) => {
    cursor.classList.add('click');
    
    // Create multiple water ripples on click
    for (let i = 0; i < 3; i++) {
        setTimeout(() => {
            createWaterRipple(mouseX + (Math.random() - 0.5) * 20, mouseY + (Math.random() - 0.5) * 20);
        }, i * 100);
    }
    
    // Create water drops on click
    for (let i = 0; i < 5; i++) {
        setTimeout(() => {
            createWaterDrop(mouseX + (Math.random() - 0.5) * 30, mouseY + (Math.random() - 0.5) * 30);
        }, i * 50);
    }
});

document.addEventListener('mouseup', () => {
    cursor.classList.remove('click');
});