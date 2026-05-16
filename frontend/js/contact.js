/* ==================== CONTACT FORM HANDLING ====================*/

class ContactForm {
  constructor() {
    this.form = document.getElementById('contactForm');
    // Update this URL to your deployed backend (e.g., https://portfolio-api-production.railway.app/api/contact)
    this.apiUrl = 'https://myportfolio-production-bfed.up.railway.app/api/contact';
    this.init();
  }

  init() {
    if (!this.form) {
      console.log('Contact form not found - skipping initialization');
      return;
    }

    this.form.addEventListener('submit', (e) => this.handleSubmit(e));
    this.setupFormValidation();
  }

  // ==================== FORM VALIDATION ====================
  setupFormValidation() {
    const inputs = this.form.querySelectorAll('input, textarea');

    inputs.forEach(input => {
      input.addEventListener('blur', () => this.validateField(input));
      input.addEventListener('focus', () => this.clearFieldError(input));
    });
  }

  validateField(field) {
    const value = field.value.trim();
    const type = field.type;
    const id = field.id;
    let isValid = true;

    // Required field check
    if (!value) {
      isValid = false;
      this.showFieldError(field, 'This field is required');
      return;
    }

    // Email validation
    if (type === 'email') {
      const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
      if (!emailRegex.test(value)) {
        isValid = false;
        this.showFieldError(field, 'Please enter a valid email address');
        return;
      }
    }

    // Name validation (minimum 2 characters)
    if (id === 'name' && value.length < 2) {
      isValid = false;
      this.showFieldError(field, 'Name must be at least 2 characters');
      return;
    }

    // Subject validation (minimum 3 characters)
    if (id === 'subject' && value.length < 3) {
      isValid = false;
      this.showFieldError(field, 'Subject must be at least 3 characters');
      return;
    }

    // Message validation (minimum 10 characters)
    if (id === 'message' && value.length < 10) {
      isValid = false;
      this.showFieldError(field, 'Message must be at least 10 characters');
      return;
    }

    if (isValid) {
      this.clearFieldError(field);
    }

    return isValid;
  }

  validateForm() {
    const inputs = this.form.querySelectorAll('input, textarea');
    let isFormValid = true;

    inputs.forEach(input => {
      if (!this.validateField(input)) {
        isFormValid = false;
      }
    });

    return isFormValid;
  }

  showFieldError(field, message) {
    const formGroup = field.closest('.form-group');
    const errorElement = formGroup.querySelector('.form-error');

    formGroup.classList.add('error');
    errorElement.textContent = message;
  }

  clearFieldError(field) {
    const formGroup = field.closest('.form-group');
    const errorElement = formGroup.querySelector('.form-error');

    formGroup.classList.remove('error');
    errorElement.textContent = '';
  }

  // ==================== FORM SUBMISSION ====================
  async handleSubmit(e) {
    e.preventDefault();

    // Validate form
    if (!this.validateForm()) {
      this.showMessage('Please fix the errors above', 'error');
      return;
    }

    // Get form data
    const formData = {
      name: document.getElementById('name').value.trim(),
      email: document.getElementById('email').value.trim(),
      subject: document.getElementById('subject').value.trim(),
      message: document.getElementById('message').value.trim()
    };

    // Show loading state
    const submitBtn = this.form.querySelector('.btn-submit');
    submitBtn.classList.add('loading');
    submitBtn.disabled = true;

    try {
      const response = await fetch(this.apiUrl, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json'
        },
        body: JSON.stringify(formData)
      });

      const result = await response.json();

      if (response.ok && result.success) {
        this.showMessage(result.message || 'Message sent successfully!', 'success');
        this.form.reset();
        this.clearAllErrors();

        // Animate success
        this.animateSuccess(submitBtn);
      } else {
        this.showMessage(result.message || 'Failed to send message. Please try again.', 'error');
      }
    } catch (error) {
      console.error('Error:', error);
      this.showMessage(
        'Network error: Make sure the backend server is running on http://localhost:5000',
        'error'
      );
    } finally {
      submitBtn.classList.remove('loading');
      submitBtn.disabled = false;
    }
  }

  showMessage(message, type) {
    const messageElement = document.getElementById('formMessage');
    messageElement.textContent = message;
    messageElement.className = `form-message ${type}`;

    // Auto-hide success message after 5 seconds
    if (type === 'success') {
      setTimeout(() => {
        messageElement.classList.remove('success');
        messageElement.textContent = '';
      }, 5000);
    }
  }

  animateSuccess(button) {
    const originalText = button.querySelector('.btn-text').textContent;
    button.querySelector('.btn-text').textContent = '✓ Message Sent!';
    button.style.background = 'linear-gradient(135deg, #10b981, #059669)';

    setTimeout(() => {
      button.querySelector('.btn-text').textContent = originalText;
      button.style.background = '';
    }, 3000);
  }

  clearAllErrors() {
    const formGroups = this.form.querySelectorAll('.form-group');
    formGroups.forEach(group => {
      group.classList.remove('error');
      const errorElement = group.querySelector('.form-error');
      if (errorElement) {
        errorElement.textContent = '';
      }
    });
  }
}

// ==================== DOWNLOAD RESUME FUNCTIONALITY ====================
function setupResumeDownload() {
  const resumeBtn = document.querySelector('[data-action="download-resume"]');
  if (!resumeBtn) return;

  resumeBtn.addEventListener('click', (e) => {
    e.preventDefault();

    // Create a sample resume (in production, this would be a real file)
    const resumeContent = `
      MOHIT KUMAR
      Flutter Developer | Mobile App Specialist
      
      CONTACT
      Phone: +91 7270095618
      Email: kumarmohit42421@gmail.com
      GitHub: https://github.com/mohit4527
      LinkedIn: https://www.linkedin.com/in/mohit-kumar-soni-62aba2289/
      Location: Uttar Pradesh, India
      
      PROFESSIONAL SUMMARY
      Experienced Flutter developer with 1.8+ years of expertise in building high-performance 
      mobile applications. Strong foundation in API integration, Firebase, and modern UI/UX design.
      
      EXPERIENCE
      Flutter Developer
      Bhoomi Techzone Pvt. Ltd. | July 2025 - Present
      - Developing production-ready Flutter applications
      - Implementing complex features and optimizing performance
      - Collaborating with cross-functional teams
      
      Flutter Intern
      So Infotech | Dec 2024 - May 2025
      - Learned professional Flutter development
      - Contributed to real-world projects
      - Gained experience in API integration and database management
      
      PROJECTS
      1. Fixs - Salon Booking App (User)
         - Nearby salons discovery and real-time booking system
         - Google Maps integration for location tracking
         
      2. Fixs Vendor App
         - Vendor registration and booking management dashboard
         - Customer analytics and payment tracking
         
      3. Welzon Ride Booking App
         - Live location tracking and fare calculation
         - Google Maps API integration with driver tracking
         
      4. Old Market (OLX-like App)
         - Real-time chat system with WhatsApp & call integration
         - Short video/reels system with multi-role support
         
      5. Play Bit 365 (Cricket Fantasy App)
         - Live match updates and team creation
         - Wallet system with betting functionality
      
      SKILLS
      Mobile Development: Flutter, Dart, Cross-platform Development
      Backend: Firebase (Auth, Firestore, Realtime DB)
      APIs: REST APIs, Google Maps API, Payment Gateway Integration
      State Management: GetX, Provider, Architecture Patterns
      Tools: Git, Postman, Firebase Console
      UI/UX: Responsive Design, Animation, Modern UI Principles
      
      EDUCATION
      Diploma in Computer Science | 2024
      Technical Institute
      
      CERTIFICATIONS
      - Flutter Development Fundamentals
      - Firebase Database Design
      - Google Maps API Integration
    `;

    // Create blob and download
    const element = document.createElement('a');
    const file = new Blob([resumeContent], { type: 'text/plain' });
    element.href = URL.createObjectURL(file);
    element.download = 'Mohit_Kumar_Resume.txt';
    document.body.appendChild(element);
    element.click();
    document.body.removeChild(element);
  });
}

// ==================== COPY TO CLIPBOARD ====================
function setupCopyToClipboard() {
  const copyBtns = document.querySelectorAll('[data-copy]');

  copyBtns.forEach(btn => {
    btn.addEventListener('click', () => {
      const text = btn.getAttribute('data-copy');
      navigator.clipboard.writeText(text).then(() => {
        const originalText = btn.textContent;
        btn.textContent = '✓ Copied!';
        setTimeout(() => {
          btn.textContent = originalText;
        }, 2000);
      });
    });
  });
}

// ==================== FORM FIELD FOCUS ANIMATION ====================
function setupFormFieldAnimation() {
  const formInputs = document.querySelectorAll('.form-group input, .form-group textarea');

  formInputs.forEach(input => {
    input.addEventListener('focus', function () {
      this.parentElement.style.transform = 'scale(1.02)';
    });

    input.addEventListener('blur', function () {
      this.parentElement.style.transform = 'scale(1)';
    });
  });
}

// ==================== PHONE NUMBER FORMATTING ====================
function formatPhoneNumber(input) {
  let value = input.value.replace(/\D/g, '');
  if (value.length > 0) {
    if (value.length <= 3) {
      value = value;
    } else if (value.length <= 6) {
      value = value.slice(0, 3) + '-' + value.slice(3);
    } else if (value.length <= 10) {
      value = value.slice(0, 3) + '-' + value.slice(3, 6) + '-' + value.slice(6);
    } else {
      value = value.slice(0, 3) + '-' + value.slice(3, 6) + '-' + value.slice(6, 10);
    }
  }
  input.value = value;
}

// ==================== CHARACTER COUNT ====================
function setupCharacterCount() {
  const messageInput = document.getElementById('message');
  if (!messageInput) return;

  messageInput.addEventListener('input', function () {
    const count = this.value.length;
    const maxLength = this.getAttribute('maxlength') || 500;
    
    if (count > 480) {
      console.log(`${count}/${maxLength} characters used`);
    }
  });
}

// ==================== INITIALIZATION ====================
document.addEventListener('DOMContentLoaded', () => {
  // Initialize contact form
  new ContactForm();

  // Setup additional features
  setupResumeDownload();
  setupCopyToClipboard();
  setupFormFieldAnimation();
  setupCharacterCount();

  console.log('✅ Contact form initialized');
});

// ==================== SERVICE WORKER (Optional PWA Support) ====================
if ('serviceWorker' in navigator) {
  // Uncomment to enable PWA support
  // navigator.serviceWorker.register('/sw.js').catch(() => {});
}

console.log('✅ Contact form script loaded');
