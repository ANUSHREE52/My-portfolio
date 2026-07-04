import { Reveal, RevealItem, RevealStagger } from "./Reveal";

const projects = [
  {
    index: "01",
    title: "RankBook Enterprise Platform",
    desc: "Contributed to a large-scale, production education platform spanning admissions, CRM, and academic management across four interconnected applications — improving workflows and UX across the CRM, Student, and Instructor apps.",
    tags: ["React.js", "Next.js", "Supabase"],
    link: null,
    status: "Production · team project",
  },
  {
    index: "02",
    title: "CampusConnect",
    desc: "A platform that keeps students informed about placement interviews with real-time updates, schedules, and insights.",
    tags: ["PHP", "SCSS", "JavaScript"],
    link: "https://github.com/ANUSHREE52/Campus-Connect",
    status: null,
  },
  {
    index: "03",
    title: "AgriMarket",
    desc: "Connects farmers directly to markets, enabling fairer pricing and better margins by removing middlemen from the chain.",
    tags: ["HTML", "JavaScript", "CSS"],
    link: "https://github.com/ANUSHREE52/Agri-Market",
    status: null,
  },
  {
    index: "04",
    title: "Hack Kshetra 2024",
    desc: "Built software under time pressure at a hackathon hosted at Vidyavardhaka College of Engineering — shipping a working prototype end to end within the event window.",
    tags: ["Hackathon", "Rapid prototyping"],
    link: null,
    status: "On-site event · Vidyavardhaka CE",
  },
];

export default function Projects() {
  return (
    <section className="py-28">
      <div className="max-w-[1180px] mx-auto px-8">
        <Reveal className="max-w-[640px] mb-12">
          <div className="font-mono text-xs tracking-[0.14em] uppercase text-teal flex items-center gap-2.5">
            <span className="w-[7px] h-[7px] rounded-full bg-teal shadow-[0_0_0_3px_rgba(73,184,172,0.13)]" />
            MORE BUILDS
          </div>
          <h2 className="font-display font-semibold text-[clamp(28px,3.6vw,40px)] leading-tight mt-3.5 text-ink">
            Other things I&apos;ve shipped.
          </h2>
        </Reveal>

        <RevealStagger className="grid grid-cols-1 md:grid-cols-2 gap-5">
          {projects.map((p) => (
            <RevealItem
              key={p.index}
              className="group relative border border-white/10 rounded-2xl p-6 bg-panel transition-all hover:-translate-y-1.5 hover:border-teal"
            >
              <span className="font-mono text-[11px] text-inkFaint">{p.index}</span>
              <h4 className="font-display text-[19px] mt-3.5 text-ink">{p.title}</h4>
              <p className="text-inkMuted text-[14.5px] mt-2.5 leading-relaxed">{p.desc}</p>
              <div className="flex gap-1.5 flex-wrap mt-5">
                {p.tags.map((t) => (
                  <span
                    key={t}
                    className="font-mono text-[10.5px] text-inkMuted border border-white/10 px-2 py-1 rounded"
                  >
                    {t}
                  </span>
                ))}
              </div>
              {p.link ? (
                <a
                  href={p.link}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 mt-5 font-mono text-[12.5px] text-teal"
                >
                  View on GitHub{" "}
                  <span className="inline-block transition-transform group-hover:translate-x-1">→</span>
                </a>
              ) : (
                <div className="mt-5 font-mono text-[12.5px] text-inkFaint">{p.status}</div>
              )}
            </RevealItem>
          ))}
        </RevealStagger>
      </div>
    </section>
  );
}
