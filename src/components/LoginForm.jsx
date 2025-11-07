import React, { useState } from "react";
import { supabase } from "../utils/supabaseClient.js";

export default function LoginForm() {
  const [email, setEmail] = useState("");
  const [pass, setPass] = useState("");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  async function handleLogin(e) {
    e.preventDefault();
    setLoading(true);
    setError("");
    const { error } = await supabase.auth.signInWithPassword({
      email,
      password: pass,
    });
    setLoading(false);
    if (error) {
      setError(
        error.message === "Invalid login credentials"
          ? "Correo o contraseña incorrectos"
          : error.message
      );
    } else {
      window.location.href = "/dashboard";
    }
  }

  return (
    <div className="flex min-h-screen items-center justify-center bg-gradient-to-br from-indigo-50 via-blue-100 to-indigo-200 px-4">
      <div className="w-full max-w-md bg-white/90 rounded-2xl shadow-2xl p-8 md:p-12 mx-auto animate-fadein">
        <div className="flex flex-col items-center mb-8">
          <span className="w-16 h-16 bg-gradient-to-tr from-indigo-600 to-blue-400 rounded-full flex items-center justify-center text-white text-3xl font-bold shadow-lg mb-3">
            <svg width="32" height="32" viewBox="0 0 32 32" fill="none">
              <circle cx="16" cy="16" r="14" fill="currentColor" />
            </svg>
          </span>
          <h2 className="text-3xl md:text-4xl font-extrabold text-indigo-700 text-center">
            Inicia sesión
          </h2>
        </div>
        <form className="space-y-6" onSubmit={handleLogin}>
          <div>
            <label className="block mb-1 text-sm font-semibold text-indigo-700">
              Correo electrónico
            </label>
            <input
              type="email"
              className="w-full px-4 py-3 rounded-lg border border-indigo-200 focus:ring-2 focus:ring-indigo-400 font-medium transition shadow-sm"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              autoComplete="email"
              required
              disabled={loading}
            />
          </div>
          <div>
            <label className="block mb-1 text-sm font-semibold text-indigo-700">
              Contraseña
            </label>
            <input
              type="password"
              className="w-full px-4 py-3 rounded-lg border border-indigo-200 focus:ring-2 focus:ring-indigo-400 font-medium transition shadow-sm"
              value={pass}
              onChange={(e) => setPass(e.target.value)}
              autoComplete="current-password"
              required
              disabled={loading}
            />
          </div>
          {error && (
            <div className="text-red-500 text-sm font-semibold text-center">
              {error}
            </div>
          )}
          <button
            type="submit"
            className="w-full bg-gradient-to-tr from-violet-500 to-indigo-600 py-3 rounded-full font-bold text-white text-lg shadow-lg hover:scale-105 hover:bg-violet-600 transition"
            disabled={loading}
          >
            {loading ? "Ingresando..." : "Iniciar sesión"}
          </button>
        </form>
        <div className="text-center mt-7">
          <a
            href="/recuperar"
            className="text-indigo-500 font-medium hover:underline"
          >
            ¿Olvidaste la contraseña?
          </a>
        </div>
        {/* <div className="mt-3 text-center text-sm text-gray-500">
          ¿No tienes cuenta?{" "}
          <a
            href="/registro"
            className="text-indigo-500 font-semibold hover:underline"
          >
            Regístrate gratis
          </a>
        </div> */}
      </div>
    </div>
  );
}
