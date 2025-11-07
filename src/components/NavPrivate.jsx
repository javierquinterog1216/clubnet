import { useEffect, useState } from "react";
import { supabase } from "../utils/supabaseClient.js";

export default function NavPrivate() {
  const [session, setSession] = useState(null);

  useEffect(() => {
    supabase.auth.getSession().then(({ data }) => setSession(data.session));
  }, []);

  if (!session) return null;

  return (
    <nav>
      <a href="/dashboard">Dashboard</a>
      {/* <a href="/mi-perfil">Mi perfil</a> */}
      <button onClick={() => supabase.auth.signOut()}>Cerrar sesión</button>
    </nav>
  );
}
