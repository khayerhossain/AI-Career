"use client";
export default function AdminSettingsPage() {
  return (
    <div>
      <div className="mb-2"><span className="inline-block px-4 py-1 rounded bg-yellow-100 text-yellow-700 font-bold text-xs">DEMO ONLY</span></div>
      <h1 className="text-2xl font-bold mb-8 text-blue-900">Site/App Settings</h1>
      <div className="grid md:grid-cols-3 gap-8 mb-12">
        <div className="bg-blue-50 rounded-xl p-7 shadow"><div className="font-bold mb-1">Feature Flags</div><p className="mb-1">Resumes: <span className="text-green-600">Enabled</span></p><p>Study Planner: <span className="text-green-600">Enabled</span></p><p>AI Chat: <span className="text-yellow-600">Beta</span></p></div>
        <div className="bg-yellow-50 rounded-xl p-7 shadow"><div className="font-bold mb-1">Site Name</div><p className="mb-1">SaaS Career Platform</p><div className="font-bold mt-4 mb-1">Support Email</div><p>support@saascareer.com</p></div>
        <div className="bg-gray-100 rounded-xl p-7 shadow"><div className="font-bold mb-1">Landing Copy</div><p>Edit the headline and hero paragraph for /</p></div>
      </div>
      <div className="mt-16 text-gray-400">* Demo static settings page.</div>
    </div>
  );
}



