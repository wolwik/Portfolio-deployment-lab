import { useStack } from "../hooks/useStack";
import { supabase } from "../supabaseClient";
import ScrollReveal from "./ui/ScrollReveal";

export default function StackData({ fieldParam }) {
  const { stack, loading } = useStack();

  if (loading) return <p>Loading...</p>;

  const filteredStack = stack.filter((tech) => tech.field === fieldParam);

  return (
    <div className="grid grid-cols-3 gap-4 md:gap-5 flex-wrap">
      {filteredStack?.map((tech) => {
        const { data } = supabase.storage
          .from("tech_stack_icons")
          .getPublicUrl(tech.file_path);

        return (
          <ScrollReveal>
            <div
              key={tech.id}
              className="brutal-btn bg-[#fffbee] rounded-2xl py-4 flex flex-col items-center"
            >
              <img src={data.publicUrl} className="w-12 md:w-16 h-auto "></img>
              <p className="text-sm md:text-base mt-2">{tech.name}</p>
            </div>
          </ScrollReveal>
        );
      })}
    </div>
  );
}
