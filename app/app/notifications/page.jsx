"use client";
export default function NotificationsPage() {
  const notifications = [
    { id: 1, text: "Resume exported successfully!", time: "5m ago", unread: true },
    { id: 2, text: "Welcome to the platform!", time: "2h ago", unread: false },
    { id: 3, text: "Your subscription is about to expire.", time: "1d ago", unread: true },
  ];
  return (
    <div className="max-w-2xl mx-auto">
      <h1 className="text-2xl font-bold mb-6 text-blue-900">Notifications</h1>
      <div className="space-y-4">
        {notifications.map(n => (
          <div key={n.id} className={`rounded-xl shadow p-6 flex justify-between items-center ${n.unread ? 'bg-yellow-100 border-l-4 border-yellow-400' : 'bg-white'}`}>
            <div>
              <div className={`font-semibold ${n.unread ? 'text-yellow-800' : 'text-gray-800'}`}>{n.text}</div>
              <div className="text-xs text-gray-400 mt-1">{n.time}</div>
            </div>
            <button className="text-gray-400 hover:text-red-600">✕</button>
          </div>
        ))}
      </div>
    </div>
  );
}



