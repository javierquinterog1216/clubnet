import '../styles/global.css';

import React from 'react';
export default function LandingHeader() {
  return (
    <header className="w-full flex items-center justify-between px-8 py-3 fixed top-0 left-0 z-50 bg-white/80 backdrop-blur-md shadow-sm">
      <span className="text-2xl font-extrabold text-indigo-700 tracking-wide flex items-center gap-2">
        <span className="w-8 h-8 bg-gradient-to-tr from-indigo-500 to-violet-400 rounded-full flex items-center justify-center text-white text-xl shadow">
          <svg width="24" height="24" viewBox="0 0 24 24" fill="none"><circle cx="12" cy="12" r="10" fill="currentColor" /></svg>
        </span>
        ClubNet
      </span>
      <nav className="flex gap-2">
        <a href="/login" className="px-4 py-2 rounded-lg text-sm font-bold text-white bg-indigo-600 hover:bg-indigo-700 shadow transition inline-block">Iniciar sesión</a>
        <a href="/acerca" className="px-4 py-2 rounded-lg text-sm font-semibold text-indigo-600 bg-indigo-50 border border-indigo-200 hover:bg-indigo-100 transition inline-block">Acerca de</a>
      </nav>
    </header>
  );
}

