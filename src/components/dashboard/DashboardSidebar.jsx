import React from "react";
import { supabase } from "../../utils/supabaseClient.js";

export default function DashboardSidebar({ resources, profile, user }) {
  async function handleLogout() {
    await supabase.auth.signOut();
    window.location.href = "/"; // redirige al landing page
  }

  return (
    <aside className="fixed top-0 left-0 h-screen w-64 bg-gradient-to-br from-indigo-700 via-indigo-800 to-violet-700 text-white shadow-lg flex flex-col py-8 px-6 z-50">
      <div className="font-extrabold text-2xl mb-10 tracking-wide flex items-center gap-3">
        <span className="w-8 h-8 bg-white/20 rounded-full flex items-center justify-center">
          <svg width="28" height="28" fill="white" viewBox="0 0 32 32"><circle cx="16" cy="16" r="13" /></svg>
        </span>
        ClubNet
      </div>

      <nav className="flex flex-col gap-6">
        {resources?.length > 0 ? (
          resources.map((r) => (
            <a key={r.id} href={r.url} className="font-semibold p-2 rounded hover:bg-indigo-600 transition">
              {r.nombre}
            </a>
          ))
        ) : (
          <>
            <a href="/dashboard" className="font-semibold p-2 rounded bg-white/10 hover:bg-indigo-600 transition">Inicio</a>
            {/* <a href="/dashboard/perfiles" className="font-semibold p-2 rounded hover:bg-indigo-600 transition">Perfiles</a> */}
          </>
        )}
      </nav>

      <div className="mt-auto pt-10 pb-4">
        <button onClick={handleLogout} className="w-full py-2 px-4 rounded-full bg-gradient-to-tr from-violet-500 to-indigo-600 font-bold shadow-lg hover:scale-105 transition">Cerrar sesión</button>
      </div>
    </aside>
  );
}
