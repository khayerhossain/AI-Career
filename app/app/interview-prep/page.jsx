"use client";
import { useState } from 'react';

const demoQA = [
  { q: "Tell me about yourself.", a: "I'm a frontend developer passionate about React and user-centric apps.", ai: "Good! Add more about teamwork and specific projects." },
  { q: "What's your biggest strength?", a: "I learn fast and adapt quickly to new tech.", ai: "Excellent—give an example in an answer." },
];

export default function InterviewPrepPage() {
  const [show, setShow] = useState(Array(demoQA.length).fill(false));
  return (
    <div className="max-w-xl mx-auto">
      <h1 className="text-2xl font-bold mb-6 text-blue-900">Interview Prep Simulator</h1>
      {demoQA.map((item,i) => (
        <div key={i} className="mb-6 bg-yellow-50 rounded-xl shadow p-6">
          <div className="font-bold mb-2 text-yellow-700">Q: {item.q}</div>
          <button className="text-blue-700 underline mb-2" onClick={() => setShow(s => s.map((val,idx) => idx === i ? !val : val))}>
            {show[i] ? 'Hide Answer & Feedback' : 'Show AI Answer & Feedback'}
          </button>
          {show[i] && (
            <div>
              <div className="mb-2"><span className="font-semibold">A:</span> {item.a}</div>
              <div className="text-sm text-green-700 bg-green-100 inline-block px-3 py-1 rounded">AI Feedback: {item.ai}</div>
            </div>
          )}
        </div>
      ))}
    </div>
  );
}



