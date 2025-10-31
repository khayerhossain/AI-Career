"use client";
export default function FilesPage() {
  const files = [
    { id: 1, name: "Frontend Resume", type: "Resume", date: "2024-06-01" },
    { id: 2, name: "React Study Plan", type: "Study Plan", date: "2024-05-24" },
    { id: 3, name: "Backend Resume", type: "Resume", date: "2024-03-15" },
  ];
  return (
    <div className="max-w-3xl mx-auto">
      <h1 className="text-2xl font-bold mb-6 text-blue-900">My Files</h1>
      <div className="grid md:grid-cols-2 gap-6">
        {files.map(f => (
          <div key={f.id} className="rounded-xl p-6 bg-blue-50 shadow flex flex-col justify-between">
            <div className="mb-2 font-bold text-lg text-blue-800">{f.name}</div>
            <div className="mb-1">Type: <span className="font-semibold">{f.type}</span></div>
            <div className="mb-4 text-xs text-gray-400">Created: {f.date}</div>
            <div className="flex gap-2">
              <button className="flex-1 px-4 py-2 text-white bg-blue-600 rounded font-bold shadow hover:bg-blue-800">View Details</button>
              <button disabled className="flex-1 px-4 py-2 text-gray-400 bg-gray-200 rounded font-bold cursor-not-allowed">Delete</button>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}



