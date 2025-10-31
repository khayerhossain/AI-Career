"use client";
import { useState } from 'react';

export default function ResumeAnalyzerPage() {
  const [result, setResult] = useState(null);
  function analyze(e) {
    e.preventDefault();
    setResult({ score: 84, feedback: 'Good structure and skills list, but add more detailed work accomplishments and tailor to the job.' });
  }
  return (
    <div className="max-w-xl mx-auto">
      <h1 className="text-2xl font-bold mb-6 text-blue-900">Resume AI Analyzer</h1>
      <form className="bg-purple-50 rounded-xl shadow p-6 mb-6" onSubmit={analyze}>
        <label className="block font-semibold mb-1">Paste Your Resume</label>
        <textarea className="input-field mb-4" rows={7} placeholder="Paste your resume text here..." required/>
        <button type="submit" className="w-full bg-purple-700 text-white py-3 font-bold rounded-lg">Analyze</button>
      </form>
      {result && (
        <div className="bg-white rounded-xl shadow p-6">
          <div className="font-semibold text-lg mb-1">AI Analysis <span className="ml-2 bg-yellow-200 text-yellow-900 text-xs px-2 py-1 rounded">Demo</span></div>
          <div className="mb-2 text-green-800 font-bold">Score: {result.score}/100</div>
          <div className="mb-1 text-gray-700">{result.feedback}</div>
        </div>
      )}
    </div>
  );
}



