"use client";
import Link from 'next/link';
import DashboardDemo from '../../dashboard/page';

export default function DashboardWithAdminLink() {
  return (
    <>
      <div className="mb-8 flex gap-4 items-center">
        <Link href="/app/admin" className="bg-gradient-to-r from-purple-700 to-yellow-400 text-white px-6 py-3 rounded-lg font-bold shadow hover:scale-105 hover:brightness-105 transition flex items-center gap-2">
          <span>Admin Dashboard</span>
        </Link>
      </div>
      <DashboardDemo />
    </>
  );
}
