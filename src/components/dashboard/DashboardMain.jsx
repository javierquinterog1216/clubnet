import React, { useEffect, useState } from "react";
import DashboardHeader from "./DashboardHeader";
import DashboardSidebar from "./DashboardSidebar";
import DashboardCards from "./DashboardCards";
import DashboardContent from "./DashboardContent";
import { supabase } from "../../utils/supabaseClient.js";
import "../../styles/global.css";

export default function DashboardMain() {
  const [user, setUser] = useState(null);
  const [profile, setProfile] = useState(null);
  const [resources, setResources] = useState([]);
  const [error, setError] = useState("");
  

  useEffect(() => {
    async function fetchData() {
      //setLoading(true);
      // obtener el id del usuario logueado
      const { data: userData } = await supabase.auth.getUser();
      const userId = userData?.user?.id;

      if (!userId) {
        setError("No logueado");
        //setLoading(false);
        return;
      }

      // Obtener schema al que pertenece el usuario
      const { data: userTenant } = await supabase
        .from("user_tenant")
        .select("schema")
        .eq("user_id", userId)
        .single();

      const schema = userTenant?.schema;

      if (!schema) {
        setError("Usuario sin schema asignado");
        //setLoading(false);
        return;
      }

      //  Obtener usuario en el schema correspondiente
      const { data: user_local } = await supabase
        .schema(schema)
        .from("users")
        .select("*")
        .eq("id", userId)
        .single();

      setUser(user_local);
     
      if (!user_local) {
        setError("Usuario no existe en tenant");
        //setLoading(false);
        return;
      }

      // Obtener Perfil
      const { data: perfil } = await supabase
        .schema(schema)
        .from("profiles")
        .select("*")
        .eq("id", user_local.profile_id)
        .single();

      setProfile(perfil);

      if (!perfil) {
        setError("Sin perfil asignado");
        //setLoading(false);
        return;
      }
      // Obtener Recursos asignados
      const { data: relRecursos } = await supabase
        .schema(schema)
        .from(`profile_resources`)
        .select("resource_id")
        .eq("profile_id", perfil.id);

      const recursosIds = relRecursos.map((rel) => rel.resource_id);
      let resourcesArr = [];
      
      if (recursosIds.length > 0) {
        const { data: recursos } = await supabase
          .schema(schema)
          .from("resources")
          .select("*")
          .in("id", recursosIds);
        resourcesArr = recursos ?? [];
      }
      setResources(resourcesArr);
      
    }
    fetchData();
  }, []);

  return (
    <div>
      <DashboardSidebar resources={resources} profile={profile} user={user} />
      <main className="ml-64 min-h-screen bg-gradient-to-br from-indigo-50 via-violet-100 to-blue-100">
        <DashboardHeader user={user} profile={profile} error={error} />
        <div className="max-w-7xl mx-auto px-8">
          {error ? (
            <div className="text-red-600 font-extrabold py-12 text-center text-xl">
              {error}
            </div>
          ) : (
            <>
              <DashboardCards resources={resources} profile={profile} user={user} />
              <DashboardContent resources={resources} profile={profile} user={user} />
            </>
          )}
        </div>
      </main>
    </div>
  );
}
