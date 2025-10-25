# AI Career Assistant

A modern, AI-powered career and study assistant built with Next.js, Tailwind CSS, and MongoDB. This application helps users create professional resumes, generate personalized study plans, and get career guidance through an AI chat interface.

## Features

### 🎯 Core Features
- **AI Resume Builder**: Create professional resumes with AI-generated content
- **Smart Study Planner**: Generate personalized study schedules and track progress
- **AI Career Chat**: Get instant career advice and study guidance
- **User Authentication**: Secure login/register system with JWT
- **Dashboard**: Overview of all your activities and progress

### 🎨 Modern UI/UX
- **Responsive Design**: Works perfectly on desktop, tablet, and mobile
- **Beautiful Animations**: Smooth transitions with Framer Motion
- **Modern Components**: Clean, professional interface with Tailwind CSS
- **Interactive Elements**: Engaging user experience with hover effects and animations

### 🔧 Technical Features
- **Next.js 14**: Latest React framework with App Router
- **MongoDB**: Scalable database with Mongoose ODM
- **JWT Authentication**: Secure token-based authentication
- **Real-time Updates**: Live chat and progress tracking
- **API Routes**: RESTful API endpoints for all functionality

## Tech Stack

- **Frontend**: Next.js 14, React 18, Tailwind CSS, Framer Motion
- **Backend**: Next.js API Routes, MongoDB, Mongoose
- **Authentication**: JWT (JSON Web Tokens)
- **Styling**: Tailwind CSS with custom components
- **Icons**: Lucide React
- **Notifications**: React Hot Toast

## Getting Started

### Prerequisites

- Node.js 18+ 
- MongoDB (local or cloud instance)
- npm or yarn

### Installation

1. **Clone the repository**
   ```bash
   git clone <repository-url>
   cd ai-career-assistant
   ```

2. **Install dependencies**
   ```bash
   npm install
   ```

3. **Set up environment variables**
   ```bash
   cp env.example .env.local
   ```
   
   Update `.env.local` with your configuration:
   ```env
   MONGODB_URI=mongodb://localhost:27017/ai-career-assistant
   JWT_SECRET=your-secret-key-change-this-in-production
   OPENAI_API_KEY=your-openai-api-key-here
   ```

4. **Start the development server**
   ```bash
   npm run dev
   ```

5. **Open your browser**
   Navigate to [http://localhost:3000](http://localhost:3000)

## Project Structure

```
├── app/                    # Next.js App Router
│   ├── api/               # API routes
│   │   ├── auth/          # Authentication endpoints
│   │   ├── chat/          # Chat functionality
│   │   ├── dashboard/     # Dashboard data
│   │   ├── resumes/       # Resume management
│   │   └── study-plans/   # Study plan management
│   ├── dashboard/         # Dashboard page
│   ├── resume-builder/    # Resume builder page
│   ├── study-helper/      # Study helper page
│   ├── globals.css        # Global styles
│   ├── layout.jsx         # Root layout
│   └── page.jsx           # Home page
├── components/            # Reusable components
│   └── auth/             # Authentication components
├── hooks/                # Custom React hooks
├── lib/                  # Utility libraries
├── models/               # MongoDB models
└── public/               # Static assets
```

## API Endpoints

### Authentication
- `POST /api/auth/register` - User registration
- `POST /api/auth/login` - User login

### Dashboard
- `GET /api/dashboard/stats` - Get user statistics

### Resumes
- `GET /api/resumes` - Get user's resumes
- `POST /api/resumes` - Create new resume
- `POST /api/resumes/generate` - Generate AI content

### Study Plans
- `GET /api/study-plans` - Get user's study plans
- `POST /api/study-plans` - Create new study plan

### Chat
- `GET /api/chat` - Get chat history
- `POST /api/chat` - Send message to AI

## Database Schema

### User Model
```javascript
{
  email: String (unique, required)
  password: String (required, min 6 chars)
  name: String (required)
  createdAt: Date
  updatedAt: Date
}
```

### Resume Model
```javascript
{
  userId: ObjectId (ref: User)
  title: String (required)
  personalInfo: Object
  education: Array
  experience: Array
  skills: Array
  aiGeneratedContent: String
  createdAt: Date
  updatedAt: Date
}
```

### StudyPlan Model
```javascript
{
  userId: ObjectId (ref: User)
  title: String (required)
  subjects: String (required)
  goals: String
  schedule: Object
  tasks: Array
  progress: Number (0-100)
  createdAt: Date
  updatedAt: Date
}
```

### ChatMessage Model
```javascript
{
  userId: ObjectId (ref: User)
  message: String (required)
  response: String (required)
  category: String (default: 'general')
  createdAt: Date
}
```

## Features in Detail

### 🎨 Landing Page
- Hero section with compelling call-to-action
- Feature showcase with animated cards
- User testimonials and statistics
- Responsive design for all devices
- Smooth scroll animations

### 🔐 Authentication
- Modal-based login/register system
- Toggle between login and register modes
- Form validation and error handling
- Secure JWT token management
- Protected routes and middleware

### 📊 Dashboard
- Real-time statistics and progress tracking
- Quick action buttons for main features
- Recent activity feed
- Interactive AI chat interface
- Responsive grid layout

### 📝 Resume Builder
- Step-by-step resume creation
- AI-powered content generation
- Real-time preview
- Multiple sections (education, experience, skills)
- Save and manage multiple resumes

### 📚 Study Helper
- Personalized study plan creation
- Task management with progress tracking
- AI-generated weekly schedules
- Study tips and best practices
- Visual progress indicators

## Customization

### Styling
The project uses Tailwind CSS with custom components defined in `app/globals.css`:

```css
.btn-primary {
  @apply bg-primary-600 hover:bg-primary-700 text-white font-semibold py-3 px-6 rounded-lg transition-colors duration-200;
}

.card {
  @apply bg-white rounded-xl shadow-lg p-6;
}
```

### Colors
Primary color scheme is defined in `tailwind.config.js`:
- Primary: Blue shades (50-900)
- Success: Green
- Warning: Yellow
- Error: Red

## Deployment

### Vercel (Recommended)
1. Push your code to GitHub
2. Connect your repository to Vercel
3. Add environment variables in Vercel dashboard
4. Deploy automatically

### Other Platforms
The app can be deployed to any platform that supports Next.js:
- Netlify
- Railway
- DigitalOcean App Platform
- AWS Amplify

## Environment Variables

| Variable | Description | Required |
|----------|-------------|----------|
| `MONGODB_URI` | MongoDB connection string | Yes |
| `JWT_SECRET` | Secret key for JWT tokens | Yes |
| `OPENAI_API_KEY` | OpenAI API key for AI features | No |

## Contributing

1. Fork the repository
2. Create a feature branch (`git checkout -b feature/amazing-feature`)
3. Commit your changes (`git commit -m 'Add amazing feature'`)
4. Push to the branch (`git push origin feature/amazing-feature`)
5. Open a Pull Request

## License

This project is licensed under the MIT License - see the LICENSE file for details.

## Support

If you have any questions or need help, please:
1. Check the documentation
2. Search existing issues
3. Create a new issue with detailed information

## Roadmap

- [ ] OpenAI integration for AI features
- [ ] Resume templates and themes
- [ ] Study plan sharing
- [ ] Mobile app (React Native)
- [ ] Advanced analytics
- [ ] Team collaboration features
- [ ] Integration with job boards
- [ ] Video tutorials and guides

---

Built with ❤️ using Next.js, Tailwind CSS, and MongoDB