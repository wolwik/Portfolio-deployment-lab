import { supabase } from "../supabaseClient.js";
import { useState, useEffect } from "react";

export function useStack() {
  const [stack, setStack] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    async function fetchStack() {
      const { data, error } = await supabase.from("tech_stack").select("*");

      if (error) console.log(error);
      else setStack(data);

      setLoading(false);
    }

    fetchStack();
  }, []);

  return { stack, loading };
}
