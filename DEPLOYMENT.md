# Deployment Guide - Mohit Kumar's Portfolio

## 🚀 Local Development (For Testing)

### Prerequisites
- Node.js v14+
- Python 3+ (for serving frontend)

### Start Locally
```bash
# Terminal 1 - Backend
cd backend
npm install
npm start

# Terminal 2 - Frontend
cd frontend
python -m http.server 3000

# Open http://localhost:3000
```

---

## 🌐 Deployment Scenarios

### Scenario 1: Deploy Everything Free (Recommended)

#### Backend: Railway.app (Free tier available)
1. Sign up at railway.app
2. Create new project → GitHub → Connect repo
3. Add environment variables (.env file content)
4. Deploy automatically from main branch
5. Copy Railway URL (example: https://portfolio-api.railway.app)

#### Frontend: Vercel (Free tier)
1. Sign up at vercel.com
2. Import GitHub repository
3. Set output directory: `frontend`
4. Update API URL in `frontend/js/contact.js`:
```javascript
this.apiUrl = 'https://portfolio-api.railway.app/api/contact';
```
5. Deploy with one click

#### Result
- Backend: https://portfolio-api.railway.app
- Frontend: https://your-portfolio.vercel.app

---

### Scenario 2: Render + Netlify

#### Backend: Render (render.com - Free)
1. Sign up at render.com
2. New → Web Service → GitHub
3. Build Command: `npm install`
4. Start Command: `node server.js`
5. Add environment variables
6. Deploy

#### Frontend: Netlify
1. Sign up at netlify.com
2. Connect GitHub repository
3. Set build directory: `frontend`
4. Update API URL in contact.js
5. Deploy

---

### Scenario 3: Self-Hosted (VPS/Dedicated Server)

#### Using DigitalOcean, Linode, or AWS EC2
```bash
# SSH into server
ssh root@your-server-ip

# Install Node.js
curl -fsSL https://deb.nodesource.com/setup_16.x | sudo -E bash -
sudo apt-get install -y nodejs

# Clone repository
git clone https://github.com/your-username/portfolio.git
cd portfolio/backend

# Install & run with PM2 (for production)
npm install -g pm2
npm install
pm2 start server.js --name portfolio-api
pm2 startup
pm2 save

# Serve frontend with nginx
sudo apt-get install nginx

# Create nginx config
sudo nano /etc/nginx/sites-available/default
```

**Nginx config for frontend:**
```nginx
server {
    listen 80 default_server;
    listen [::]:80 default_server;
    
    server_name your-domain.com;
    
    root /var/www/portfolio/frontend;
    index index.html;
    
    location / {
        try_files $uri $uri/ /index.html;
    }
    
    location /api {
        proxy_pass http://localhost:5000;
    }
}
```

---

## 🔒 Production Setup

### 1. SSL/HTTPS Certificate
```bash
# Using Let's Encrypt (Free)
sudo apt-get install certbot python3-certbot-nginx
sudo certbot --nginx -d your-domain.com

# Auto-renew
sudo systemctl enable certbot.timer
```

### 2. Environment Variables for Production
Create `backend/.env.production`:
```
PORT=5000
NODE_ENV=production
EMAIL_USER=kumarmohit42421@gmail.com
EMAIL_PASS=your_app_password
EMAIL_TO=kumarmohit42421@gmail.com
FRONTEND_URL=https://your-portfolio.com
```

### 3. Database (Optional - for future enhancement)
```bash
# Install MongoDB
# Or use MongoDB Atlas (cloud - free tier)
# Update backend to use database
```

### 4. Analytics
Add Google Analytics to index.html:
```html
<!-- Google Analytics -->
<script async src="https://www.googletagmanager.com/gtag/js?id=YOUR-GA-ID"></script>
<script>
  window.dataLayer = window.dataLayer || [];
  function gtag(){dataLayer.push(arguments);}
  gtag('js', new Date());
  gtag('config', 'YOUR-GA-ID');
</script>
```

### 5. Performance Optimization
```bash
# Enable gzip compression in backend
npm install compression
```

Update `server.js`:
```javascript
const compression = require('compression');
app.use(compression());
```

---

## 📋 Pre-Deployment Checklist

### Backend
- [ ] Update .env with production values
- [ ] Enable CORS for production domain
- [ ] Test all API endpoints
- [ ] Enable compression
- [ ] Setup error logging
- [ ] Configure email service
- [ ] Test email sending
- [ ] Setup monitoring/uptime

### Frontend
- [ ] Replace all placeholder images
- [ ] Update all social links
- [ ] Update API URL for production
- [ ] Test contact form on production
- [ ] Minify CSS/JS (optional)
- [ ] Optimize images
- [ ] Test on mobile
- [ ] Setup Google Analytics
- [ ] Update meta tags with real URLs

### General
- [ ] Setup custom domain
- [ ] Enable SSL/HTTPS
- [ ] Setup CDN (optional)
- [ ] Configure backups
- [ ] Test all functionality
- [ ] Monitor performance
- [ ] Setup alerts

---

## 🔄 Continuous Deployment

### GitHub Actions (Auto-deploy on push)
Create `.github/workflows/deploy.yml`:
```yaml
name: Deploy

on:
  push:
    branches: [main]

jobs:
  deploy:
    runs-on: ubuntu-latest
    steps:
      - uses: actions/checkout@v2
      - uses: actions/setup-node@v2
        with:
          node-version: '16'
      - run: cd backend && npm install && npm test
      - name: Deploy to production
        run: npm run deploy
```

---

## 🚨 Monitoring & Maintenance

### Backend Monitoring
```bash
# Install PM2 monitoring
pm2 install pm2-auto-pull
pm2 install pm2-logrotate

# Check logs
pm2 logs portfolio-api

# Monitor resources
pm2 monit
```

### Frontend Monitoring
- Use Vercel/Netlify dashboards
- Monitor Core Web Vitals
- Track error rates
- Monitor performance

### Uptime Monitoring
- Use UptimeRobot (free tier)
- Set alerts for downtime
- Monitor API response times

---

## 💡 Optimization Tips

### Backend
1. Enable caching headers
2. Implement rate limiting
3. Use environment-specific configs
4. Log important events
5. Monitor error rates

### Frontend
1. Lazy load images
2. Minify CSS/JS
3. Use service worker (PWA)
4. Cache assets
5. Optimize animations for performance

### General
1. Use CDN for static assets
2. Enable gzip compression
3. Implement security headers
4. Use monitoring tools
5. Regular backups

---

## 🆘 Troubleshooting Production

### Backend Issues
```bash
# Check if running
curl https://your-api.com/api/health

# View logs
pm2 logs portfolio-api

# Restart
pm2 restart portfolio-api
```

### Frontend Issues
- Check browser console for errors
- Verify API URL is correct
- Check CORS headers
- Clear cache and reload

### Email Issues
- Verify email credentials
- Check spam folder
- Verify recipient email
- Check server logs

---

## 📱 Mobile App Wrapping (Future)

Once portfolio is live, consider creating mobile apps:
```bash
# Using Flutter WebView (since you're a Flutter dev!)
# Or using React Native
# Or using Progressive Web App (PWA)
```

---

## 🎯 Success Metrics

Monitor these after deployment:
- Page load time < 3 seconds
- Mobile Lighthouse score > 90
- API response time < 200ms
- Contact form success rate > 95%
- Uptime > 99.5%
- Email delivery > 98%

---

## 📞 Support & Updates

Keep your portfolio updated:
1. Monthly security patches
2. Update dependencies
3. Add new projects
4. Improve animations
5. Add blog section
6. Integrate CMS (optional)

---

**Deployed and ready to impress! 🚀**
