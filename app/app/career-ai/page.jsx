"use client";
import { useState } from 'react';

export default function CareerAIPage() {
  const [answer, setAnswer] = useState('');
  function ask(e) {
    e.preventDefault();
    setAnswer('AI: Upskill with React and Tailwind. Polish your resume and practice mock interviews to land a modern frontend job!');
  }
  return (
    <div className="max-w-lg mx-auto">
      <h1 className="text-2xl font-bold mb-6 text-blue-900">AI Career Q&A</h1>
      <form className="bg-purple-50 rounded-xl shadow p-6 mb-6" onSubmit={ask}>
        <label className="font-semibold block mb-2">Ask Career Question</label>
        <input className="input-field mb-4" placeholder="How do I become a frontend developer?" required/>
        <button type="submit" className="w-full bg-purple-700 text-white py-3 font-bold rounded-lg">Ask AI</button>
      </form>
      {answer && (
        <div className="bg-white rounded-xl shadow p-6">
          <div className="font-semibold text-lg mb-1 text-purple-900">AI Answer</div>
          <div className="text-purple-700">{answer}</div>
        </div>
      )}
    </div>
  );
}



