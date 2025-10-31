"use client";
import { FileText, BookOpen, BarChartBig, Sparkles } from 'lucide-react';
import Link from 'next/link';
import { motion } from 'framer-motion';

const stats = [
  { label: 'Resumes Created', value: '5', icon: FileText, color: 'text-blue-700' },
  { label: 'Study Plans', value: '3', icon: BookOpen, color: 'text-purple-700' },
];
const activity = [
  { label: 'Resume Updated', date: '2024-06-17', icon: FileText },
  { label: 'Plan Made', date: '2024-06-15', icon: BookOpen },
];

export default function OverviewPage() {
  return (
    <div>
      <div className="flex items-center gap-3 mb-8">
        <BarChartBig className="w-8 h-8 text-blue-700" />
        <h1 className="text-3xl font-extrabold tracking-tight">Overview</h1>
      </div>
      <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: .8 }} className="mb-12 rounded-xl p-8 bg-gradient-to-br from-blue-100 via-purple-100 to-yellow-50 shadow-lg">
        <h2 className="text-2xl font-bold mb-2">Welcome back!</h2>
        <p className="mb-5">Quick access to your most important stats and activity. Start a new resume or learning plan now!</p>
        <div className="flex gap-4 flex-wrap">
          <Link href="/resume-builder" className="bg-blue-700 text-white py-2 px-6 rounded-lg text-lg font-medium shadow hover:bg-blue-800 transition">New Resume</Link>
          <Link href="/study-helper" className="bg-purple-700 text-white py-2 px-6 rounded-lg text-lg font-medium shadow hover:bg-purple-800 transition">New Study Plan</Link>
        </div>
      </motion.div>
      <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mb-12">
        {stats.map((s,i) => (
          <motion.div key={i} whileHover={{scale:1.04}} className="rounded-lg bg-white shadow p-6 flex items-center gap-4">
            <s.icon className={`w-10 h-10 ${s.color}`} />
            <div>
              <div className="text-3xl font-bold">{s.value}</div>
              <div className="text-gray-600 font-medium">{s.label}</div>
            </div>
          </motion.div>
        ))}
      </div>
      <div className="mb-10">
        <div className="mb-4 flex gap-2 items-center text-lg font-semibold"><Sparkles className="w-5 h-5 text-yellow-500"/>Recent Activity</div>
        <ul className="divide-y rounded-lg bg-white shadow">
          {activity.map((a,i) => (
            <li key={i} className="flex gap-4 items-center px-6 py-4 hover:bg-blue-50 transition">
              <a.icon className="w-6 h-6 text-blue-500"/>
              <span className="flex-1">{a.label}</span>
              <span className="text-gray-500 text-sm">{a.date}</span>
            </li>
          ))}
        </ul>
      </div>
    </div>
  );
}
