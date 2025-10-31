"use client";
export default function AdminAnalyticsPage() {
  return (
    <div>
      <div className="mb-2"><span className="inline-block px-4 py-1 rounded bg-yellow-100 text-yellow-700 font-bold text-xs">DEMO ONLY</span></div>
      <h1 className="text-2xl font-bold mb-8 text-blue-900">Site Analytics</h1>
      <div className="grid md:grid-cols-3 gap-8 mb-12">
        <div className="bg-blue-50 rounded-xl p-7 shadow flex flex-col items-center">
          <div className="font-semibold text-lg mb-2">Signups Over Time (demo)</div>
          <div className="h-32 w-full rounded bg-blue-100 animate-pulse"/>
        </div>
        <div className="bg-yellow-50 rounded-xl p-7 shadow flex flex-col items-center">
          <div className="font-semibold text-lg mb-2">Revenue Trend (demo)</div>
          <div className="h-32 w-full rounded bg-yellow-100 animate-pulse"/>
        </div>
        <div className="bg-purple-50 rounded-xl p-7 shadow flex flex-col items-center">
          <div className="font-semibold text-lg mb-2">Active Users (demo)</div>
          <div className="h-32 w-full rounded bg-purple-100 animate-pulse"/>
        </div>
      </div>
      <div className="mt-16 text-gray-400">* This is static placeholder data for demo only.</div>
    </div>
  );
}



