"use client";

import { useState } from 'react';
import Link from 'next/link';

export default function StudyHelperDemo() {
  const [plan, setPlan] = useState({
    title: '',
    subjects: '',
    tasks: [''],
    weekly: null,
  });
  const days = ['Monday','Tuesday','Wednesday','Thursday','Friday','Saturday','Sunday'];
  function handleGenerate() {
    if (!plan.subjects.trim()) return;
    const subjects = plan.subjects.split(',').map(s => s.trim()).filter(Boolean);
    let weekly = {};
    days.forEach(day => { weekly[day] = subjects.map(sub=>`Study ${sub}`)});
    setPlan(p => ({ ...p, weekly }));
  }
  return (
    <main className="min-h-screen bg-white">
      <header className="bg-white/90 shadow-lg py-4 px-6 flex justify-between items-center sticky top-0 z-30">
        <div className="text-2xl font-extrabold text-blue-800 tracking-tight">AI Career Platform</div>
        <nav className="space-x-4">
          <Link href="/" className="btn-secondary">Landing</Link>
          <Link href="/dashboard" className="btn-secondary">Dashboard</Link>
          <Link href="/resume-builder" className="btn-secondary">Resume Builder</Link>
          <Link href="/study-helper" className="btn-primary">Study Helper</Link>
        </nav>
      </header>
      <section className="max-w-2xl mx-auto py-8 px-4">
        <div className="bg-purple-50 rounded-xl shadow p-6">
          <h2 className="font-bold text-2xl mb-2 text-purple-900">Create a Study Plan</h2>
          <input className="input-field mb-3" placeholder="Plan Title" value={plan.title} onChange={e=>setPlan(p=>({...p,title:e.target.value}))} />
          <input className="input-field mb-3" placeholder="Subjects (comma separated)" value={plan.subjects} onChange={e=>setPlan(p=>({...p,subjects:e.target.value}))} />
          <h3 className="font-semibold text-lg mb-1">Tasks</h3>
          {plan.tasks.map((task,i)=>(
            <input key={i} className="input-field mb-2" placeholder="Task" value={task} onChange={e=>setPlan(p=>{let arr=p.tasks.slice();arr[i]=e.target.value;return{...p,tasks:arr};})} />
          ))}
          <button onClick={()=>setPlan(p=>({...p,tasks:[...p.tasks,'']}))} className="mt-1 text-purple-700 hover:underline">+ Add Task</button>
          <div className="my-6">
            <button onClick={handleGenerate} className="btn-primary mr-2">Generate Weekly Schedule</button>
          </div>
          {plan.weekly && (
            <div className="bg-white border p-4 rounded mt-4">
              <h3 className="font-semibold text-lg mb-2 text-purple-900">Sample Weekly Schedule</h3>
              <ul>
                {days.map(day => (
                  <li key={day} className="mb-2">
                    <span className="font-bold">{day}:</span>
                    <ul className="list-disc list-inside pl-4">
                      {plan.weekly[day].map((activity, i) => (
                        <li key={i}>{activity}</li>
                      ))}
                    </ul>
                  </li>
                ))}
              </ul>
                </div>
              )}
        </div>
      </section>
    </main>
  );
}

