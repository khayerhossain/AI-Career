"use client";
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { LayoutDashboard, BarChart, FileText, BookOpen, CreditCard, Settings, Home, Bell, User, Folder, Award, Calendar, MessageCircle, Search, Brain } from 'lucide-react';
import { motion } from 'framer-motion';

const routes = [
  { href: '/app', label: 'Overview', icon: Home },
  { href: '/app/dashboard', label: 'Dashboard', icon: LayoutDashboard },
  { href: '/app/resume-builder', label: 'Resume Builder', icon: FileText },
  { href: '/app/study-helper', label: 'Study Helper', icon: BookOpen },
  { href: '/app/subscriptions', label: 'Subscriptions', icon: CreditCard },
  { href: '/app/settings', label: 'Settings', icon: Settings },
];
const extraRoutes = [
  { href: '/app/profile', label: 'Profile', icon: User },
  { href: '/app/notifications', label: 'Notifications', icon: Bell },
  { href: '/app/files', label: 'Files', icon: Folder },
  { href: '/app/achievements', label: 'Achievements', icon: Award },
  { href: '/app/calendar', label: 'Calendar', icon: Calendar },
  { href: '/app/cover-letter', label: 'AI Cover Letter', icon: FileText },
  { href: '/app/career-ai', label: 'Career Q&A', icon: MessageCircle },
  { href: '/app/interview-prep', label: 'Interview Prep', icon: Brain },
  { href: '/app/job-tools', label: 'Job Tools', icon: Search },
  { href: '/app/resume-analyzer', label: 'Resume Analyzer', icon: Award },
];

export default function UserSidebar() {
  const pathname = usePathname();
  return (
    <aside className="w-64 bg-gradient-to-br from-blue-900 via-blue-700 to-purple-900 text-white flex flex-col min-h-screen sticky top-0 shadow-2xl z-40">
      <div className="text-2xl font-black p-6 pb-3 flex items-center tracking-wider mx-auto">
        <BarChart className="w-7 h-7 mr-2 text-yellow-300" />
        AI Career
      </div>
      <nav className="flex-1 p-2">
        <ul className="space-y-1 mb-6">
          {routes.map(({ href, label, icon: Icon }) => {
            const active = pathname === href;
            return (
              <motion.li
                key={href}
                initial={{ opacity: 0, x: -10 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: 0.04 }}
              >
                <Link
                  href={href}
                  className={`flex items-center px-4 py-3 rounded-lg font-semibold transition-colors duration-200 hover:bg-blue-700/80 hover:text-yellow-300 ${active ? 'bg-blue-800 text-yellow-300 shadow-lg' : 'text-white/80'}`}
                >
                  <Icon className="w-5 h-5 mr-3" />
                  <span>{label}</span>
                </Link>
              </motion.li>
            );
          })}
        </ul>
        <div className="mb-3 px-4 pt-2 pb-1 font-bold uppercase text-xs tracking-wider text-yellow-300/60 border-t border-blue-800">More</div>
        <ul className="space-y-1">
          {extraRoutes.map(({ href, label, icon: Icon }) => {
            const active = pathname === href;
            return (
              <motion.li
                key={href}
                initial={{ opacity: 0, x: -10 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: 0.04 }}
              >
                <Link
                  href={href}
                  className={`flex items-center px-4 py-3 rounded-lg font-semibold transition-colors duration-200 hover:bg-purple-700/70 hover:text-yellow-300 ${active ? 'bg-purple-900 text-yellow-300 shadow-lg' : 'text-white/80'}`}
                >
                  <Icon className="w-5 h-5 mr-3" />
                  <span>{label}</span>
                </Link>
              </motion.li>
            );
          })}
        </ul>
      </nav>
      <div className="p-6 text-xs text-white/50 mt-auto">SaaS Starter &copy; {new Date().getFullYear()}</div>
    </aside>
  );
}
