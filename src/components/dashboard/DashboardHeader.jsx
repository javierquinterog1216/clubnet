import React from "react";

export default function DashboardHeader({user, profile}) {
  return (
    <header className="sticky top-0 left-0 w-full ml-64 bg-white/80 backdrop-blur-md shadow-sm flex items-center px-10 py-4 z-40">
      <div className="flex-1">
        <h2 className="text-xl md:text-2xl font-bold text-indigo-700">
          ¡Bienvenido, {user?.nombre} ({profile?.nombre})
        </h2>
      </div>
      <div className="flex items-center gap-4">
        <input
          type="text"
          placeholder="Buscar club, perfil..."
          className="px-4 py-2 rounded-lg border border-indigo-200 shadow-sm focus:ring-2 focus:ring-indigo-400 transition"
        />
        <img
          src="https://i.pravatar.cc/40?img=5"
          className="rounded-full w-10 h-10 border-2 border-indigo-500"
          alt="Avatar"
        />
      </div>
    </header>
  );
}
