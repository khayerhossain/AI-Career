"use client";
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { BarChart, PieChart, Users, LifeBuoy, CreditCard, Sliders } from 'lucide-react';
import { motion } from 'framer-motion';

const adminRoutes = [
  { href: '/admin', label: 'Admin Home', icon: BarChart },
  { href: '/admin/users', label: 'Users', icon: Users },
  { href: '/admin/analytics', label: 'Analytics', icon: PieChart },
  { href: '/admin/plans', label: 'Plans/Billing', icon: CreditCard },
  { href: '/admin/support', label: 'Support', icon: LifeBuoy },
  { href: '/admin/settings', label: 'Admin Settings', icon: Sliders },
];

export default function AdminSidebar() {
  const pathname = usePathname();
  return (
    <aside className="w-64 bg-gradient-to-br from-purple-900 via-purple-700 to-blue-900 text-white flex flex-col min-h-screen sticky top-0 shadow-2xl z-40">
      <div className="text-2xl font-black p-6 pb-3 flex items-center tracking-wider mx-auto text-yellow-300">
        <BarChart className="w-7 h-7 mr-2 text-yellow-300" />
        Admin Panel
      </div>
      <nav className="flex-1 p-2">
        <ul className="space-y-1">
          {adminRoutes.map(({ href, label, icon: Icon }) => {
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
                  className={`flex items-center px-4 py-3 rounded-lg font-semibold transition-colors duration-200 hover:bg-purple-700/80 hover:text-yellow-300 ${active ? 'bg-purple-800 text-yellow-300 shadow-lg' : 'text-white/80'}`}
                >
                  <Icon className="w-5 h-5 mr-3" />
                  <span>{label}</span>
                </Link>
              </motion.li>
            );
          })}
        </ul>
      </nav>
      <div className="p-6 text-xs text-yellow-100 mt-auto">Admin Only &copy; {new Date().getFullYear()}</div>
    </aside>
  );
}
