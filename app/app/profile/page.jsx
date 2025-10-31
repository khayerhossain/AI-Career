"use client";
export default function ProfilePage() {
  return (
    <div className="max-w-xl mx-auto">
      <h1 className="text-2xl font-bold mb-6 text-blue-900">User Profile</h1>
      <div className="bg-white rounded-xl shadow-lg p-8 flex flex-col items-center mb-6">
        <div className="w-24 h-24 rounded-full bg-blue-100 flex items-center justify-center text-4xl text-blue-700 mb-4">U</div>
        <div className="text-lg font-semibold mb-2">Sarah User (Demo)</div>
        <div className="text-gray-600 mb-1">sarah@example.com</div>
        <button className="mt-4 px-6 py-2 rounded bg-blue-600 text-white hover:bg-blue-800 transition font-bold">Edit Profile</button>
      </div>
      <div className="bg-white rounded-xl shadow p-6">
        <div className="font-semibold mb-2">Change Password (demo)</div>
        <input type="password" disabled placeholder="Current Password" className="input-field mb-3" />
        <input type="password" disabled placeholder="New Password" className="input-field mb-3" />
        <input type="password" disabled placeholder="Confirm Password" className="input-field mb-3" />
        <button className="w-full bg-gray-300 text-gray-500 py-3 font-bold rounded-lg" disabled>Change Password</button>
      </div>
    </div>
  );
}



