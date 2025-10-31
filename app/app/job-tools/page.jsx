"use client";
export default function JobToolsPage() {
  const tools = [
    { label: 'LinkedIn Jobs', desc: 'Trusted job search platform.' },
    { label: 'Indeed', desc: 'Largest job aggregator with resume upload.' },
    { label: 'Remote OK', desc: 'Remote jobs worldwide.' },
    { label: 'AngelList Talent', desc: 'Startup and tech jobs.' },
  ];
  return (
    <div className="max-w-2xl mx-auto">
      <h1 className="text-2xl font-bold mb-6 text-blue-900">Job Search Tools</h1>
      <input className="input-field mb-4" placeholder="Search tools..." />
      <div className="grid gap-6">
        {tools.map((t,i) => (
          <div key={i} className="rounded-xl p-6 bg-white shadow flex flex-col">
            <div className="font-bold text-blue-800 text-lg mb-1">{t.label}</div>
            <div className="mb-2 text-sm text-gray-500">{t.desc}</div>
            <button className="w-max py-1 px-4 text-white rounded bg-blue-700 hover:bg-blue-900 font-semibold text-sm mt-1">Visit</button>
          </div>
        ))}
      </div>
    </div>
  );
}



