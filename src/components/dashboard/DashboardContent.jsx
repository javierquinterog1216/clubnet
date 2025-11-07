import React from "react";

export default function DashboardContent() {
  return (
    <section className="bg-white/70 rounded-2xl shadow-xl px-8 py-6 min-h-[250px]">
      <h3 className="text-lg font-bold text-indigo-700 mb-4">Resumen de actividad</h3>
      <ul className="list-disc pl-5 text-gray-600 space-y-2">
        <li>Nuevos miembros registrados esta semana.</li>
        <li>Club “Águilas” migró a perfil premium.</li>
        <li>Evento “Torneo de Verano” inicia pronto.</li>
      </ul>
    </section>
  );
}
