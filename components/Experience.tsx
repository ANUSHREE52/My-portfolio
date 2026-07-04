import { Reveal, RevealItem, RevealStagger } from "./Reveal";

const items = [
  {
    date: "FEB 2026 — PRESENT",
    role: "Software Developer Intern",
    org: "RankBook Learning and Software Solutions Pvt. Ltd., Mysore",
    current: true,
    bullets: [
      "Built core frontend features across the CRM, Student, and Instructor applications, supporting a Job-Oriented Course program covering task assignment, testing, and assessments.",
      "Designed and extended database schemas in Supabase/PostgreSQL, implemented JWT-based authentication flows, and debugged API integration across multiple modules.",
      "Collaborated with a cross-functional engineering team on lead-capture, counselling, and fee/admission workflows in the CRM module.",
    ],
  },
  {
    date: "JUN 2024 — AUG 2024",
    role: "Full Stack Engineering, Web Development (FEWD SI)",
    org: "IBM SkillsBuild",
    current: false,
    bullets: [
      "Developed interactive, responsive interfaces and strengthened UI/UX and client-side performance fundamentals.",
    ],
  },
  {
    date: "MAR 2023 — JUN 2023",
    role: "Web Development Trainee",
    org: "Intrainz",
    current: false,
    bullets: [
      "Built responsive web applications end to end, covering both frontend and backend functionality.",
    ],
  },
];

export default function Experience() {
  return (
    <section className="py-28" id="experience">
      <div className="max-w-[1180px] mx-auto px-8">
        <Reveal className="max-w-[640px] mb-12">
          <div className="font-mono text-xs tracking-[0.14em] uppercase text-teal flex items-center gap-2.5">
            <span className="w-[7px] h-[7px] rounded-full bg-teal shadow-[0_0_0_3px_rgba(73,184,172,0.13)]" />
            EXPERIENCE
          </div>
          <h2 className="font-display font-semibold text-[clamp(28px,3.6vw,40px)] leading-tight mt-3.5 text-ink">
            Where the work has happened.
          </h2>
        </Reveal>

        <RevealStagger className="relative">
          <div
            className="absolute left-[9px] top-1.5 bottom-1.5 w-px"
            style={{
              background:
                "linear-gradient(rgba(236,238,241,0.16), transparent)",
            }}
          />
          {items.map((item, i) => (
            <RevealItem key={item.role} className="relative pl-[38px] pb-11 last:pb-0">
              <span
                className={`absolute left-[2px] top-1 w-[17px] h-[17px] rounded-full bg-panel border ${
                  item.current ? "border-amber" : "border-white/15"
                }`}
              />
              <span
                className={`absolute left-2 top-2.5 w-[5px] h-[5px] rounded-full ${
                  item.current ? "bg-amber shadow-[0_0_0_4px_rgba(231,161,61,0.13)]" : "bg-inkFaint"
                }`}
              />
              <div className="font-mono text-[11.5px] text-inkFaint tracking-wide">
                {item.date}
              </div>
              <div className="font-display font-semibold text-[19px] mt-1.5 text-ink">
                {item.role}
              </div>
              <div className="text-teal text-[13.5px] mt-0.5 font-medium">
                {item.org}
              </div>
              <ul className="mt-3 text-inkMuted text-[14.5px] leading-relaxed">
                {item.bullets.map((b) => (
                  <li key={b} className="relative pl-4 mb-1.5">
                    <span className="absolute left-0 text-inkFaint">–</span>
                    {b}
                  </li>
                ))}
              </ul>
            </RevealItem>
          ))}
        </RevealStagger>
      </div>
    </section>
  );
}
