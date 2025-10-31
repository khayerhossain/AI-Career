"use client";
export default function AdminUsersPage() {
  const users = [
    { name: 'Sarah Smith', email: 'sarah@demo.com', role: 'User', status: 'Active', last: '2h ago' },
    { name: 'Jacob Lee', email: 'jacob@demo.com', role: 'Pro', status: 'Active', last: '12m ago' },
    { name: 'Priya Dewitt', email: 'priya@demo.com', role: 'Admin', status: 'Active', last: '1m ago' },
    { name: 'Alex Chen', email: 'alex@demo.com', role: 'User', status: 'Inactive', last: '8d ago' },
  ];
  return (
    <div>
      <div className="mb-2"><span className="inline-block px-4 py-1 rounded bg-yellow-100 text-yellow-700 font-bold text-xs">DEMO ONLY</span></div>
      <h1 className="text-2xl font-bold mb-8 text-blue-900">User Management</h1>
      <table className="w-full bg-white shadow rounded-xl divide-y">
        <thead className="bg-blue-50">
          <tr className="text-left">
            <th className="py-3 px-5">Name</th>
            <th className="py-3 px-5">Email</th>
            <th className="py-3 px-5">Role</th>
            <th className="py-3 px-5">Status</th>
            <th className="py-3 px-5">Last Active</th>
            <th className="py-3 px-5">Actions</th>
          </tr>
        </thead>
        <tbody>
          {users.map((u,i) => (
            <tr className="hover:bg-blue-50 transition" key={i}>
              <td className="py-2 px-5 font-semibold">{u.name}</td>
              <td className="py-2 px-5">{u.email}</td>
              <td className="py-2 px-5">{u.role}</td>
              <td className={"py-2 px-5 " + (u.status === 'Active' ? 'text-green-600' : 'text-gray-400')}>{u.status}</td>
              <td className="py-2 px-5">{u.last}</td>
              <td className="py-2 px-5 flex gap-3"><button className="text-xs text-blue-700 hover:underline">Edit</button><button className="text-xs text-red-600 hover:underline">Block</button></td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}



