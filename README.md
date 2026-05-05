# 🚀 Mohit Kumar - Premium Flutter Developer Portfolio

A stunning, fully-animated, premium-level full-stack developer portfolio website built with Node.js (Express) backend and modern HTML, CSS, JavaScript frontend.

## ✨ Features

### Frontend
- ✅ **Dark Theme** with neon/gradient highlights (blue/purple)
- ✅ **Glassmorphism UI** with blur effects
- ✅ **Smooth Animations** using GSAP, AOS, and custom animations
- ✅ **Fully Responsive** design (mobile, tablet, desktop)
- ✅ **Animated Typing Text** in hero section
- ✅ **Scroll-based Animations** and transitions
- ✅ **Custom Cursor** animation
- ✅ **Project Filtering** (Live/Prototype)
- ✅ **Contact Form** with validation
- ✅ **Loader Animation** on page start
- ✅ **SEO Meta Tags** and favicon
- ✅ **Smooth Scrolling** throughout
- ✅ **"Hire Me" CTA** button
- ✅ **Resume Download** functionality

### Backend
- ✅ **Express Server** with CORS support
- ✅ **Contact Form API** with email validation
- ✅ **Email Sending** via Nodemailer (Gmail SMTP)
- ✅ **Portfolio Data API** endpoint
- ✅ **Error Handling** and validation
- ✅ **Production-ready** code structure

## 📁 Project Structure

```
portfolio/
├── backend/
│   ├── server.js          # Express server
│   ├── package.json       # Backend dependencies
│   └── .env               # Environment variables
│
├── frontend/
│   ├── index.html         # Main HTML file
│   ├── css/
│   │   ├── style.css          # Main styles (dark theme, glassmorphism)
│   │   ├── animations.css     # Animation definitions
│   │   └── responsive.css     # Responsive design
│   ├── js/
│   │   ├── main.js        # Core functionality
│   │   ├── animations.js  # Advanced animations
│   │   └── contact.js     # Contact form handling
│   └── assets/            # Images and icons
│
└── README.md              # This file
```

## 🎯 Getting Started

### Prerequisites
- Node.js (v14 or higher)
- npm or yarn
- Git

### Installation & Setup

#### 1. Clone or Download the Project
```bash
cd portfolio
```

#### 2. Backend Setup

```bash
# Navigate to backend
cd backend

# Install dependencies
npm install

# Create .env file and add email configuration
# For Gmail: Generate App Password from https://myaccount.google.com/apppasswords
# (Requires 2-factor authentication enabled)
```

**Update `.backend/.env`:**
```
PORT=5000
NODE_ENV=development
EMAIL_USER=kumarmohit42421@gmail.com
EMAIL_PASS=your_app_password_here
EMAIL_TO=kumarmohit42421@gmail.com
FRONTEND_URL=http://localhost:3000
```

#### 3. Frontend Setup

No build process needed! Just serve the files.

### 🚀 Running the Project

#### Terminal 1 - Start Backend (Port 5000)
```bash
cd backend
npm start
# or for development with auto-reload
npm run dev
```

#### Terminal 2 - Serve Frontend (Port 3000)

**Option A: Using Python**
```bash
cd frontend
python -m http.server 3000
# or for Python 2
python -m SimpleHTTPServer 3000
```

**Option B: Using Node.js (http-server)**
```bash
cd frontend
npx http-server -p 3000
```

**Option C: Using Live Server (VS Code)**
- Install the Live Server extension
- Right-click on `index.html` → "Open with Live Server"

### 📍 Access the Portfolio

- **Frontend**: http://localhost:3000
- **Backend API**: http://localhost:5000

## 🔧 Configuration

### Email Setup (Gmail)

1. Enable 2-factor authentication on Gmail
2. Go to https://myaccount.google.com/apppasswords
3. Select "Mail" and "Windows Computer"
4. Copy the generated 16-character password
5. Add to `.env` file as `EMAIL_PASS`

**Alternative: Use Other Email Providers**

For SendGrid, Mailgun, or other SMTP services, update the `transporter` in `backend/server.js`:

```javascript
const transporter = nodemailer.createTransport({
  host: 'smtp.sendgrid.net',
  port: 587,
  auth: {
    user: 'apikey',
    pass: process.env.SENDGRID_API_KEY
  }
});
```

### Customize Developer Info

Edit `backend/server.js` → `portfolioData` object to update:
- Developer name, role, and bio
- Skills and experience
- Contact information
- Social media links

## 📦 API Endpoints

### 1. Health Check
```
GET /api/health
Response: { status: 'Server is running ✅', timestamp: '2025-05-04T...' }
```

### 2. Get Portfolio Data
```
GET /api/portfolio-data
Response: {
  developer: { name, role, experience, location, bio },
  contact: { phone, email, github, linkedin },
  skills: [...],
  experience: [...]
}
```

### 3. Send Contact Message
```
POST /api/contact
Content-Type: application/json

{
  "name": "John Doe",
  "email": "john@example.com",
  "subject": "Project Inquiry",
  "message": "Let's collaborate..."
}

Success Response: {
  success: true,
  message: "Message sent successfully! I will get back to you soon."
}

Error Response: {
  success: false,
  message: "Error description"
}
```

## 🎨 Customization Guide

### 1. Update Profile Image
Replace placeholder in `index.html`:
```html
<img src="https://via.placeholder.com/300x300?text=Profile+Image" 
     alt="Mohit Kumar" class="profile-img">
```
With your actual image URL:
```html
<img src="path/to/your/image.jpg" alt="Your Name" class="profile-img">
```

### 2. Change Colors
Edit CSS variables in `frontend/css/style.css`:
```css
:root {
  --primary: #6366f1;        /* Change primary color */
  --secondary: #a855f7;      /* Change secondary color */
  --accent: #ec4899;         /* Change accent color */
  /* ... other colors ... */
}
```

### 3. Add New Sections
- Add HTML in `index.html`
- Add CSS in `frontend/css/style.css`
- Add animations in `frontend/css/animations.css`
- Add JavaScript in `frontend/js/main.js`

### 4. Update Projects
Edit the projects section in `index.html` with your project details, links, and images.

### 5. Modify Skills
Update the skills section with your tech stack and expertise areas.

## 📱 Responsive Breakpoints

- **Desktop**: 1024px and above
- **Tablet**: 768px - 1023px
- **Mobile**: 480px - 767px
- **Small Mobile**: 320px - 480px
- **Ultra-wide**: 1920px and above

## 🚀 Performance Optimization

- Lazy loading for images
- CSS animations optimized for smooth 60fps
- Minimal JavaScript dependencies
- CDN-hosted libraries (GSAP, FontAwesome, AOS)
- Gzip compression ready

## 🔐 Security

- CORS enabled (configure for production)
- Email validation on backend
- XSS protection via input validation
- Environment variables for sensitive data

## 📊 Browser Support

- Chrome 90+
- Firefox 88+
- Safari 14+
- Edge 90+
- Mobile browsers (iOS Safari, Chrome Mobile)

## 🚨 Troubleshooting

### Backend not connecting
```bash
# Check if backend is running
curl http://localhost:5000/api/health

# Check .env file exists and has correct values
cat backend/.env

# Reinstall dependencies
cd backend
npm install
npm start
```

### Email not sending
- Verify Gmail App Password is correct
- Check 2-factor authentication is enabled
- Allow "Less secure app access" (if not using App Password)
- Check EMAIL_TO in .env is correct

### CORS errors
- Ensure backend CORS is set to `http://localhost:3000`
- Check if frontend and backend are on correct ports

### Animations not working
- Verify GSAP and AOS libraries are loaded
- Check browser console for JavaScript errors
- Ensure CSS files are properly linked

## 📝 License

This portfolio template is provided as-is for educational and personal use.

## 🤝 Support

For issues or questions:
- GitHub: https://github.com/mohit4527
- Email: kumarmohit42421@gmail.com
- LinkedIn: https://www.linkedin.com/in/mohit-kumar-soni-62aba2289/

## 📚 Additional Resources

- [GSAP Documentation](https://greensock.com/docs/)
- [AOS Library](https://michalsnik.github.io/aos/)
- [Nodemailer Guide](https://nodemailer.com/)
- [Express Documentation](https://expressjs.com/)
- [MDN Web Docs](https://developer.mozilla.org/)

## 🎉 Credits

Portfolio built with ❤️ for Mohit Kumar - Flutter Developer

---

**Made with passion 💖 | Ready to impress recruiters in 5 seconds ⚡**
