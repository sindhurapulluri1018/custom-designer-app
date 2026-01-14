import React from 'react';
import { Link } from 'react-router-dom';

export default function Dashboard() {
  return (
    <div className="min-h-screen bg-gradient-to-br from-indigo-500 to-purple-600 flex items-center justify-center">
      <div className="text-center text-white max-w-2xl mx-auto p-8">
        <h1 className="text-6xl font-black mb-8">Custom Blouse Designer</h1>
        <p className="text-xl mb-12 opacity-90">Design your perfect outfit in 3D</p>
        <Link to="/design" className="bg-white text-indigo-600 px-12 py-4 rounded-3xl font-bold text-xl hover:scale-105 transition-all shadow-2xl">
          Start Designing ✨
        </Link>
      </div>
    </div>
  );
}
