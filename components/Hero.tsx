import Pipeline from "./Pipeline";
import { Reveal } from "./Reveal";

export default function Hero() {
  return (
    <section className="min-h-screen flex items-center pt-[110px] pb-16">
      <div className="max-w-[1180px] mx-auto px-8 grid grid-cols-1 md:grid-cols-[1.05fr_0.95fr] gap-10 items-center">
        <div>
          <div className="font-mono text-xs tracking-[0.14em] uppercase text-teal flex items-center gap-2.5">
            <span className="w-[7px] h-[7px] rounded-full bg-teal shadow-[0_0_0_3px_rgba(73,184,172,0.13)]" />
            FULL STACK DEVELOPER
          </div>

          <h1 className="font-display font-semibold tracking-tight text-[clamp(34px,5.4vw,58px)] leading-[1.08] mt-4 max-w-[620px] text-ink">
            I build software that{" "}
            <span className="text-amber">reads, decides, and acts.</span>
          </h1>

          <p className="mt-6 text-inkMuted text-[17px] leading-relaxed max-w-[520px]">
            Production experience across a live, 4-application enterprise
            education platform. Independently architected EduPing, an AI
            notification pipeline sponsored by the Karnataka State Council for
            Science and Technology — from local LLM summarization to
            automated delivery.
          </p>

          <div className="mt-2.5 font-mono text-xs text-inkFaint">
            MYSORE, INDIA · OPEN TO FULL-TIME &amp; COLLABORATIVE WORK
          </div>

          <div className="flex gap-3.5 mt-8 flex-wrap">
            <a
              href="#work"
              className="font-mono text-[13px] px-5 py-3 rounded-lg bg-amber text-[#191307] font-semibold inline-flex items-center gap-2 transition-transform hover:-translate-y-0.5 hover:shadow-[0_10px_24px_-8px_rgba(231,161,61,0.55)]"
            >
              See the work →
            </a>
            <a
              href="#contact"
              className="font-mono text-[13px] px-5 py-3 rounded-lg border border-white/15 text-ink inline-flex items-center gap-2 transition-all hover:-translate-y-0.5 hover:border-teal hover:text-teal"
            >
              Get in touch
            </a>
          </div>

          <div className="flex gap-2.5 mt-9 flex-wrap">
            {["React / Next.js", "Node.js / Express", "Supabase / PostgreSQL", "Ollama + Phi (local LLM)"].map(
              (tag) => (
                <span
                  key={tag}
                  className="font-mono text-[11px] text-inkMuted border border-white/10 px-2.5 py-1.5 rounded-md"
                >
                  {tag}
                </span>
              )
            )}
          </div>
        </div>

        <Reveal>
          <Pipeline />
        </Reveal>
      </div>
    </section>
  );
}
