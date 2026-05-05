<!-- ==================== QUICK START GUIDE ====================-->
<!-- 
This is a quick reference guide. For detailed instructions, see README.md

QUICK START:
1. Install backend dependencies:   cd backend && npm install
2. Update .env file with Gmail credentials
3. Start backend:                  npm start (in backend folder)
4. Serve frontend:                 python -m http.server 3000 (in frontend folder)
5. Open browser:                   http://localhost:3000

BACKEND API URLS:
- Health: http://localhost:5000/api/health
- Data: http://localhost:5000/api/portfolio-data
- Contact: POST http://localhost:5000/api/contact

CUSTOMIZATION:
- Update profile image: index.html (search for placeholder image)
- Change colors: css/style.css (root variables)
- Update projects: index.html (projects section)
- Update skills: index.html (skills section)
- Change email: backend/.env (EMAIL_TO)

TROUBLESHOOTING:
- Backend not running? Check port 5000 is available
- CORS errors? Check backend .env FRONTEND_URL
- Email not sending? Verify Gmail App Password in .env
- Animations not working? Check browser console for JS errors

DEPLOYMENT:
- Backend: Can be deployed to Heroku, Railway, Render
- Frontend: Can be deployed to Vercel, Netlify, GitHub Pages

For full documentation, see README.md
-->
