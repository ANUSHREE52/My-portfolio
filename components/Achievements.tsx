import { Reveal, RevealItem, RevealStagger } from "./Reveal";

const items = [
  {
    icon: "🏛️",
    title: "KSCTC Sponsorship",
    desc: "EduPing received sponsorship and recognition from the Karnataka State Council for Science and Technology.",
  },
  {
    icon: "⚡",
    title: "Hack Kshetra 2024",
    desc: "Hackathon at Vidyavardhaka College of Engineering, building software under time constraints.",
  },
  {
    icon: "🎓",
    title: "IBM SkillsBuild",
    desc: "Full Stack Engineering — Web Development (FEWD SI), Jun–Aug 2024.",
  },
  {
    icon: "🎓",
    title: "Intrainz",
    desc: "Web Development training, Mar–Jun 2023.",
  },
];

export default function Achievements() {
  return (
    <section className="py-28">
      <div className="max-w-[1180px] mx-auto px-8">
        <Reveal className="max-w-[640px] mb-12">
          <div className="font-mono text-xs tracking-[0.14em] uppercase text-teal flex items-center gap-2.5">
            <span className="w-[7px] h-[7px] rounded-full bg-teal shadow-[0_0_0_3px_rgba(73,184,172,0.13)]" />
            RECOGNITION
          </div>
          <h2 className="font-display font-semibold text-[clamp(28px,3.6vw,40px)] leading-tight mt-3.5 text-ink">
            Achievements &amp; certifications.
          </h2>
        </Reveal>

        <RevealStagger className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-5">
          {items.map((a) => (
            <RevealItem
              key={a.title}
              className="border border-white/10 rounded-xl p-6 bg-panel text-left"
            >
              <div className="text-xl">{a.icon}</div>
              <h6 className="font-display text-[14.5px] font-semibold mt-3.5 text-ink">
                {a.title}
              </h6>
              <p className="text-[12.5px] text-inkMuted mt-1.5 leading-relaxed">
                {a.desc}
              </p>
            </RevealItem>
          ))}
        </RevealStagger>
      </div>
    </section>
  );
}
