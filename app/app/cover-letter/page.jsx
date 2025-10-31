"use client";
import { useState } from 'react';

export default function CoverLetterPage() {
  const [letter, setLetter] = useState('');
  function generate(e) {
    e.preventDefault();
    setLetter('Dear Hiring Manager,\n\nI am excited to apply for the Frontend Developer role at your company. With experience in React, Tailwind, and a passion for seamless UX, I believe I can make a strong impact on your team.\n\n— Sarah');
  }
  return (
    <div className="max-w-xl mx-auto">
      <h1 className="text-2xl font-bold mb-6 text-blue-900">AI Cover Letter Generator</h1>
      <form className="bg-blue-50 rounded-xl shadow p-6 mb-6" onSubmit={generate}>
        <div className="mb-3"><label className="block font-semibold mb-1">Job Title</label><input className="input-field" placeholder="Frontend Developer" required /></div>
        <div className="mb-3"><label className="block font-semibold mb-1">Experience</label><input className="input-field" placeholder="Experience summary" required /></div>
        <div className="mb-3"><label className="block font-semibold mb-1">Relevant Skills</label><input className="input-field" placeholder="React, Tailwind" required /></div>
        <button type="submit" className="w-full bg-blue-700 text-white py-3 font-bold rounded-lg">Generate Cover Letter</button>
      </form>
      {letter && (
        <div className="bg-white rounded-xl shadow p-6">
          <div className="font-semibold text-lg mb-1">AI Generated Cover Letter</div>
          <pre className="whitespace-pre-wrap font-mono text-gray-900">{letter}</pre>
        </div>
      )}
    </div>
  );
}



