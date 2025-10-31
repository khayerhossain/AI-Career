"use client";
export default function AchievementsPage() {
  const badges = [
    { id: 1, label: 'First Resume', icon: '📄', color: 'bg-blue-100' },
    { id: 2, label: 'First Study Plan', icon: '🧠', color: 'bg-purple-100' },
    { id: 3, label: 'Daily Streak 7d', icon: '🔥', color: 'bg-yellow-100' },
    { id: 4, label: 'Pro Subscriber', icon: '⭐', color: 'bg-yellow-200' },
  ];
  return (
    <div className="max-w-3xl mx-auto">
      <h1 className="text-2xl font-bold mb-6 text-blue-900">Achievements & Badges</h1>
      <div className="grid md:grid-cols-4 gap-6">
        {badges.map(b => (
          <div key={b.id} className={`rounded-xl p-6 flex flex-col items-center shadow ${b.color}`}>
            <div className="text-4xl mb-2">{b.icon}</div>
            <div className="font-bold text-lg text-blue-800">{b.label}</div>
          </div>
        ))}
      </div>
    </div>
  );
}



