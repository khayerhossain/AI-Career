# AI Career & Study Assistant

A full-stack web application that helps users create professional resumes, plan their studies, and get AI-powered career guidance.

## 🌐 Live Demo

**Production URL:** https://3000-iu16086foqpovgvn2xbnb-b32ec7bb.sandbox.novita.ai

### Demo Account
- **Email:** demo@example.com
- **Password:** demo123

## 🎯 Project Overview

This application provides AI-powered tools for career development and educational planning. Built with modern web technologies and deployed on Cloudflare's edge network for optimal performance.

### Key Features

✅ **Completed Features:**
- ✅ User Authentication (Signup/Login with JWT)
- ✅ AI Resume Builder with multi-step form
- ✅ PDF Resume Download (jsPDF)
- ✅ AI Study Planner with weekly schedules
- ✅ Task Tracker with progress monitoring
- ✅ AI Chat Assistant for career guidance
- ✅ User Dashboard with statistics
- ✅ My Files page (manage resumes & study plans)
- ✅ Profile Management
- ✅ Settings page (AI style, notifications, theme)
- ✅ Responsive Tailwind CSS design
- ✅ Cloudflare D1 Database integration
- ✅ Full CRUD operations for resumes and study plans

## 🏗️ Tech Stack

### Frontend
- **React JSX** - UI components
- **Tailwind CSS** - Styling and responsive design
- **Font Awesome** - Icons
- **Axios** - HTTP client
- **jsPDF** - PDF generation

### Backend
- **Hono** - Lightweight web framework
- **TypeScript** - Type-safe code
- **Cloudflare Workers** - Edge computing
- **Cloudflare D1** - SQLite database

### Deployment
- **Cloudflare Pages** - Static site hosting
- **Wrangler** - Cloudflare CLI tool

## 📂 Project Structure

```
webapp/
├── src/
│   ├── index.tsx          # Main Hono application with all routes
│   ├── types.ts           # TypeScript type definitions
│   └── utils.ts           # Utility functions (JWT, auth, validation)
├── public/static/         # Static HTML pages
│   ├── dashboard.html     # User dashboard with stats and AI chat
│   ├── resume-builder.html # Multi-step resume builder
│   ├── study-helper.html  # Study planner and task tracker
│   ├── my-files.html      # File management page
│   ├── profile.html       # User profile editor
│   └── settings.html      # App settings
├── migrations/            # Database migrations
│   └── 0001_initial_schema.sql
├── ecosystem.config.cjs   # PM2 configuration
├── wrangler.jsonc         # Cloudflare configuration
├── seed.sql               # Test data
└── package.json           # Dependencies and scripts
```

## 🗄️ Database Schema

### Tables
1. **users** - User accounts (id, email, password, name)
2. **resumes** - Saved resumes with AI-generated content
3. **study_plans** - Learning schedules and tasks
4. **chat_history** - AI conversation history
5. **user_settings** - User preferences (AI style, theme, notifications)

## 🔌 API Endpoints

### Authentication
- `POST /api/auth/signup` - Create new account
- `POST /api/auth/login` - Login and get JWT token
- `GET /api/auth/me` - Get current user info

### Resumes
- `GET /api/resumes` - List all user resumes
- `GET /api/resumes/:id` - Get single resume
- `POST /api/resumes` - Create new resume
- `PUT /api/resumes/:id` - Update resume
- `DELETE /api/resumes/:id` - Delete resume
- `POST /api/resumes/generate` - Generate AI resume content

### Study Plans
- `GET /api/study-plans` - List all study plans
- `GET /api/study-plans/:id` - Get single plan
- `POST /api/study-plans` - Create new plan with AI schedule
- `PUT /api/study-plans/:id` - Update study plan
- `DELETE /api/study-plans/:id` - Delete plan

### AI Chat
- `GET /api/chat/history` - Get chat history
- `POST /api/chat` - Send message and get AI response

### User Settings
- `GET /api/settings` - Get user settings
- `PUT /api/settings` - Update settings
- `PUT /api/profile` - Update user profile

### Dashboard
- `GET /api/dashboard/stats` - Get user stats and recent activity

## 🚀 Local Development

```bash
# Install dependencies
npm install

# Setup database
npm run db:migrate:local
npm run db:seed

# Build the project
npm run build

# Start development server
npm run dev:sandbox

# Or use PM2 (recommended)
pm2 start ecosystem.config.cjs

# Test the server
curl http://localhost:3000

# Check logs
pm2 logs webapp --nostream
```

## 🌍 Deployment to Cloudflare Pages

### Prerequisites
1. Cloudflare account
2. Wrangler CLI configured

### Steps

```bash
# 1. Create D1 production database
npx wrangler d1 create webapp-production

# 2. Update wrangler.jsonc with database ID

# 3. Apply migrations to production
npm run db:migrate:prod

# 4. Build the project
npm run build

# 5. Create Cloudflare Pages project
npx wrangler pages project create webapp --production-branch main

# 6. Deploy to Cloudflare Pages
npm run deploy:prod

# 7. (Optional) Set OpenAI API key
npx wrangler pages secret put OPENAI_API_KEY --project-name webapp
```

## 📋 Available Scripts

```bash
npm run dev              # Vite dev server
npm run dev:sandbox      # Wrangler dev server with D1
npm run build            # Build for production
npm run deploy:prod      # Deploy to Cloudflare Pages
npm run db:migrate:local # Apply migrations locally
npm run db:migrate:prod  # Apply migrations to production
npm run db:seed          # Seed test data
npm run db:reset         # Reset local database
npm run clean-port       # Kill process on port 3000
npm run test             # Test server with curl
```

## 🎨 Features in Detail

### Resume Builder
- Multi-step form for personal info, education, experience, skills
- Live preview as you type
- AI-generated professional summaries
- PDF download functionality
- Save and edit multiple resumes

### Study Helper
- AI-generated weekly study schedules
- Task tracker with completion status
- Progress monitoring
- Customizable subjects and goals

### AI Chat Assistant
- Real-time career guidance
- Resume improvement tips
- Study recommendations
- Conversation history

### Dashboard
- Quick stats (resumes, study plans, chat messages)
- Recent activity overview
- Quick action buttons
- Integrated AI chat

## 🔐 Security Features

- JWT-based authentication
- Password hashing with SHA-256
- Protected API routes with auth middleware
- CORS enabled for API endpoints
- Input validation

## 🎯 Future Enhancements

### Not Yet Implemented
1. **OpenAI API Integration** - Currently using placeholder responses
   - Need to add real OpenAI GPT integration
   - Requires `OPENAI_API_KEY` environment variable
   
2. **Google OAuth** - Email/password auth only for now
   - Can add Clerk or Auth0 for OAuth support

3. **Advanced PDF Templates** - Currently basic PDF generation
   - Add multiple resume templates
   - Better formatting and styling

4. **Email Notifications** - Settings UI ready but not functional
   - Integrate email service (SendGrid, Mailgun)

5. **Admin Dashboard** - Database structure ready
   - Add admin role and management UI

6. **File Upload** - For profile pictures or attachments
   - Use Cloudflare R2 for storage

## 🐛 Known Issues

- AI responses are placeholders (need OpenAI API key)
- No OAuth providers yet (email/password only)
- PDF generation is basic (no advanced templates)
- No real-time notifications

## 📱 Responsive Design

Fully responsive design works on:
- ✅ Desktop (1920x1080 and above)
- ✅ Laptop (1366x768)
- ✅ Tablet (768x1024)
- ✅ Mobile (375x667 and above)

## 🤝 Contributing

1. Fork the repository
2. Create feature branch (`git checkout -b feature/AmazingFeature`)
3. Commit changes (`git commit -m 'Add AmazingFeature'`)
4. Push to branch (`git push origin feature/AmazingFeature`)
5. Open Pull Request

## 📄 License

This project is built for educational purposes.

## 🙏 Acknowledgments

- Built with [Hono](https://hono.dev/) - Lightweight web framework
- Deployed on [Cloudflare Pages](https://pages.cloudflare.com/)
- Styled with [Tailwind CSS](https://tailwindcss.com/)
- Icons by [Font Awesome](https://fontawesome.com/)

## 📞 Support

For issues or questions, please open a GitHub issue.

---

**Last Updated:** 2024-10-24
**Status:** ✅ Active and functional (sandbox environment)
**Version:** 1.0.0
