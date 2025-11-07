import { useState, useEffect } from "react";
import { supabase } from "../utils/supabaseClient.js";

export default function ProfileForm() {
  const [profile, setProfile] = useState({ nombre: "", empresa: "", rol: "" });
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchProfile = async () => {
      const { data: user } = await supabase.auth.getUser();
      if (user.user) {
        const { data } = await supabase
          .from("profiles")
          .select("*")
          .eq("id", user.user.id)
          .single();
        if (data) setProfile(data);
      }
      setLoading(false);
    };
    fetchProfile();
  }, []);

  const handleChange = (e) => {
    setProfile({ ...profile, [e.target.name]: e.target.value });
  };

  const handleSave = async (e) => {
    e.preventDefault();
    const { data: user } = await supabase.auth.getUser();
    if (user.user) {
      await supabase
        .from("profiles")
        .upsert({ id: user.user.id, ...profile });
      alert("Perfil guardado");
    }
  };

  if (loading) return <p>Cargando...</p>;

  return (
    <form onSubmit={handleSave}>
      <input
        name="nombre"
        placeholder="Nombre"
        value={profile.nombre || ""}
        onChange={handleChange}
        required
      />
      <input
        name="empresa"
        placeholder="Empresa"
        value={profile.empresa || ""}
        onChange={handleChange}
        required
      />
      <input
        name="rol"
        placeholder="Rol"
        value={profile.rol || ""}
        onChange={handleChange}
        required
      />
      <button type="submit">Guardar perfil</button>
    </form>
  );
}
