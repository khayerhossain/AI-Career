"use client";
export default function AdminSupportPage() {
  const tickets = [
    { subject: 'PDF Export not working', user: 'Sarah', status: 'Open', last: '8m ago' },
    { subject: 'Upgrade question', user: 'Jacob', status: 'Pending', last: '1h ago' },
    { subject: 'Resume preview bug', user: 'Priya', status: 'Closed', last: '2d ago' },
  ];
  return (
    <div>
      <div className="mb-2"><span className="inline-block px-4 py-1 rounded bg-yellow-100 text-yellow-700 font-bold text-xs">DEMO ONLY</span></div>
      <h1 className="text-2xl font-bold mb-8 text-blue-900">Support/Feedback Center</h1>
      <table className="w-full bg-white shadow rounded-xl divide-y">
        <thead className="bg-purple-50">
          <tr className="text-left">
            <th className="py-3 px-5">Subject</th>
            <th className="py-3 px-5">User</th>
            <th className="py-3 px-5">Status</th>
            <th className="py-3 px-5">Last Updated</th>
            <th className="py-3 px-5">Actions</th>
          </tr>
        </thead>
        <tbody>
          {tickets.map((t,i) => (
            <tr className="hover:bg-purple-50 transition" key={i}>
              <td className="py-2 px-5 font-semibold">{t.subject}</td>
              <td className="py-2 px-5">{t.user}</td>
              <td className={"py-2 px-5 " + (t.status === 'Open' ? 'text-green-600' : t.status === 'Closed' ? 'text-gray-400' : 'text-yellow-600')}>{t.status}</td>
              <td className="py-2 px-5">{t.last}</td>
              <td className="py-2 px-5 flex gap-3"><button className="text-xs text-green-600 hover:underline">Resolve</button></td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}



