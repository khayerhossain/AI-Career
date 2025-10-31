"use client";
import { useState } from 'react';
import Link from 'next/link';

export default function ResumeBuilderDemo() {
  const [resumeData, setResumeData] = useState({
    name: '',
    email: '',
    phone: '',
    summary: '',
    skills: [''],
    experience: [{ role: '', company: '', year: '' }],
    education: [{ degree: '', school: '', year: '' }],
  });
  function onChangeField(key, val) {
    setResumeData(d => ({ ...d, [key]: val }));
  }
  function onChangeArray(key, idx, subkey, val) {
    setResumeData(d => {
      const arr = d[key].slice();
      arr[idx][subkey] = val;
      return { ...d, [key]: arr };
    });
  }
  function addField(key, empty) {
    setResumeData(d => ({ ...d, [key]: [...d[key], empty] }));
  }
  return (
    <main className="min-h-screen bg-white">
      <header className="bg-white/90 shadow-lg py-4 px-6 flex justify-between items-center sticky top-0 z-30">
        <div className="text-2xl font-extrabold text-blue-800 tracking-tight">AI Career Platform</div>
        <nav className="space-x-4">
          <Link href="/" className="btn-secondary">Landing</Link>
          <Link href="/dashboard" className="btn-secondary">Dashboard</Link>
          <Link href="/resume-builder" className="btn-primary">Resume Builder</Link>
          <Link href="/study-helper" className="btn-secondary">Study Helper</Link>
        </nav>
      </header>
      <section className="max-w-2xl mx-auto py-8 px-4">
        <div className="bg-blue-50 rounded-xl shadow p-6">
          <h2 className="font-bold text-2xl mb-4 text-blue-900">Enter Resume Details</h2>
          <input className="input-field mb-3" placeholder="Full Name" value={resumeData.name} onChange={e=>onChangeField('name', e.target.value)} />
          <input className="input-field mb-3" placeholder="Email" value={resumeData.email} onChange={e=>onChangeField('email', e.target.value)} />
          <input className="input-field mb-3" placeholder="Phone" value={resumeData.phone} onChange={e=>onChangeField('phone', e.target.value)} />
          <textarea className="input-field mb-3" placeholder="Summary" value={resumeData.summary} rows={2} onChange={e=>onChangeField('summary', e.target.value)} />
          <h3 className="font-semibold text-lg mb-2">Skills</h3>
          {resumeData.skills.map((skill, i) => (
            <input key={i} className="input-field mb-2" placeholder="Skill" value={skill} onChange={e => setResumeData(d => { const s = d.skills.slice(); s[i] = e.target.value; return { ...d, skills: s }; })} />
          ))}
          <button onClick={()=>addField('skills', '')} className="mt-1 text-blue-700 hover:underline">+ Add Skill</button>
          <h3 className="font-semibold text-lg mt-4 mb-2">Experience</h3>
          {resumeData.experience.map((exp, i) => (
            <div key={i} className="flex gap-2 mb-2">
              <input className="input-field flex-1" placeholder="Role" value={exp.role} onChange={e=>onChangeArray('experience',i,'role',e.target.value)} />
              <input className="input-field flex-1" placeholder="Company" value={exp.company} onChange={e=>onChangeArray('experience',i,'company',e.target.value)} />
              <input className="input-field w-24" placeholder="Year" value={exp.year} onChange={e=>onChangeArray('experience',i,'year',e.target.value)} />
            </div>
          ))}
          <button onClick={()=>addField('experience', {role:'',company:'',year:''})} className="mt-1 text-blue-700 hover:underline">+ Add Experience</button>
          <h3 className="font-semibold text-lg mt-4 mb-2">Education</h3>
          {resumeData.education.map((edu, i) => (
            <div key={i} className="flex gap-2 mb-2">
              <input className="input-field flex-1" placeholder="Degree" value={edu.degree} onChange={e=>onChangeArray('education',i,'degree',e.target.value)} />
              <input className="input-field flex-1" placeholder="School" value={edu.school} onChange={e=>onChangeArray('education',i,'school',e.target.value)} />
              <input className="input-field w-24" placeholder="Year" value={edu.year} onChange={e=>onChangeArray('education',i,'year',e.target.value)} />
            </div>
          ))}
          <button onClick={()=>addField('education', {degree:'',school:'',year:''})} className="mt-1 text-blue-700 hover:underline">+ Add Education</button>
        </div>
        <div className="bg-white rounded-xl shadow p-6 mt-8">
          <h2 className="font-bold text-2xl mb-4 text-blue-900">Preview</h2>
          <div>
            <div className="font-bold text-xl">{resumeData.name || 'Your Name'}</div>
            <div className="text-gray-700 mb-2">{resumeData.email} | {resumeData.phone}</div>
            {resumeData.summary && <div className="mb-2 text-sm italic">{resumeData.summary}</div>}
            <div>
              <span className="font-semibold">Skills: </span>
              {resumeData.skills.filter(Boolean).join(', ')}
            </div>
            <div className="mt-3">
              <span className="font-semibold">Experience:</span>
              <ul className="list-disc list-inside">
                {resumeData.experience.filter(e=>e.role||e.company||e.year).map((e,i) => (
                  <li key={i}>{e.role} at {e.company} ({e.year})</li>
                ))}
              </ul>
            </div>
            <div className="mt-3">
              <span className="font-semibold">Education:</span>
              <ul className="list-disc list-inside">
                {resumeData.education.filter(e=>e.degree||e.school||e.year).map((e,i) => (
                  <li key={i}>{e.degree}, {e.school} ({e.year})</li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      </section>
    </main>
  );
}

