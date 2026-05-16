/* ==================== MAIN JAVASCRIPT ====================*/

// ==================== CURSOR ANIMATION ====================
const cursor = document.getElementById('cursor');
const cursorFollower = document.getElementById('cursorFollower');

let mouseX = 0, mouseY = 0;
let followerX = 0, followerY = 0;

document.addEventListener('mousemove', (e) => {
  mouseX = e.clientX;
  mouseY = e.clientY;
  cursor.style.left = mouseX + 'px';
  cursor.style.top = mouseY + 'px';
});

// Smooth follower with RAF
function animateFollower() {
  followerX += (mouseX - followerX) * 0.12;
  followerY += (mouseY - followerY) * 0.12;
  cursorFollower.style.left = followerX + 'px';
  cursorFollower.style.top = followerY + 'px';
  requestAnimationFrame(animateFollower);
}
animateFollower();

document.addEventListener('mouseleave', () => {
  cursor.style.opacity = '0';
  cursorFollower.style.opacity = '0';
});

document.addEventListener('mouseenter', () => {
  cursor.style.opacity = '1';
  cursorFollower.style.opacity = '1';
});

// Hover effect on interactive elements
document.querySelectorAll('a, button, input, textarea, .project-card, .skill-card').forEach(el => {
  el.addEventListener('mouseenter', () => {
    cursor.classList.add('hover');
    cursorFollower.classList.add('hover');
  });
  el.addEventListener('mouseleave', () => {
    cursor.classList.remove('hover');
    cursorFollower.classList.remove('hover');
  });
});

// ==================== NAVIGATION MENU ====================
const hamburger = document.querySelector('.hamburger');
const navMenu = document.querySelector('.nav-menu');
const navLinks = document.querySelectorAll('.nav-link');

hamburger.addEventListener('click', () => {
  hamburger.classList.toggle('active');
  navMenu.classList.toggle('active');
});

// Close menu when link is clicked
navLinks.forEach(link => {
  link.addEventListener('click', () => {
    hamburger.classList.remove('active');
    navMenu.classList.remove('active');
  });
});

// ==================== NAVBAR SCROLL EFFECT ====================
const navbar = document.querySelector('.navbar');
window.addEventListener('scroll', () => {
  if (window.scrollY > 50) {
    navbar.classList.add('scrolled');
  } else {
    navbar.classList.remove('scrolled');
  }
});

// ==================== ACTIVE NAV LINK ====================
const sections = document.querySelectorAll('section');

window.addEventListener('scroll', () => {
  let current = '';
  sections.forEach(section => {
    const sectionTop = section.offsetTop;
    const sectionHeight = section.clientHeight;
    if (pageYOffset >= sectionTop - 200) {
      current = section.getAttribute('id');
    }
  });

  navLinks.forEach(link => {
    link.classList.remove('active');
    if (link.getAttribute('href').slice(1) === current) {
      link.classList.add('active');
    }
  });
});

// ==================== SMOOTH SCROLL ====================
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

// ==================== SCROLL TO TOP BUTTON ====================
const scrollToTopBtn = document.getElementById('scrollToTop');

window.addEventListener('scroll', () => {
  if (window.pageYOffset > 300) {
    scrollToTopBtn.classList.add('show');
  } else {
    scrollToTopBtn.classList.remove('show');
  }
});

scrollToTopBtn.addEventListener('click', () => {
  window.scrollTo({
    top: 0,
    behavior: 'smooth'
  });
});

// ==================== TYPING ANIMATION ====================
const typingText = document.querySelector('.typing-text');
const words = [
  'Flutter Developer',
  'Mobile App Expert',
  'UI/UX Enthusiast',
  'Firebase Specialist',
  'Problem Solver'
];

let wordIndex = 0;
let letterIndex = 0;
let currentWord = '';
let isDeleting = false;

function type() {
  if (wordIndex === words.length) {
    wordIndex = 0;
  }

  currentWord = words[wordIndex];

  if (isDeleting) {
    typingText.textContent = currentWord.substring(0, letterIndex - 1);
    letterIndex--;
  } else {
    typingText.textContent = currentWord.substring(0, letterIndex + 1);
    letterIndex++;
  }

  let typeSpeed = 100;

  if (isDeleting) {
    typeSpeed /= 2;
  }

  if (!isDeleting && letterIndex === currentWord.length) {
    isDeleting = true;
    typeSpeed = 2000;
  } else if (isDeleting && letterIndex === 0) {
    isDeleting = false;
    wordIndex++;
    typeSpeed = 500;
  }

  setTimeout(type, typeSpeed);
}

type();

// ==================== STAR ANIMATION ====================
function createStars() {
  const starsContainer = document.querySelector('.stars');
  const starCount = 50;

  for (let i = 0; i < starCount; i++) {
    const star = document.createElement('div');
    star.className = 'star';
    star.style.left = Math.random() * 100 + '%';
    star.style.top = Math.random() * 100 + '%';
    star.style.animationDelay = Math.random() * 3 + 's';
    starsContainer.appendChild(star);
  }
}

createStars();

// ==================== STATS ANIMATION ====================
function animateStats() {
  const statNumbers = document.querySelectorAll('.stat-number');

  const options = {
    threshold: 0.5,
    rootMargin: '0px'
  };

  const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting && !entry.target.classList.contains('animated')) {
        const target = entry.target;
        const targetNumber = parseInt(target.getAttribute('data-target'));

        animateValue(target, 0, targetNumber, 1500);
        target.classList.add('animated');
      }
    });
  }, options);

  statNumbers.forEach(stat => observer.observe(stat));
}

function animateValue(element, start, end, duration) {
  let startTimestamp = null;
  const step = (timestamp) => {
    if (!startTimestamp) startTimestamp = timestamp;
    const progress = Math.min((timestamp - startTimestamp) / duration, 1);
    const value = Math.floor(progress * (end - start) + start);
    element.textContent = value + '+';
    if (progress < 1) {
      window.requestAnimationFrame(step);
    }
  };
  window.requestAnimationFrame(step);
}

// ==================== INIT AOS ====================
function initAOS() {
  AOS.init({
    duration: 800,
    easing: 'ease-in-out',
    once: true,
    offset: 100
  });
}

// ==================== PROJECT FILTER ====================
function setupProjectFilter() {
  const filterBtns = document.querySelectorAll('.filter-btn');
  const projectCards = document.querySelectorAll('.project-card');

  filterBtns.forEach(btn => {
    btn.addEventListener('click', () => {
      // Remove active class from all buttons
      filterBtns.forEach(b => b.classList.remove('active'));
      btn.classList.add('active');

      const filterValue = btn.getAttribute('data-filter');

      projectCards.forEach(card => {
        const cardFilter = card.getAttribute('data-filter');
        if (filterValue === 'all' || filterValue === cardFilter) {
          card.style.display = '';
          setTimeout(() => {
            card.style.opacity = '1';
          }, 10);
        } else {
          card.style.opacity = '0';
          card.style.display = 'none';
        }
      });
    });
  });
}

// ==================== SCROLL ANIMATIONS ====================
function setupScrollAnimations() {
  const observerOptions = {
    threshold: 0.1,
    rootMargin: '0px 0px -100px 0px'
  };

  const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.style.opacity = '1';
        entry.target.style.transform = 'translateY(0)';
      }
    });
  }, observerOptions);

  const elements = document.querySelectorAll('[data-aos]');
  elements.forEach(el => observer.observe(el));
}

// ==================== GSAP ANIMATIONS ====================
function initGSAPAnimations() {
  gsap.registerPlugin(ScrollTrigger);

  // Animate section titles
  gsap.utils.toArray('.section-title').forEach(title => {
    gsap.from(title, {
      scrollTrigger: {
        trigger: title,
        start: 'top center+=100',
        end: 'center center',
        toggleActions: 'play none none none'
      },
      duration: 1,
      y: 50,
      opacity: 0,
      ease: 'power2.out'
    });
  });

  // Animate skill cards
  gsap.utils.toArray('.skill-card').forEach((card, index) => {
    gsap.from(card, {
      scrollTrigger: {
        trigger: card,
        start: 'top bottom',
        toggleActions: 'play none none none'
      },
      duration: 0.8,
      delay: index * 0.1,
      y: 100,
      opacity: 0,
      ease: 'power2.out'
    });
  });

  // Animate project cards
  gsap.utils.toArray('.project-card').forEach((card, index) => {
    gsap.from(card, {
      scrollTrigger: {
        trigger: card,
        start: 'top bottom',
        toggleActions: 'play none none none'
      },
      duration: 0.8,
      delay: index * 0.1,
      y: 100,
      opacity: 0,
      ease: 'power2.out'
    });
  });

  // Animate timeline items
  gsap.utils.toArray('.timeline-card').forEach((card, index) => {
    gsap.from(card, {
      scrollTrigger: {
        trigger: card,
        start: 'top center+=100',
        toggleActions: 'play none none none'
      },
      duration: 0.8,
      x: index % 2 === 0 ? -50 : 50,
      opacity: 0,
      ease: 'power2.out'
    });
  });
}

// ==================== PARALLAX EFFECT ====================
function setupParallax() {
  const parallaxElements = document.querySelectorAll('[data-parallax]');

  window.addEventListener('scroll', () => {
    parallaxElements.forEach(el => {
      const scrollPosition = window.pageYOffset;
      const elementOffset = el.offsetTop;
      const distance = scrollPosition - elementOffset;
      const yPos = distance * 0.5;

      el.style.transform = `translateY(${yPos}px)`;
    });
  });
}

// ==================== FETCH PORTFOLIO DATA ====================
async function loadPortfolioData() {
  try {
    const response = await fetch('http://localhost:5000/api/portfolio-data');
    const data = await response.json();
    console.log('Portfolio data loaded:', data);
  } catch (error) {
    console.log('Portfolio data fetch skipped (backend not running)');
  }
}

// ==================== SCROLL PROGRESS BAR ====================
function updateScrollProgress() {
  const totalHeight = document.documentElement.scrollHeight - window.innerHeight;
  const progress = totalHeight > 0 ? (window.scrollY / totalHeight) * 100 : 0;
  document.documentElement.style.setProperty('--scroll-progress', progress + '%');
}

window.addEventListener('scroll', updateScrollProgress, { passive: true });
updateScrollProgress();
document.addEventListener('DOMContentLoaded', () => {
  // Initialize animations
  initAOS();
  setupProjectFilter();
  setupScrollAnimations();
  initGSAPAnimations();
  setupParallax();
  animateStats();
  loadPortfolioData();

  // Fade out loader
  const loader = document.getElementById('loader');
  setTimeout(() => {
    loader.classList.add('hidden');
  }, 2400);

  // Log initialization
  console.log('✅ Portfolio initialized successfully');
});

// ==================== WINDOW RESIZE HANDLER ====================
let resizeTimer;
window.addEventListener('resize', () => {
  clearTimeout(resizeTimer);
  resizeTimer = setTimeout(() => {
    ScrollTrigger.refresh();
  }, 250);
});

// ==================== UTILITY: Debounce ====================
function debounce(func, wait) {
  let timeout;
  return function executedFunction(...args) {
    const later = () => {
      clearTimeout(timeout);
      func(...args);
    };
    clearTimeout(timeout);
    timeout = setTimeout(later, wait);
  };
}

// ==================== UTILITY: Throttle ====================
function throttle(func, limit) {
  let inThrottle;
  return function (...args) {
    if (!inThrottle) {
      func.apply(this, args);
      inThrottle = true;
      setTimeout(() => inThrottle = false, limit);
    }
  };
}

// Log performance
console.log('Main JS loaded - Portfolio ready! 🚀');
