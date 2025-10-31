import Link from 'next/link';

export default function HomePage() {
  return (
    <main className="min-h-screen flex flex-col bg-gradient-to-br from-blue-700 to-purple-800">
      {/* Navbar */}
      <header className="w-full py-5 px-8 flex justify-between items-center bg-white/70 shadow-lg sticky top-0 z-50">
        <div className="font-black text-2xl text-blue-800 tracking-tight">SaaS Career</div>
        <nav className="hidden md:flex gap-8 text-lg font-semibold">
          <Link href="/" className="hover:text-blue-800 transition">Home</Link>
          <Link href="#features" className="hover:text-blue-800 transition">Features</Link>
          <Link href="/subscriptions" className="hover:text-blue-800 transition">Pricing</Link>
          <Link href="/admin" className="hover:text-purple-800 text-purple-800 font-bold transition">Admin</Link>
          <Link href="#about" className="hover:text-blue-800 transition">About</Link>
          <Link href="#faq" className="hover:text-blue-800 transition">FAQ</Link>
          <Link href="/login" className="text-blue-800 hover:underline">Login</Link>
          <Link href="/register" className="text-white bg-blue-700 px-5 py-2 rounded-lg ml-2 hover:bg-blue-900 transition">Register</Link>
        </nav>
        <Link href="/app" className="ml-8 py-2.5 px-7 bg-gradient-to-r from-purple-500 to-yellow-400 rounded-xl text-lg font-extrabold shadow text-white hover:brightness-110 transition">Launch App</Link>
      </header>

      {/* Hero */}
      <section className="flex-1 flex flex-col justify-center items-center py-28 md:py-40 text-center ">
        <h1 className="text-5xl md:text-7xl font-black text-white drop-shadow-xl mb-6">AI Career Success Platform</h1>
        <p className="text-lg md:text-2xl text-blue-100 max-w-3xl mx-auto mb-10">Effortlessly build resumes, plan studies, track your career, and grow fast with our modern AI-powered app. Try for free!</p>
        <div className="flex flex-wrap justify-center gap-5 mt-8">
          <Link href="/app" className="bg-yellow-400 hover:bg-yellow-300 rounded-lg px-8 py-4 font-bold text-xl shadow-lg transition">Start for Free</Link>
          <Link href="/subscriptions" className="bg-white text-blue-800 rounded-lg px-8 py-4 font-bold text-xl shadow-lg transition hover:bg-blue-100">View Pricing</Link>
              </div>
      </section>

      {/* Features */}
      <section id="features" className="py-24 bg-white mt-[-2rem] z-10 relative shadow-inner">
        <div className="max-w-6xl mx-auto px-4">
          <h2 className="text-4xl font-extrabold text-center text-blue-900 mb-12">Features</h2>
          <div className="grid md:grid-cols-3 gap-10">
            <div className="rounded-2xl p-8 shadow bg-blue-100 text-center">
              <div className="text-5xl mb-4">📄</div>
              <h3 className="font-bold text-xl mb-2">Smart Resume Builder</h3>
              <p>Edit, export, and craft standout resumes AI-assisted and template-free.</p>
            </div>
            <div className="rounded-2xl p-8 shadow bg-purple-100 text-center">
              <div className="text-5xl mb-4">🧠</div>
              <h3 className="font-bold text-xl mb-2">AI Study Planner</h3>
              <p>Custom study plans, reminders, and learning progress tailored to you.</p>
                </div>
            <div className="rounded-2xl p-8 shadow bg-yellow-100 text-center">
              <div className="text-5xl mb-4">📊</div>
              <h3 className="font-bold text-xl mb-2">Career Dashboard</h3>
              <p>All resumes, stats, goals, and insights in one clear, beautiful dashboard.</p>
            </div>
          </div>
        </div>
      </section>

      {/* How It Works Section */}
      <section className="py-24 bg-gradient-to-br from-white to-blue-50">
        <div className="max-w-5xl mx-auto px-4 text-center">
          <h2 className="text-4xl font-extrabold text-blue-900 mb-10">How It Works</h2>
          <ul className="grid md:grid-cols-3 gap-8">
            <li className="bg-white rounded-xl p-7 shadow-lg flex flex-col items-center animate-fade-up">
              <div className="text-blue-600 text-4xl mb-4">1.</div>
              <h3 className="font-bold text-lg mb-2">Sign Up</h3>
              <p>Create a free account—no credit card required to get started!</p>
            </li>
            <li className="bg-white rounded-xl p-7 shadow-lg flex flex-col items-center animate-fade-up">
              <div className="text-purple-600 text-4xl mb-4">2.</div>
              <h3 className="font-bold text-lg mb-2">Build & Plan</h3>
              <p>Use our AI-powered tools to make resumes and study plans.</p>
            </li>
            <li className="bg-white rounded-xl p-7 shadow-lg flex flex-col items-center animate-fade-up">
              <div className="text-yellow-600 text-4xl mb-4">3.</div>
              <h3 className="font-bold text-lg mb-2">Grow & Succeed</h3>
              <p>Track your journey, get guidance, and launch your best career.</p>
            </li>
          </ul>
        </div>
      </section>

      {/* Integrations Section */}
      <section className="py-24 bg-white border-b">
        <div className="max-w-6xl mx-auto px-4 text-center">
          <h2 className="text-4xl font-extrabold text-blue-900 mb-10">Integrations</h2>
          <p className="mb-10">Connect your data with popular apps and services</p>
          <div className="flex gap-6 justify-center flex-wrap">
            <span className="bg-blue-100 px-6 py-3 rounded-full font-bold">LinkedIn</span>
            <span className="bg-purple-100 px-6 py-3 rounded-full font-bold">GitHub</span>
            <span className="bg-yellow-100 px-6 py-3 rounded-full font-bold">Google Drive</span>
            <span className="bg-green-100 px-6 py-3 rounded-full font-bold">Notion</span>
            <span className="bg-pink-100 px-6 py-3 rounded-full font-bold">Slack</span>
          </div>
        </div>
      </section>

      {/* Customers Section */}
      <section className="py-24 bg-gradient-to-bl from-blue-50 to-purple-100">
        <div className="max-w-6xl mx-auto px-4">
          <h2 className="text-4xl font-extrabold text-blue-900 text-center mb-10">Our Users Get Results</h2>
          <div className="flex flex-wrap justify-center gap-8">
            <div className="bg-white rounded-xl shadow p-6 w-80 text-center">
              <div className="text-4xl mb-3">👩‍💼</div>
              <h3 className="font-semibold text-lg mb-1">Sarah (Software Dev)</h3>
              <p className="text-gray-600">"The resume builder got me interviews I never dreamed of — and it's gorgeous!"</p>
            </div>
            <div className="bg-white rounded-xl shadow p-6 w-80 text-center">
              <div className="text-4xl mb-3">🎓</div>
              <h3 className="font-semibold text-lg mb-1">Jacob (Student)</h3>
              <p className="text-gray-600">"The study planner keeps me focused and lets me see real progress."</p>
          </div>
            <div className="bg-white rounded-xl shadow p-6 w-80 text-center">
              <div className="text-4xl mb-3">🤝</div>
              <h3 className="font-semibold text-lg mb-1">Priya (Product Mgr)</h3>
              <p className="text-gray-600">"All my work and upskilling is in one dashboard—cleanest UX of any career app!"</p>
                </div>
          </div>
        </div>
      </section>

      {/* Benefits Section */}
      <section className="py-24 bg-white border-b">
        <div className="max-w-6xl mx-auto px-4 grid md:grid-cols-3 gap-8 text-center">
          <div className="rounded-2xl shadow-lg p-8 bg-blue-100">
            <div className="text-4xl mb-4">🌟</div>
            <h3 className="font-bold text-lg mb-2">Save Time</h3>
            <p>No more fiddling with templates: it’s all automated and AI-powered.</p>
                    </div>
          <div className="rounded-2xl shadow-lg p-8 bg-purple-100">
            <div className="text-4xl mb-4">🔒</div>
            <h3 className="font-bold text-lg mb-2">Secure & Private</h3>
            <p>Your data is encrypted and always yours to control.</p>
              </div>
          <div className="rounded-2xl shadow-lg p-8 bg-yellow-100">
            <div className="text-4xl mb-4">🚀</div>
            <h3 className="font-bold text-lg mb-2">Career Growth</h3>
            <p>See your goals, plan your moves, visualize your next big step.</p>
          </div>
        </div>
      </section>

      {/* About Us Section */}
      <section id="about" className="py-24 bg-gradient-to-tr from-purple-100 to-blue-50">
        <div className="max-w-4xl mx-auto px-4 text-center">
          <h2 className="text-4xl font-bold mb-5 text-blue-900">About Us</h2>
          <p className="text-lg text-gray-700 mb-8">We're driven to democratize career growth—AI for everyone. We craft beautiful, dead-simple tools with world-class security and accessibility, loved by students, professionals, and hiring teams.</p>
          </div>
      </section>

      {/* FAQ Section */}
      <section id="faq" className="py-24 bg-white border-b">
        <div className="max-w-5xl mx-auto px-4">
          <h2 className="text-4xl font-bold text-center mb-10 text-blue-900">FAQ</h2>
          <ul className="space-y-6">
            <li>
              <h3 className="font-bold text-lg">Is it free?</h3>
              <p>Yes, you can use all core features for free. Pro options are in the Pricing page.</p>
            </li>
            <li>
              <h3 className="font-bold text-lg">Can I export my resumes?</h3>
              <p>Yes! Download as PDF or copy your resume anytime.</p>
            </li>
            <li>
              <h3 className="font-bold text-lg">Where can I access my data?</h3>
              <p>Your dashboard consolidates all your activity and files in one place after you sign in.</p>
            </li>
            <li>
              <h3 className="font-bold text-lg">How do I get support?</h3>
              <p>Contact us via email or our support chat (coming soon!).</p>
            </li>
          </ul>
        </div>
      </section>

      {/* CTA Banner */}
      <section className="py-16 px-4 text-center bg-gradient-to-r from-yellow-200 to-yellow-100 mt-12 shadow-md">
        <h2 className="text-3xl font-bold text-blue-900 mb-4">Ready for your best job ever?</h2>
        <Link href="/app" className="inline-block bg-blue-700 text-white font-bold rounded-full px-10 py-4 text-2xl drop-shadow-xl hover:bg-blue-900 transition">Launch the Platform</Link>
      </section>

      {/* Contact Section */}
      <section className="py-24 bg-white border-b">
        <div className="max-w-2xl mx-auto px-4 text-center">
          <h2 className="text-4xl font-bold mb-5 text-blue-900">Contact Us</h2>
          <p className="mb-4">Reach out via email at <a className="text-blue-700 underline" href="mailto:support@saascareer.com">support@saascareer.com</a> or message us on LinkedIn.</p>
        </div>
      </section>

      {/* Footer */}
      <footer className="py-10 w-full bg-blue-900 text-white mt-auto">
        <div className="max-w-6xl mx-auto flex flex-col md:flex-row items-center justify-between px-4">
          <div className="font-black text-xl tracking-wider mb-2 md:mb-0">SaaS Career &copy; {new Date().getFullYear()}</div>
          <div className="flex gap-4 text-sm">
            <a className="hover:underline" href="/subscriptions">Pricing</a>
            <a className="hover:underline" href="#about">About</a>
            <a className="hover:underline" href="#faq">FAQ</a>
            <a className="hover:underline" href="/app">Launch App</a>
          </div>
        </div>
      </footer>
    </main>
  );
}

