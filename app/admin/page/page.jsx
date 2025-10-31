"use client";
import { Users, DollarSign, BarChart2, MessageCircle } from 'lucide-react';

export default function AdminDashboardPage() {
  return (
    <div>
      <h1 className="text-3xl font-bold mb-10 text-blue-900 flex items-center gap-3"><BarChart2 className="w-7 h-7 text-yellow-400"/>Admin Dashboard</h1>
      <div className="grid md:grid-cols-4 gap-8 mb-10">
        <div className="bg-blue-50 rounded-xl p-7 shadow flex flex-col items-center"><Users className="w-6 h-6 mb-2 text-blue-700"/><div className="text-2xl font-bold">2,178</div><div className="text-gray-800">Total Users</div></div>
        <div className="bg-yellow-50 rounded-xl p-7 shadow flex flex-col items-center"><DollarSign className="w-6 h-6 mb-2 text-yellow-600"/><div className="text-2xl font-bold">$8,203</div><div className="text-gray-800">Revenue (Mo)</div></div>
        <div className="bg-green-50 rounded-xl p-7 shadow flex flex-col items-center"><Users className="w-6 h-6 mb-2 text-green-600"/><div className="text-2xl font-bold">198</div><div className="text-gray-800">New Signups</div></div>
        <div className="bg-purple-50 rounded-xl p-7 shadow flex flex-col items-center"><MessageCircle className="w-6 h-6 mb-2 text-purple-700"/><div className="text-2xl font-bold">6</div><div className="text-gray-800">Open Tickets</div></div>
      </div>
      <div className="flex flex-wrap gap-8 mb-12">
        <div className="flex-1 min-w-[320px] bg-white rounded-xl p-6 shadow">
          <div className="font-semibold text-lg mb-2">Recent Users</div>
          <ul className="divide-y text-sm">
            <li className="py-2 flex justify-between"><span>Sarah Smith</span><span className="text-gray-400">2h ago</span></li>
            <li className="py-2 flex justify-between"><span>Priya Dewitt</span><span className="text-gray-400">4h ago</span></li>
            <li className="py-2 flex justify-between"><span>Jacob Lee</span><span className="text-gray-400">7h ago</span></li>
          </ul>
        </div>
        <div className="flex-1 min-w-[320px] bg-white rounded-xl p-6 shadow">
          <div className="font-semibold text-lg mb-2">Latest Support Tickets</div>
          <ul className="divide-y text-sm">
            <li className="py-2 flex justify-between"><span>PDF Export not working</span><span className="text-gray-400">Open</span></li>
            <li className="py-2 flex justify-between"><span>Question about billing</span><span className="text-yellow-500">Pending</span></li>
            <li className="py-2 flex justify-between"><span>Resume preview bug</span><span className="text-green-500">Closed</span></li>
          </ul>
        </div>
      </div>
      <div className="bg-white rounded-xl p-8 shadow flex flex-col md:flex-row gap-8 justify-between items-center">
        <div className="flex-1">
          <div className="font-bold mb-2">Signups Last 30 Days</div>
          <div className="w-full h-24 bg-blue-100 rounded transition animate-pulse"/>
        </div>
        <div className="flex-1">
          <div className="font-bold mb-2">Revenue Trend</div>
          <div className="w-full h-24 bg-yellow-100 rounded transition animate-pulse"/>
        </div>
      </div>
    </div>
  );
}
