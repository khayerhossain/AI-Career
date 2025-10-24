import { Hono } from 'hono'
import { cors } from 'hono/cors'
import { serveStatic } from 'hono/cloudflare-workers'
import type { Bindings, User, Resume, StudyPlan, ChatMessage } from './types'
import { createJWT, verifyJWT, hashPassword, verifyPassword, isValidEmail } from './utils'

const app = new Hono<{ Bindings: Bindings }>()

// CORS middleware for API routes
app.use('/api/*', cors())

// Serve static files
app.use('/static/*', serveStatic({ root: './' }))

// JWT Secret (in production, use environment variable)
const JWT_SECRET = 'your-secret-key-change-this-in-production'

// Middleware to verify JWT token
const authMiddleware = async (c: any, next: any) => {
  const authHeader = c.req.header('Authorization')
  if (!authHeader || !authHeader.startsWith('Bearer ')) {
    return c.json({ error: 'Unauthorized' }, 401)
  }
  
  const token = authHeader.substring(7)
  const payload = await verifyJWT(token, JWT_SECRET)
  
  if (!payload) {
    return c.json({ error: 'Invalid token' }, 401)
  }
  
  c.set('user', payload)
  await next()
}

// ============================================
// AUTH API ROUTES
// ============================================

// Signup endpoint
app.post('/api/auth/signup', async (c) => {
  try {
    const { email, password, name } = await c.req.json()
    
    if (!email || !password || !name) {
      return c.json({ error: 'All fields are required' }, 400)
    }
    
    if (!isValidEmail(email)) {
      return c.json({ error: 'Invalid email format' }, 400)
    }
    
    if (password.length < 6) {
      return c.json({ error: 'Password must be at least 6 characters' }, 400)
    }
    
    const { env } = c
    
    // Check if user exists
    const existingUser = await env.DB.prepare(
      'SELECT id FROM users WHERE email = ?'
    ).bind(email).first()
    
    if (existingUser) {
      return c.json({ error: 'Email already exists' }, 400)
    }
    
    // Hash password
    const hashedPassword = await hashPassword(password)
    
    // Create user
    const result = await env.DB.prepare(
      'INSERT INTO users (email, password, name) VALUES (?, ?, ?)'
    ).bind(email, hashedPassword, name).run()
    
    const userId = result.meta.last_row_id
    
    // Create default settings
    await env.DB.prepare(
      'INSERT INTO user_settings (user_id) VALUES (?)'
    ).bind(userId).run()
    
    // Generate JWT token
    const token = await createJWT({
      userId,
      email,
      exp: Math.floor(Date.now() / 1000) + (7 * 24 * 60 * 60) // 7 days
    }, JWT_SECRET)
    
    return c.json({
      success: true,
      token,
      user: { id: userId, email, name }
    })
  } catch (error) {
    console.error('Signup error:', error)
    return c.json({ error: 'Failed to create account' }, 500)
  }
})

// Login endpoint
app.post('/api/auth/login', async (c) => {
  try {
    const { email, password } = await c.req.json()
    
    if (!email || !password) {
      return c.json({ error: 'Email and password are required' }, 400)
    }
    
    const { env } = c
    
    // Find user
    const user = await env.DB.prepare(
      'SELECT * FROM users WHERE email = ?'
    ).bind(email).first() as User | null
    
    if (!user) {
      return c.json({ error: 'Invalid credentials' }, 401)
    }
    
    // Verify password
    const isValid = await verifyPassword(password, user.password)
    
    if (!isValid) {
      return c.json({ error: 'Invalid credentials' }, 401)
    }
    
    // Generate JWT token
    const token = await createJWT({
      userId: user.id,
      email: user.email,
      exp: Math.floor(Date.now() / 1000) + (7 * 24 * 60 * 60) // 7 days
    }, JWT_SECRET)
    
    return c.json({
      success: true,
      token,
      user: { id: user.id, email: user.email, name: user.name }
    })
  } catch (error) {
    console.error('Login error:', error)
    return c.json({ error: 'Failed to login' }, 500)
  }
})

// Get current user
app.get('/api/auth/me', authMiddleware, async (c) => {
  try {
    const { userId } = c.get('user')
    const { env } = c
    
    const user = await env.DB.prepare(
      'SELECT id, email, name, created_at FROM users WHERE id = ?'
    ).bind(userId).first()
    
    if (!user) {
      return c.json({ error: 'User not found' }, 404)
    }
    
    return c.json({ user })
  } catch (error) {
    return c.json({ error: 'Failed to fetch user' }, 500)
  }
})

// ============================================
// RESUME API ROUTES
// ============================================

// Get all resumes for user
app.get('/api/resumes', authMiddleware, async (c) => {
  try {
    const { userId } = c.get('user')
    const { env } = c
    
    const { results } = await env.DB.prepare(
      'SELECT * FROM resumes WHERE user_id = ? ORDER BY created_at DESC'
    ).bind(userId).all()
    
    return c.json({ resumes: results })
  } catch (error) {
    return c.json({ error: 'Failed to fetch resumes' }, 500)
  }
})

// Get single resume
app.get('/api/resumes/:id', authMiddleware, async (c) => {
  try {
    const { userId } = c.get('user')
    const { env } = c
    const resumeId = c.req.param('id')
    
    const resume = await env.DB.prepare(
      'SELECT * FROM resumes WHERE id = ? AND user_id = ?'
    ).bind(resumeId, userId).first()
    
    if (!resume) {
      return c.json({ error: 'Resume not found' }, 404)
    }
    
    return c.json({ resume })
  } catch (error) {
    return c.json({ error: 'Failed to fetch resume' }, 500)
  }
})

// Create resume (with AI generation)
app.post('/api/resumes', authMiddleware, async (c) => {
  try {
    const { userId } = c.get('user')
    const { env } = c
    const { title, personal_info, education, experience, skills } = await c.req.json()
    
    if (!title) {
      return c.json({ error: 'Title is required' }, 400)
    }
    
    // Generate AI content (placeholder - will integrate OpenAI later)
    const aiContent = `Professional ${title} with expertise in ${JSON.parse(skills || '[]').join(', ')}`
    
    const result = await env.DB.prepare(
      'INSERT INTO resumes (user_id, title, personal_info, education, experience, skills, ai_generated_content) VALUES (?, ?, ?, ?, ?, ?, ?)'
    ).bind(
      userId,
      title,
      personal_info || '{}',
      education || '[]',
      experience || '[]',
      skills || '[]',
      aiContent
    ).run()
    
    return c.json({
      success: true,
      resumeId: result.meta.last_row_id,
      aiContent
    })
  } catch (error) {
    console.error('Create resume error:', error)
    return c.json({ error: 'Failed to create resume' }, 500)
  }
})

// Update resume
app.put('/api/resumes/:id', authMiddleware, async (c) => {
  try {
    const { userId } = c.get('user')
    const { env } = c
    const resumeId = c.req.param('id')
    const { title, personal_info, education, experience, skills, ai_generated_content } = await c.req.json()
    
    await env.DB.prepare(
      'UPDATE resumes SET title = ?, personal_info = ?, education = ?, experience = ?, skills = ?, ai_generated_content = ?, updated_at = CURRENT_TIMESTAMP WHERE id = ? AND user_id = ?'
    ).bind(
      title,
      personal_info,
      education,
      experience,
      skills,
      ai_generated_content,
      resumeId,
      userId
    ).run()
    
    return c.json({ success: true })
  } catch (error) {
    return c.json({ error: 'Failed to update resume' }, 500)
  }
})

// Delete resume
app.delete('/api/resumes/:id', authMiddleware, async (c) => {
  try {
    const { userId } = c.get('user')
    const { env } = c
    const resumeId = c.req.param('id')
    
    await env.DB.prepare(
      'DELETE FROM resumes WHERE id = ? AND user_id = ?'
    ).bind(resumeId, userId).run()
    
    return c.json({ success: true })
  } catch (error) {
    return c.json({ error: 'Failed to delete resume' }, 500)
  }
})

// Generate AI resume content
app.post('/api/resumes/generate', authMiddleware, async (c) => {
  try {
    const { personal_info, education, experience, skills } = await c.req.json()
    const { env } = c
    
    // This is a placeholder - will integrate with OpenAI API
    const prompt = `Generate a professional resume summary for a candidate with the following details:
Personal Info: ${personal_info}
Education: ${education}
Experience: ${experience}
Skills: ${skills}`
    
    const aiContent = `Highly motivated professional with strong background in ${JSON.parse(skills || '[]').slice(0, 3).join(', ')}. Proven track record of success and continuous learning.`
    
    return c.json({ aiContent, prompt })
  } catch (error) {
    return c.json({ error: 'Failed to generate AI content' }, 500)
  }
})

// ============================================
// STUDY PLAN API ROUTES
// ============================================

// Get all study plans for user
app.get('/api/study-plans', authMiddleware, async (c) => {
  try {
    const { userId } = c.get('user')
    const { env } = c
    
    const { results } = await env.DB.prepare(
      'SELECT * FROM study_plans WHERE user_id = ? ORDER BY created_at DESC'
    ).bind(userId).all()
    
    return c.json({ studyPlans: results })
  } catch (error) {
    return c.json({ error: 'Failed to fetch study plans' }, 500)
  }
})

// Get single study plan
app.get('/api/study-plans/:id', authMiddleware, async (c) => {
  try {
    const { userId } = c.get('user')
    const { env } = c
    const planId = c.req.param('id')
    
    const plan = await env.DB.prepare(
      'SELECT * FROM study_plans WHERE id = ? AND user_id = ?'
    ).bind(planId, userId).first()
    
    if (!plan) {
      return c.json({ error: 'Study plan not found' }, 404)
    }
    
    return c.json({ studyPlan: plan })
  } catch (error) {
    return c.json({ error: 'Failed to fetch study plan' }, 500)
  }
})

// Create study plan (with AI generation)
app.post('/api/study-plans', authMiddleware, async (c) => {
  try {
    const { userId } = c.get('user')
    const { env } = c
    const { title, subjects, goals } = await c.req.json()
    
    if (!title || !subjects) {
      return c.json({ error: 'Title and subjects are required' }, 400)
    }
    
    // Generate AI schedule (placeholder)
    const schedule = {
      Monday: ['Study basics', 'Practice exercises'],
      Tuesday: ['Advanced concepts', 'Project work'],
      Wednesday: ['Review and practice'],
      Thursday: ['New topics', 'Hands-on coding'],
      Friday: ['Project completion', 'Review']
    }
    
    const tasks = [
      { task: 'Complete introduction', completed: false },
      { task: 'Practice exercises', completed: false },
      { task: 'Build project', completed: false }
    ]
    
    const result = await env.DB.prepare(
      'INSERT INTO study_plans (user_id, title, subjects, goals, schedule, tasks, progress) VALUES (?, ?, ?, ?, ?, ?, ?)'
    ).bind(
      userId,
      title,
      subjects,
      goals || '',
      JSON.stringify(schedule),
      JSON.stringify(tasks),
      0
    ).run()
    
    return c.json({
      success: true,
      planId: result.meta.last_row_id,
      schedule,
      tasks
    })
  } catch (error) {
    console.error('Create study plan error:', error)
    return c.json({ error: 'Failed to create study plan' }, 500)
  }
})

// Update study plan
app.put('/api/study-plans/:id', authMiddleware, async (c) => {
  try {
    const { userId } = c.get('user')
    const { env } = c
    const planId = c.req.param('id')
    const { title, subjects, goals, schedule, tasks, progress } = await c.req.json()
    
    await env.DB.prepare(
      'UPDATE study_plans SET title = ?, subjects = ?, goals = ?, schedule = ?, tasks = ?, progress = ?, updated_at = CURRENT_TIMESTAMP WHERE id = ? AND user_id = ?'
    ).bind(
      title,
      subjects,
      goals,
      schedule,
      tasks,
      progress,
      planId,
      userId
    ).run()
    
    return c.json({ success: true })
  } catch (error) {
    return c.json({ error: 'Failed to update study plan' }, 500)
  }
})

// Delete study plan
app.delete('/api/study-plans/:id', authMiddleware, async (c) => {
  try {
    const { userId } = c.get('user')
    const { env } = c
    const planId = c.req.param('id')
    
    await env.DB.prepare(
      'DELETE FROM study_plans WHERE id = ? AND user_id = ?'
    ).bind(planId, userId).run()
    
    return c.json({ success: true })
  } catch (error) {
    return c.json({ error: 'Failed to delete study plan' }, 500)
  }
})

// ============================================
// CHAT API ROUTES
// ============================================

// Get chat history
app.get('/api/chat/history', authMiddleware, async (c) => {
  try {
    const { userId } = c.get('user')
    const { env } = c
    
    const { results } = await env.DB.prepare(
      'SELECT * FROM chat_history WHERE user_id = ? ORDER BY created_at DESC LIMIT 50'
    ).bind(userId).all()
    
    return c.json({ messages: results })
  } catch (error) {
    return c.json({ error: 'Failed to fetch chat history' }, 500)
  }
})

// Send chat message (with AI response)
app.post('/api/chat', authMiddleware, async (c) => {
  try {
    const { userId } = c.get('user')
    const { env } = c
    const { message, category } = await c.req.json()
    
    if (!message) {
      return c.json({ error: 'Message is required' }, 400)
    }
    
    // AI response placeholder (will integrate OpenAI later)
    const response = `Thank you for your question: "${message}". This is a placeholder response. OpenAI integration will provide intelligent responses for career guidance, resume tips, and study advice.`
    
    // Save to database
    await env.DB.prepare(
      'INSERT INTO chat_history (user_id, message, response, category) VALUES (?, ?, ?, ?)'
    ).bind(userId, message, response, category || 'general').run()
    
    return c.json({ response, category })
  } catch (error) {
    console.error('Chat error:', error)
    return c.json({ error: 'Failed to process message' }, 500)
  }
})

// ============================================
// USER SETTINGS API ROUTES
// ============================================

// Get user settings
app.get('/api/settings', authMiddleware, async (c) => {
  try {
    const { userId } = c.get('user')
    const { env } = c
    
    const settings = await env.DB.prepare(
      'SELECT * FROM user_settings WHERE user_id = ?'
    ).bind(userId).first()
    
    return c.json({ settings })
  } catch (error) {
    return c.json({ error: 'Failed to fetch settings' }, 500)
  }
})

// Update user settings
app.put('/api/settings', authMiddleware, async (c) => {
  try {
    const { userId } = c.get('user')
    const { env } = c
    const { ai_style, notifications_enabled, theme } = await c.req.json()
    
    await env.DB.prepare(
      'UPDATE user_settings SET ai_style = ?, notifications_enabled = ?, theme = ?, updated_at = CURRENT_TIMESTAMP WHERE user_id = ?'
    ).bind(ai_style, notifications_enabled, theme, userId).run()
    
    return c.json({ success: true })
  } catch (error) {
    return c.json({ error: 'Failed to update settings' }, 500)
  }
})

// Update user profile
app.put('/api/profile', authMiddleware, async (c) => {
  try {
    const { userId } = c.get('user')
    const { env } = c
    const { name, email } = await c.req.json()
    
    if (email && !isValidEmail(email)) {
      return c.json({ error: 'Invalid email format' }, 400)
    }
    
    await env.DB.prepare(
      'UPDATE users SET name = ?, email = ?, updated_at = CURRENT_TIMESTAMP WHERE id = ?'
    ).bind(name, email, userId).run()
    
    return c.json({ success: true })
  } catch (error) {
    return c.json({ error: 'Failed to update profile' }, 500)
  }
})

// ============================================
// DASHBOARD API ROUTES
// ============================================

// Get dashboard stats
app.get('/api/dashboard/stats', authMiddleware, async (c) => {
  try {
    const { userId } = c.get('user')
    const { env } = c
    
    // Count resumes
    const resumeCount = await env.DB.prepare(
      'SELECT COUNT(*) as count FROM resumes WHERE user_id = ?'
    ).bind(userId).first()
    
    // Count study plans
    const studyPlanCount = await env.DB.prepare(
      'SELECT COUNT(*) as count FROM study_plans WHERE user_id = ?'
    ).bind(userId).first()
    
    // Count chat messages
    const chatCount = await env.DB.prepare(
      'SELECT COUNT(*) as count FROM chat_history WHERE user_id = ?'
    ).bind(userId).first()
    
    // Get recent activity
    const recentResumes = await env.DB.prepare(
      'SELECT id, title, created_at FROM resumes WHERE user_id = ? ORDER BY created_at DESC LIMIT 3'
    ).bind(userId).all()
    
    const recentPlans = await env.DB.prepare(
      'SELECT id, title, progress, created_at FROM study_plans WHERE user_id = ? ORDER BY created_at DESC LIMIT 3'
    ).bind(userId).all()
    
    return c.json({
      stats: {
        resumes: resumeCount?.count || 0,
        studyPlans: studyPlanCount?.count || 0,
        chatMessages: chatCount?.count || 0
      },
      recentActivity: {
        resumes: recentResumes.results,
        studyPlans: recentPlans.results
      }
    })
  } catch (error) {
    console.error('Dashboard stats error:', error)
    return c.json({ error: 'Failed to fetch dashboard stats' }, 500)
  }
})

// ============================================
// HTML PAGES
// ============================================

// Helper function to create HTML layout
const Layout = (props: { title: string; children: any }) => {
  return (
    <html lang="en">
      <head>
        <meta charset="UTF-8" />
        <meta name="viewport" content="width=device-width, initial-scale=1.0" />
        <title>{props.title}</title>
        <script src="https://cdn.tailwindcss.com"></script>
        <link href="https://cdn.jsdelivr.net/npm/@fortawesome/fontawesome-free@6.4.0/css/all.min.css" rel="stylesheet" />
        <script src="https://cdn.jsdelivr.net/npm/axios@1.6.0/dist/axios.min.js"></script>
      </head>
      <body class="bg-gray-50">
        {props.children}
      </body>
    </html>
  )
}

// Home page
app.get('/', (c) => {
  return c.html(
    <Layout title="AI Career & Study Assistant">
      <div class="min-h-screen">
        {/* Navigation */}
        <nav class="bg-white shadow-sm">
          <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div class="flex justify-between h-16 items-center">
              <div class="flex items-center">
                <i class="fas fa-graduation-cap text-3xl text-blue-600 mr-2"></i>
                <h1 class="text-2xl font-bold text-gray-900">AI Career Assistant</h1>
              </div>
              <div class="flex space-x-4">
                <a href="/login" class="text-gray-600 hover:text-gray-900 px-3 py-2">Login</a>
                <a href="/signup" class="bg-blue-600 text-white px-6 py-2 rounded-lg hover:bg-blue-700">Get Started</a>
              </div>
            </div>
          </div>
        </nav>

        {/* Hero Section */}
        <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20">
          <div class="text-center">
            <h2 class="text-5xl font-bold text-gray-900 mb-6">
              Your AI-Powered Career & Study Partner
            </h2>
            <p class="text-xl text-gray-600 mb-8 max-w-3xl mx-auto">
              Generate professional resumes, create personalized study plans, and get expert career guidance - all powered by artificial intelligence.
            </p>
            <div class="flex justify-center space-x-4">
              <a href="/signup" class="bg-blue-600 text-white px-8 py-3 rounded-lg text-lg font-semibold hover:bg-blue-700">
                Start Free Today
              </a>
              <a href="#features" class="bg-white text-blue-600 border-2 border-blue-600 px-8 py-3 rounded-lg text-lg font-semibold hover:bg-blue-50">
                Learn More
              </a>
            </div>
          </div>
        </div>

        {/* Features Section */}
        <div id="features" class="bg-white py-20">
          <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <h3 class="text-3xl font-bold text-center text-gray-900 mb-12">Powerful Features</h3>
            <div class="grid md:grid-cols-3 gap-8">
              <div class="text-center p-6">
                <div class="bg-blue-100 w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-4">
                  <i class="fas fa-file-alt text-3xl text-blue-600"></i>
                </div>
                <h4 class="text-xl font-bold mb-2">AI Resume Builder</h4>
                <p class="text-gray-600">Create professional resumes in minutes with AI-generated content tailored to your experience.</p>
              </div>
              
              <div class="text-center p-6">
                <div class="bg-green-100 w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-4">
                  <i class="fas fa-calendar-alt text-3xl text-green-600"></i>
                </div>
                <h4 class="text-xl font-bold mb-2">Study Planner</h4>
                <p class="text-gray-600">Get personalized study schedules and task lists optimized for your learning goals.</p>
              </div>
              
              <div class="text-center p-6">
                <div class="bg-purple-100 w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-4">
                  <i class="fas fa-comments text-3xl text-purple-600"></i>
                </div>
                <h4 class="text-xl font-bold mb-2">AI Career Chat</h4>
                <p class="text-gray-600">Chat with our AI assistant for career advice, skill improvement tips, and study guidance.</p>
              </div>
            </div>
          </div>
        </div>

        {/* CTA Section */}
        <div class="bg-blue-600 py-16">
          <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
            <h3 class="text-3xl font-bold text-white mb-4">Ready to Transform Your Career?</h3>
            <p class="text-xl text-blue-100 mb-8">Join thousands of users who have improved their careers with AI assistance.</p>
            <a href="/signup" class="bg-white text-blue-600 px-8 py-3 rounded-lg text-lg font-semibold hover:bg-gray-100">
              Create Free Account
            </a>
          </div>
        </div>

        {/* Footer */}
        <footer class="bg-gray-900 text-white py-8">
          <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
            <p>&copy; 2024 AI Career Assistant. Built with Hono + Cloudflare.</p>
          </div>
        </footer>
      </div>
    </Layout>
  )
})

// Login page
app.get('/login', (c) => {
  return c.html(
    <Layout title="Login - AI Career Assistant">
      <div class="min-h-screen flex items-center justify-center bg-gray-100 py-12 px-4 sm:px-6 lg:px-8">
        <div class="max-w-md w-full space-y-8 bg-white p-8 rounded-lg shadow-lg">
          <div>
            <div class="flex justify-center">
              <i class="fas fa-graduation-cap text-5xl text-blue-600"></i>
            </div>
            <h2 class="mt-6 text-center text-3xl font-extrabold text-gray-900">
              Sign in to your account
            </h2>
          </div>
          <form id="loginForm" class="mt-8 space-y-6">
            <div class="rounded-md shadow-sm -space-y-px">
              <div>
                <label for="email" class="sr-only">Email address</label>
                <input id="email" name="email" type="email" required 
                  class="appearance-none rounded-t-md relative block w-full px-3 py-2 border border-gray-300 placeholder-gray-500 text-gray-900 focus:outline-none focus:ring-blue-500 focus:border-blue-500 focus:z-10 sm:text-sm" 
                  placeholder="Email address" />
              </div>
              <div>
                <label for="password" class="sr-only">Password</label>
                <input id="password" name="password" type="password" required 
                  class="appearance-none rounded-b-md relative block w-full px-3 py-2 border border-gray-300 placeholder-gray-500 text-gray-900 focus:outline-none focus:ring-blue-500 focus:border-blue-500 focus:z-10 sm:text-sm" 
                  placeholder="Password" />
              </div>
            </div>

            <div id="errorMessage" class="hidden text-red-600 text-sm text-center"></div>

            <div>
              <button type="submit" 
                class="group relative w-full flex justify-center py-2 px-4 border border-transparent text-sm font-medium rounded-md text-white bg-blue-600 hover:bg-blue-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-blue-500">
                Sign in
              </button>
            </div>

            <div class="text-center">
              <a href="/signup" class="text-blue-600 hover:text-blue-500">
                Don't have an account? Sign up
              </a>
            </div>
          </form>
        </div>
      </div>

      <script dangerouslySetInnerHTML={{__html: `
        document.getElementById('loginForm').addEventListener('submit', async (e) => {
          e.preventDefault();
          const email = document.getElementById('email').value;
          const password = document.getElementById('password').value;
          const errorDiv = document.getElementById('errorMessage');
          
          try {
            const response = await axios.post('/api/auth/login', { email, password });
            if (response.data.success) {
              localStorage.setItem('token', response.data.token);
              localStorage.setItem('user', JSON.stringify(response.data.user));
              window.location.href = '/dashboard';
            }
          } catch (error) {
            errorDiv.textContent = error.response?.data?.error || 'Login failed';
            errorDiv.classList.remove('hidden');
          }
        });
      `}} />
    </Layout>
  )
})

// Signup page
app.get('/signup', (c) => {
  return c.html(
    <Layout title="Sign Up - AI Career Assistant">
      <div class="min-h-screen flex items-center justify-center bg-gray-100 py-12 px-4 sm:px-6 lg:px-8">
        <div class="max-w-md w-full space-y-8 bg-white p-8 rounded-lg shadow-lg">
          <div>
            <div class="flex justify-center">
              <i class="fas fa-graduation-cap text-5xl text-blue-600"></i>
            </div>
            <h2 class="mt-6 text-center text-3xl font-extrabold text-gray-900">
              Create your account
            </h2>
          </div>
          <form id="signupForm" class="mt-8 space-y-6">
            <div class="rounded-md shadow-sm -space-y-px">
              <div>
                <label for="name" class="sr-only">Full Name</label>
                <input id="name" name="name" type="text" required 
                  class="appearance-none rounded-t-md relative block w-full px-3 py-2 border border-gray-300 placeholder-gray-500 text-gray-900 focus:outline-none focus:ring-blue-500 focus:border-blue-500 focus:z-10 sm:text-sm" 
                  placeholder="Full Name" />
              </div>
              <div>
                <label for="email" class="sr-only">Email address</label>
                <input id="email" name="email" type="email" required 
                  class="appearance-none relative block w-full px-3 py-2 border border-gray-300 placeholder-gray-500 text-gray-900 focus:outline-none focus:ring-blue-500 focus:border-blue-500 focus:z-10 sm:text-sm" 
                  placeholder="Email address" />
              </div>
              <div>
                <label for="password" class="sr-only">Password</label>
                <input id="password" name="password" type="password" required 
                  class="appearance-none rounded-b-md relative block w-full px-3 py-2 border border-gray-300 placeholder-gray-500 text-gray-900 focus:outline-none focus:ring-blue-500 focus:border-blue-500 focus:z-10 sm:text-sm" 
                  placeholder="Password (min 6 characters)" />
              </div>
            </div>

            <div id="errorMessage" class="hidden text-red-600 text-sm text-center"></div>

            <div>
              <button type="submit" 
                class="group relative w-full flex justify-center py-2 px-4 border border-transparent text-sm font-medium rounded-md text-white bg-blue-600 hover:bg-blue-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-blue-500">
                Sign up
              </button>
            </div>

            <div class="text-center">
              <a href="/login" class="text-blue-600 hover:text-blue-500">
                Already have an account? Sign in
              </a>
            </div>
          </form>
        </div>
      </div>

      <script dangerouslySetInnerHTML={{__html: `
        document.getElementById('signupForm').addEventListener('submit', async (e) => {
          e.preventDefault();
          const name = document.getElementById('name').value;
          const email = document.getElementById('email').value;
          const password = document.getElementById('password').value;
          const errorDiv = document.getElementById('errorMessage');
          
          try {
            const response = await axios.post('/api/auth/signup', { name, email, password });
            if (response.data.success) {
              localStorage.setItem('token', response.data.token);
              localStorage.setItem('user', JSON.stringify(response.data.user));
              window.location.href = '/dashboard';
            }
          } catch (error) {
            errorDiv.textContent = error.response?.data?.error || 'Signup failed';
            errorDiv.classList.remove('hidden');
          }
        });
      `}} />
    </Layout>
  )
})

// Dashboard page - will be created in next file due to size
app.get('/dashboard', (c) => {
  return c.redirect('/static/dashboard.html')
})

app.get('/resume-builder', (c) => {
  return c.redirect('/static/resume-builder.html')
})

app.get('/study-helper', (c) => {
  return c.redirect('/static/study-helper.html')
})

app.get('/my-files', (c) => {
  return c.redirect('/static/my-files.html')
})

app.get('/profile', (c) => {
  return c.redirect('/static/profile.html')
})

app.get('/settings', (c) => {
  return c.redirect('/static/settings.html')
})

export default app
