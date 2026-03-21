import { supabase } from "../supabaseClient.js";
import { useState, useEffect } from "react";

export function useProjects() {
  const [projects, setProjects] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    async function fetchProjects() {
      const { data, error } = await supabase.from("projects_data").select("*");

      if (error) console.log(error);
      else setProjects(data);

      setLoading(false);
    }

    fetchProjects();
  }, []);

  return { projects, loading };
}
