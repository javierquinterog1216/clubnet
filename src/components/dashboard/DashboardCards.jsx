import React from "react";

export default function DashboardCards() {
  return (
    <section className="grid grid-cols-1 md:grid-cols-3 gap-6 my-10">
      <div className="bg-white px-7 py-6 rounded-2xl shadow-xl border-l-8 border-indigo-500 flex flex-col gap-2 hover:scale-105 transition">
        <span className="font-bold text-3xl text-indigo-700">18</span>
        <span className="text-sm text-gray-500">Clubes activos</span>
      </div>
      <div className="bg-white px-7 py-6 rounded-2xl shadow-xl border-l-8 border-violet-500 flex flex-col gap-2 hover:scale-105 transition">
        <span className="font-bold text-3xl text-violet-700">126</span>
        <span className="text-sm text-gray-500">Miembros registrados</span>
      </div>
      <div className="bg-white px-7 py-6 rounded-2xl shadow-xl border-l-8 border-blue-500 flex flex-col gap-2 hover:scale-105 transition">
        <span className="font-bold text-3xl text-blue-700">4</span>
        <span className="text-sm text-gray-500">Eventos próximos</span>
      </div>
    </section>
  );
}
