import { Reveal } from "./Reveal";

const specs = [
  { k: "ROLE", v: "Full Stack Developer" },
  { k: "BASED IN", v: "Mysore, India" },
  { k: "CURRENTLY", v: "Software Dev Intern, RankBook" },
  { k: "FOCUS", v: "Full stack + on-device LLM tooling" },
  { k: "EDUCATION", v: "BE CS, Vidyavardhaka CE — 9.01 CGPA" },
  { k: "PRE-UNIVERSITY", v: "Lions Composite PU College — 95%" },
];

const languages = [
  { name: "English", level: "full professional" },
  { name: "Kannada", level: "full professional" },
  { name: "Hindi", level: "professional working" },
  { name: "German", level: "professional working" },
];

export default function About() {
  return (
    <section className="py-28" id="about">
      <div className="max-w-[1180px] mx-auto px-8">
        <Reveal className="max-w-[640px] mb-12">
          <div className="font-mono text-xs tracking-[0.14em] uppercase text-teal flex items-center gap-2.5">
            <span className="w-[7px] h-[7px] rounded-full bg-teal shadow-[0_0_0_3px_rgba(73,184,172,0.13)]" />
            ABOUT
          </div>
          <h2 className="font-display font-semibold text-[clamp(28px,3.6vw,40px)] leading-tight mt-3.5 text-ink">
            Field notes, not a biography.
          </h2>
        </Reveal>

        <div className="grid grid-cols-1 md:grid-cols-[1fr_1.15fr] gap-8 items-start">
          <Reveal className="bg-panel border border-white/10 rounded-2xl px-6 pt-6">
            <div className="font-mono text-[11px] text-inkFaint tracking-[0.1em] uppercase mb-4">
              Spec sheet
            </div>
            {specs.map((s, i) => (
              <div
                key={s.k}
                className={`flex justify-between gap-4 py-3.5 text-sm ${i > 0 ? "border-t border-white/10" : "border-t border-white/10"}`}
              >
                <span className="font-mono text-inkMuted text-xs">{s.k}</span>
                <span className="text-ink text-right font-medium">{s.v}</span>
              </div>
            ))}
          </Reveal>

          <Reveal className="text-inkMuted text-base leading-loose" delay={0.1}>
            <p className="mb-5">
              I work across the full stack of a live, four-application
              education platform —{" "}
              <strong className="text-ink font-semibold">
                public site, CRM, admin dashboard, and student &amp;
                instructor portals
              </strong>{" "}
              — building the frontend features, database schemas, and
              authentication flows that keep them talking to each other.
            </p>
            <p className="mb-5">
              Outside of that, I designed and shipped{" "}
              <strong className="text-ink font-semibold">EduPing</strong> on
              my own: a system that reads long academic announcements and
              turns them into short WhatsApp notifications, using a
              locally-run LLM so nothing leaves the device. It&apos;s now
              sponsored by the Karnataka State Council for Science and
              Technology.
            </p>
            <p className="mb-5">
              I like the parts of engineering that don&apos;t show up in a
              demo — schema design, retry logic, the fallback path for when
              the model gets it wrong.
            </p>

            <div className="flex gap-2.5 flex-wrap mt-5">
              {languages.map((l) => (
                <span
                  key={l.name}
                  className="font-mono text-[11px] px-2.5 py-1.5 rounded-md border border-white/10 text-inkMuted"
                >
                  <b className="text-ink font-semibold">{l.name}</b> · {l.level}
                </span>
              ))}
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
