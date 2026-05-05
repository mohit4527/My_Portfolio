/* ==================== ADVANCED ANIMATIONS ====================*/

// ==================== REVEAL TEXT ON SCROLL ====================
class RevealText {
  constructor() {
    this.elements = document.querySelectorAll('[data-reveal]');
    this.init();
  }

  init() {
    const options = {
      threshold: 0.1,
      rootMargin: '0px 0px -100px 0px'
    };

    const observer = new IntersectionObserver((entries) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          this.revealText(entry.target);
          observer.unobserve(entry.target);
        }
      });
    }, options);

    this.elements.forEach(el => observer.observe(el));
  }

  revealText(element) {
    const text = element.textContent;
    const duration = element.getAttribute('data-duration') || 0.05;

    element.textContent = '';
    const chars = text.split('');

    chars.forEach((char, index) => {
      const span = document.createElement('span');
      span.textContent = char;
      span.style.opacity = '0';
      span.style.animation = `slideInUp 0.5s ease-out ${index * duration}s forwards`;
      element.appendChild(span);
    });
  }
}

// Initialize on load
if (document.readyState === 'loading') {
  document.addEventListener('DOMContentLoaded', () => {
    new RevealText();
  });
} else {
  new RevealText();
}

// ==================== GRADIENT ANIMATION ====================
class GradientAnimation {
  constructor(element) {
    this.element = element;
    this.angle = 0;
    this.animate();
  }

  animate() {
    this.angle += 1;
    const gradient = `linear-gradient(${this.angle}deg, #6366f1, #a855f7, #ec4899, #6366f1)`;
    this.element.style.background = gradient;
    
    requestAnimationFrame(() => this.animate());
  }
}

// ==================== MAGNETIC CURSOR EFFECT ====================
class MagneticCursor {
  constructor(selector) {
    this.elements = document.querySelectorAll(selector);
    this.init();
  }

  init() {
    this.elements.forEach(el => {
      el.addEventListener('mousemove', (e) => this.handleMouseMove(e, el));
      el.addEventListener('mouseleave', (e) => this.handleMouseLeave(e, el));
    });
  }

  handleMouseMove(e, el) {
    const rect = el.getBoundingClientRect();
    const centerX = rect.width / 2;
    const centerY = rect.height / 2;
    const mouseX = e.clientX - rect.left - centerX;
    const mouseY = e.clientY - rect.top - centerY;

    const distance = Math.sqrt(mouseX * mouseX + mouseY * mouseY);
    const maxDistance = 50;

    if (distance < maxDistance) {
      const angle = Math.atan2(mouseY, mouseX);
      const forceX = Math.cos(angle) * (maxDistance - distance);
      const forceY = Math.sin(angle) * (maxDistance - distance);

      el.style.transform = `translate(${forceX * 0.3}px, ${forceY * 0.3}px)`;
    }
  }

  handleMouseLeave(e, el) {
    el.style.transform = 'translate(0, 0)';
  }
}

// Initialize magnetic cursor on buttons
new MagneticCursor('.btn, .social-card, .skill-card');

// ==================== BACKGROUND ANIMATION ====================
class BackgroundAnimation {
  constructor(canvasId) {
    this.canvas = document.getElementById(canvasId);
    if (!this.canvas) return;

    this.ctx = this.canvas.getContext('2d');
    this.particles = [];
    this.particleCount = 50;
    
    this.resizeCanvas();
    this.createParticles();
    this.animate();

    window.addEventListener('resize', () => this.resizeCanvas());
  }

  resizeCanvas() {
    this.canvas.width = window.innerWidth;
    this.canvas.height = window.innerHeight;
  }

  createParticles() {
    this.particles = [];
    for (let i = 0; i < this.particleCount; i++) {
      this.particles.push({
        x: Math.random() * this.canvas.width,
        y: Math.random() * this.canvas.height,
        vx: (Math.random() - 0.5) * 0.5,
        vy: (Math.random() - 0.5) * 0.5,
        radius: Math.random() * 2 + 1,
        opacity: Math.random() * 0.5 + 0.2
      });
    }
  }

  animate() {
    this.ctx.clearRect(0, 0, this.canvas.width, this.canvas.height);
    this.ctx.fillStyle = 'rgba(99, 102, 241, 0.1)';

    this.particles.forEach((particle, index) => {
      // Update position
      particle.x += particle.vx;
      particle.y += particle.vy;

      // Bounce off edges
      if (particle.x < 0 || particle.x > this.canvas.width) particle.vx *= -1;
      if (particle.y < 0 || particle.y > this.canvas.height) particle.vy *= -1;

      // Draw particle
      this.ctx.fillStyle = `rgba(99, 102, 241, ${particle.opacity})`;
      this.ctx.beginPath();
      this.ctx.arc(particle.x, particle.y, particle.radius, 0, Math.PI * 2);
      this.ctx.fill();

      // Draw connections
      for (let j = index + 1; j < this.particles.length; j++) {
        const other = this.particles[j];
        const dx = particle.x - other.x;
        const dy = particle.y - other.y;
        const distance = Math.sqrt(dx * dx + dy * dy);

        if (distance < 100) {
          this.ctx.strokeStyle = `rgba(99, 102, 241, ${0.1 * (1 - distance / 100)})`;
          this.ctx.beginPath();
          this.ctx.moveTo(particle.x, particle.y);
          this.ctx.lineTo(other.x, other.y);
          this.ctx.stroke();
        }
      }
    });

    requestAnimationFrame(() => this.animate());
  }
}

// ==================== SCROLL PROGRESS BAR ====================
class ScrollProgressBar {
  constructor() {
    this.progressBar = document.querySelector('.scroll-progress');
    if (!this.progressBar) {
      this.createProgressBar();
    }
    this.init();
  }

  createProgressBar() {
    this.progressBar = document.createElement('div');
    this.progressBar.className = 'scroll-progress';
    this.progressBar.style.cssText = `
      position: fixed;
      top: 0;
      left: 0;
      height: 3px;
      background: linear-gradient(90deg, #6366f1, #a855f7, #ec4899);
      z-index: 9999;
      transition: width 0.1s ease;
    `;
    document.body.appendChild(this.progressBar);
  }

  init() {
    window.addEventListener('scroll', () => this.updateProgress());
  }

  updateProgress() {
    const totalHeight = document.documentElement.scrollHeight - window.innerHeight;
    const progress = (window.scrollY / totalHeight) * 100;
    this.progressBar.style.width = progress + '%';
  }
}

new ScrollProgressBar();

// ==================== BUTTON RIPPLE EFFECT ====================
class RippleEffect {
  constructor(selector) {
    this.elements = document.querySelectorAll(selector);
    this.init();
  }

  init() {
    this.elements.forEach(el => {
      el.addEventListener('click', (e) => this.createRipple(e, el));
    });
  }

  createRipple(event, element) {
    const rect = element.getBoundingClientRect();
    const size = Math.max(rect.width, rect.height);
    const x = event.clientX - rect.left - size / 2;
    const y = event.clientY - rect.top - size / 2;

    const ripple = document.createElement('span');
    ripple.style.cssText = `
      position: absolute;
      width: ${size}px;
      height: ${size}px;
      background: rgba(255, 255, 255, 0.5);
      border-radius: 50%;
      transform: scale(0);
      animation: ripple-animation 0.6s ease-out;
      pointer-events: none;
      left: ${x}px;
      top: ${y}px;
    `;

    element.style.position = 'relative';
    element.style.overflow = 'hidden';
    element.appendChild(ripple);

    setTimeout(() => ripple.remove(), 600);
  }
}

// Add ripple effect to buttons
new RippleEffect('.btn');

// ==================== FLOATING ANIMATION ====================
class FloatingAnimation {
  constructor(selector) {
    this.elements = document.querySelectorAll(selector);
    this.animate();
  }

  animate() {
    this.elements.forEach((el, index) => {
      const duration = 3 + (index % 2) * 1;
      el.style.animation = `float ${duration}s ease-in-out infinite`;
      el.style.animationDelay = (index * 0.2) + 's';
    });
  }
}

new FloatingAnimation('[data-float]');

// ==================== TEXT SHADOW ANIMATION ====================
function createTextShadowEffect() {
  const titles = document.querySelectorAll('h1, h2, h3, .section-title');
  
  titles.forEach(title => {
    title.addEventListener('mousemove', (e) => {
      const rect = title.getBoundingClientRect();
      const x = e.clientX - rect.left;
      const y = e.clientY - rect.top;

      const shadowX = (x - rect.width / 2) * 0.1;
      const shadowY = (y - rect.height / 2) * 0.1;

      title.style.textShadow = `${shadowX}px ${shadowY}px 20px rgba(99, 102, 241, 0.5)`;
    });

    title.addEventListener('mouseleave', () => {
      title.style.textShadow = 'none';
    });
  });
}

createTextShadowEffect();

// ==================== LAZY LOAD IMAGES ====================
class LazyLoadImages {
  constructor() {
    if ('IntersectionObserver' in window) {
      this.init();
    }
  }

  init() {
    const imageObserver = new IntersectionObserver((entries, observer) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          const img = entry.target;
          img.src = img.dataset.src;
          img.classList.add('loaded');
          observer.unobserve(img);
        }
      });
    });

    document.querySelectorAll('img[data-src]').forEach(img => imageObserver.observe(img));
  }
}

new LazyLoadImages();

// ==================== TOOLTIP SYSTEM ====================
class Tooltip {
  constructor(selector, options = {}) {
    this.elements = document.querySelectorAll(selector);
    this.options = {
      delay: options.delay || 200,
      position: options.position || 'top',
      ...options
    };
    this.init();
  }

  init() {
    this.elements.forEach(el => {
      el.addEventListener('mouseenter', (e) => this.show(e, el));
      el.addEventListener('mouseleave', (e) => this.hide(el));
    });
  }

  show(event, element) {
    if (!element.getAttribute('title') && !element.getAttribute('data-tooltip')) return;

    const text = element.getAttribute('data-tooltip') || element.getAttribute('title');
    element.removeAttribute('title');

    const tooltip = document.createElement('div');
    tooltip.className = 'tooltip';
    tooltip.textContent = text;
    tooltip.style.cssText = `
      position: absolute;
      background: rgba(0, 0, 0, 0.9);
      color: white;
      padding: 8px 12px;
      border-radius: 4px;
      font-size: 12px;
      white-space: nowrap;
      z-index: 1000;
      pointer-events: none;
      animation: slideInUp 0.3s ease-out;
    `;

    document.body.appendChild(tooltip);

    const rect = element.getBoundingClientRect();
    const tooltipRect = tooltip.getBoundingClientRect();

    let top, left;
    switch (this.options.position) {
      case 'top':
        top = rect.top - tooltipRect.height - 10;
        left = rect.left + rect.width / 2 - tooltipRect.width / 2;
        break;
      case 'bottom':
        top = rect.bottom + 10;
        left = rect.left + rect.width / 2 - tooltipRect.width / 2;
        break;
      case 'left':
        top = rect.top + rect.height / 2 - tooltipRect.height / 2;
        left = rect.left - tooltipRect.width - 10;
        break;
      case 'right':
        top = rect.top + rect.height / 2 - tooltipRect.height / 2;
        left = rect.right + 10;
        break;
    }

    tooltip.style.top = top + 'px';
    tooltip.style.left = left + 'px';

    element.tooltip = tooltip;
  }

  hide(element) {
    if (element.tooltip) {
      element.tooltip.style.animation = 'fadeOut 0.3s ease-out forwards';
      setTimeout(() => element.tooltip.remove(), 300);
    }
  }
}

// Initialize tooltips for links and icons
new Tooltip('[title], [data-tooltip]');

console.log('✅ Advanced animations loaded');
