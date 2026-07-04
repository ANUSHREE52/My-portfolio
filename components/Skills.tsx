import { Reveal } from "./Reveal";

const groups = [
  { idx: "01", title: "Languages", chips: ["C", "C++", "Python", "JavaScript", "TypeScript"] },
  { idx: "02", title: "Frontend", chips: ["React.js", "Next.js", "Remix", "Tailwind CSS", "Framer Motion", "HTML / CSS"] },
  { idx: "03", title: "Backend", chips: ["Node.js", "Express.js", "REST APIs", "Supabase", "PostgreSQL", "JWT Auth"] },
  { idx: "04", title: "AI / LLM", chips: ["Ollama", "Phi (local inference)", "Prompt Engineering", "Summarization Pipelines", "Selenium", "Streamlit"] },
  { idx: "05", title: "Database", chips: ["SQL", "MongoDB", "SQLite", "Data Modeling"] },
  { idx: "06", title: "DevOps & Cloud", chips: ["Docker", "Jenkins", "AWS", "Git / GitHub", "CI/CD"] },
];

export default function Skills() {
  return (
    <section className="py-28">
      <div className="max-w-[1180px] mx-auto px-8">
        <Reveal className="max-w-[640px] mb-12">
          <div className="font-mono text-xs tracking-[0.14em] uppercase text-teal flex items-center gap-2.5">
            <span className="w-[7px] h-[7px] rounded-full bg-teal shadow-[0_0_0_3px_rgba(73,184,172,0.13)]" />
            STACK
          </div>
          <h2 className="font-display font-semibold text-[clamp(28px,3.6vw,40px)] leading-tight mt-3.5 text-ink">
            What I build with.
          </h2>
        </Reveal>

        <Reveal className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-px bg-white/10 border border-white/10 rounded-2xl overflow-hidden">
          {groups.map((g) => (
            <div key={g.idx} className="bg-panel p-6">
              <div className="flex items-center gap-2.5 mb-4">
                <span className="font-mono text-[10px] text-inkFaint border border-white/10 rounded px-1.5 py-0.5">
                  {g.idx}
                </span>
                <h5 className="font-mono text-xs tracking-wide uppercase text-ink">
                  {g.title}
                </h5>
              </div>
              <div className="flex flex-wrap gap-2">
                {g.chips.map((c) => (
                  <span
                    key={c}
                    className="text-[12.5px] text-inkMuted border border-white/10 px-2.5 py-1.5 rounded-md transition-colors hover:border-teal hover:text-ink"
                  >
                    {c}
                  </span>
                ))}
              </div>
            </div>
          ))}
        </Reveal>
      </div>
    </section>
  );
}
