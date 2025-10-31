"use client";
export default function AdminPlansPage() {
  const plans = [
    { user: 'Sarah Smith', plan: 'Pro', status: 'Active', renew: '2024-07-04', usage: '3 resumes' },
    { user: 'Jacob Lee', plan: 'Free', status: 'Inactive', renew: '-', usage: '1 resume' },
    { user: 'Priya Dewitt', plan: 'Enterprise', status: 'Active', renew: '2024-08-01', usage: '22 resumes' },
  ];
  return (
    <div>
      <div className="mb-2"><span className="inline-block px-4 py-1 rounded bg-yellow-100 text-yellow-700 font-bold text-xs">DEMO ONLY</span></div>
      <h1 className="text-2xl font-bold mb-8 text-blue-900">Plan/Subscription Management</h1>
      <table className="w-full bg-white shadow rounded-xl divide-y">
        <thead className="bg-yellow-50">
          <tr className="text-left">
            <th className="py-3 px-5">User</th>
            <th className="py-3 px-5">Plan</th>
            <th className="py-3 px-5">Status</th>
            <th className="py-3 px-5">Next Renew</th>
            <th className="py-3 px-5">Usage</th>
            <th className="py-3 px-5">Actions</th>
          </tr>
        </thead>
        <tbody>
          {plans.map((p,i) => (
            <tr className="hover:bg-yellow-50 transition" key={i}>
              <td className="py-2 px-5 font-semibold">{p.user}</td>
              <td className="py-2 px-5">{p.plan}</td>
              <td className={"py-2 px-5 " + (p.status === 'Active' ? 'text-green-600' : 'text-gray-400')}>{p.status}</td>
              <td className="py-2 px-5">{p.renew}</td>
              <td className="py-2 px-5">{p.usage}</td>
              <td className="py-2 px-5 flex gap-3"><button className="text-xs text-blue-700 hover:underline">Upgrade</button><button className="text-xs text-gray-500 hover:underline">Downgrade</button></td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}



