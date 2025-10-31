"use client";
export default function CalendarPage() {
  const items = [
    { date: '2024-07-01', label: 'Resume Review', desc: 'Book a review session with AI coach.' },
    { date: '2024-06-24', label: 'Study Goal: React Completed', desc: 'Finish React mastery and submit project.' },
    { date: '2024-06-15', label: 'AI Consultation', desc: 'Ask career questions in AI live chat.' },
  ];
  return (
    <div className="max-w-2xl mx-auto">
      <h1 className="text-2xl font-bold mb-6 text-blue-900">Calendar / Timeline</h1>
      <div className="space-y-6 border-l-4 border-blue-200 pl-6 relative mt-6">
        {items.map((item, i) => (
          <div key={i} className="pl-4 relative">
            <div className="absolute -left-[35px] top-1 rounded-full bg-blue-500 w-4 h-4 border-4 border-blue-100" />
            <div className="text-xs text-gray-400 mb-1">{item.date}</div>
            <div className="text-lg font-bold mb-1 text-blue-800">{item.label}</div>
            <div className="text-gray-700 mb-2">{item.desc}</div>
          </div>
        ))}
      </div>
    </div>
  );
}



