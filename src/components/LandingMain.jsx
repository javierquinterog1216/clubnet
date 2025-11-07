// import '../styles/global.css';

import React from "react";

export default function LandingMain() {
  return (
    <main className="flex flex-col justify-center items-center min-h-screen pt-32 md:pt-40 pb-16 bg-gradient-to-br from-indigo-50 to-blue-100">
      <div className="max-w-2xl text-center mb-12 animate-fadein">
        <h1 className="text-5xl md:text-7xl font-extrabold text-indigo-800 drop-shadow-lg mb-6 leading-tight">
          Gestiona clubes <span className="text-transparent bg-clip-text bg-gradient-to-tr from-indigo-600 to-violet-400">deportivos</span><br />con sencillez y poder
        </h1>
        <p className="text-xl md:text-2xl text-indigo-700 mb-10 px-2 font-medium">
          Una plataforma todo en uno para crear, organizar y crecer tu comunidad deportiva.
        </p>
        <a href="/registro" className="inline-block bg-gradient-to-tr from-violet-500 to-indigo-600 text-white font-bold py-3 px-12 rounded-full shadow-xl hover:scale-105 hover:shadow-2xl transition transform text-lg">
          ¡Probar gratis!
        </a>
      </div>
      <div className="w-full flex justify-center">
        <div className="relative drop-shadow-2xl">
          <img
            src="https://images.unsplash.com/photo-1517649763962-0c623066013b?fit=crop&w=600&q=80"
            alt="Deporte"
            className="rounded-3xl w-80 md:w-[430px] border-4 border-violet-200 opacity-95 transition duration-500 hover:scale-105"
          />
          <span className="absolute -bottom-4 left-1/2 -translate-x-1/2 bg-indigo-400/30 rounded-full blur-xl w-36 h-8 z-0"></span>
        </div>
      </div>
    </main>
  );
}

