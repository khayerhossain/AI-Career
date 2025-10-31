"use client";
import Link from 'next/link';

export default function DashboardDemo() {
  // Demo stats and activity
  const demoStats = [
    { label: 'Resumes Created', value: 2 },
    { label: 'Study Plans', value: 1 },
    { label: 'AI Conversations', value: 4 },
  ];
  const demoActivity = [
    { type: 'Resume', title: 'Frontend Engineer Resume', date: '2024-06-01' },
    { type: 'Study Plan', title: 'React Mastery', date: '2024-05-28' },
  ];
  return (
    <main className="min-h-screen bg-gray-50">
      {/* NavBar */}
      <header className="bg-white/90 shadow-lg py-4 px-6 flex justify-between items-center sticky top-0 z-30">
        <div className="text-2xl font-extrabold text-blue-800 tracking-tight">AI Career Platform</div>
        <nav className="space-x-4">
          <Link href="/" className="btn-secondary">Landing</Link>
          <Link href="/dashboard" className="btn-primary">Dashboard</Link>
          <Link href="/resume-builder" className="btn-secondary">Resume Builder</Link>
          <Link href="/study-helper" className="btn-secondary">Study Helper</Link>
        </nav>
      </header>
      <section className="max-w-4xl mx-auto py-10 px-4">
        <h2 className="text-xl font-bold mb-6 text-blue-700">Quick Stats</h2>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-12">
          {demoStats.map((stat, idx) => (
            <div key={idx} className="bg-blue-50 rounded-lg p-6 shadow flex flex-col text-center">
              <span className="text-3xl font-extrabold text-blue-700 mb-2">{stat.value}</span>
              <span className="text-blue-900 font-medium">{stat.label}</span>
            </div>
          ))}
        </div>
        <h2 className="text-xl font-bold mb-2 text-blue-700">Recent Activity</h2>
        <div className="space-y-2 mb-8">
          {demoActivity.map((act, idx) => (
            <div key={idx} className="rounded border p-4 flex justify-between bg-white shadow-sm">
              <div>
                <span className="block font-semibold text-blue-800">{act.type}:</span>
                <span>{act.title}</span>
              </div>
              <span className="text-gray-500 text-sm">{act.date}</span>
            </div>
          ))}
        </div>
        <div className="flex gap-4 mt-8">
          <Link href="/resume-builder" className="btn-primary flex-1 text-center">Go to Resume Builder</Link>
          <Link href="/study-helper" className="btn-secondary flex-1 text-center">Go to Study Helper</Link>
        </div>
      </section>
    </main>
  );
}

