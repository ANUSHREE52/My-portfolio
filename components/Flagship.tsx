import { Reveal } from "./Reveal";

const objectives = [
  { num: "01", title: "Local LLM summarization", desc: "Runs fully on-device via Ollama + Phi-2 — zero cloud dependency." },
  { num: "02", title: "Multi-format ingestion", desc: "Accepts PDF, DOCX, CSV, and plain text with auto-format detection." },
  { num: "03", title: "Hybrid NLP pipeline", desc: "Deterministic pattern fallback keeps output robust against malformed input." },
  { num: "04", title: "OTP-based WhatsApp auth", desc: "QR-session authentication with persistent, headless-server delivery." },
  { num: "05", title: "Sub-3s delivery latency", desc: "2.3s average end-to-end delivery across 200 recipients." },
  { num: "06", title: "Complete on-premises privacy", desc: "All inference and storage stays on institution hardware." },
];

const methodology = [
  { step: "1", label: "User Authentication", desc: "Secure login, verified through OTP-based WhatsApp auth." },
  { step: "2", label: "Data Ingestion", desc: "Announcements parsed; recipients and keywords extracted." },
  { step: "3", label: "AI Summarization", desc: "Locally-hosted LLM structures each announcement." },
  { step: "4", label: "Automated Delivery", desc: "WhatsApp automation dispatches at controlled intervals." },
  { step: "5", label: "Monitoring & Retry", desc: "Real-time status tracking with auto-retry on failure." },
];

const stats = [
  { num: "200", lab: "TOTAL RECIPIENTS ACROSS PILOT" },
  { num: "2.3s", lab: "AVG. DELIVERY LATENCY / MESSAGE" },
  { num: "91.4%", lab: "FIRST-ATTEMPT DELIVERY SUCCESS" },
  { num: "87%", lab: "FASTER RE-AUTH VS. BASELINE" },
  { num: "93.1%", lab: "AGGREGATE F1 — HYBRID FALLBACK MODEL" },
  { num: "0", lab: "CLOUD DEPENDENCY — RUNS FULLY ON-DEVICE" },
];



const sdgs = ["SDG 4 — Quality Education", "SDG 9 — Industry & Innovation", "SDG 17 — Partnerships for the Goals"];

const tags = ["Ollama / Phi-2", "Prompt Engineering", "Selenium Automation", "Streamlit", "SQLite", "PyPDF2", "Docker"];

function SubLabel({ children }: { children: React.ReactNode }) {
  return (
    <div className="font-mono text-[11px] text-inkFaint tracking-[0.1em] uppercase mb-3.5">
      {children}
    </div>
  );
}

export default function Flagship() {
  return (
    <section className="py-28" id="work">
      <div className="max-w-[1180px] mx-auto px-8">
        <Reveal className="max-w-[640px] mb-12">
          <div className="font-mono text-xs tracking-[0.14em] uppercase text-teal flex items-center gap-2.5">
            <span className="w-[7px] h-[7px] rounded-full bg-teal shadow-[0_0_0_3px_rgba(73,184,172,0.13)]" />
            FLAGSHIP PROJECT
          </div>
          <h2 className="font-display font-semibold text-[clamp(28px,3.6vw,40px)] leading-tight mt-3.5 text-ink">
            EduPing.
          </h2>
          <p className="mt-3.5 text-inkMuted text-base max-w-[560px]">
            An AI-powered academic notification system — KSCTC-sponsored,
            built by a team of four, architected by me end to end.
          </p>
        </Reveal>

        <Reveal className="relative overflow-hidden border border-white/10 rounded-[20px] bg-panel p-8 md:p-11">
          <div
            className="pointer-events-none absolute -top-[40%] -right-[10%] w-[60%] h-[180%]"
            style={{
              background:
                "radial-gradient(circle, rgba(231,161,61,0.09), transparent 60%)",
            }}
          />
          <div className="relative z-10">
            <span className="font-mono text-[11px] text-amber border border-amber/20 bg-amber/10 px-3 py-1.5 rounded-full tracking-wide">
              KSCTC-SPONSORED · TEAM OF 4
            </span>
            <h3 className="font-display font-semibold text-[clamp(24px,3vw,32px)] mt-4 text-ink">
              Turning long announcements into short, private notifications.
            </h3>
            <p className="text-inkMuted mt-3.5 max-w-[640px] text-[15.5px] leading-relaxed">
              A privacy-preserving, end-to-end system that automatically
              summarizes institutional announcements using a locally-hosted
              AI model and delivers structured WhatsApp notifications to
              students — with zero cloud dependency and full autonomous
              operation.
            </p>
          </div>

          {/* Objectives */}
          <div className="relative z-10 mt-9">
            <SubLabel>Objectives</SubLabel>
            <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-px bg-white/10 border border-white/10 rounded-xl overflow-hidden">
              {objectives.map((o) => (
                <div key={o.num} className="bg-panelAlt p-5">
                  <span className="font-mono text-[10px] text-amber border border-amber/20 rounded px-1.5 py-0.5">
                    {o.num}
                  </span>
                  <h6 className="font-display text-sm font-semibold mt-2.5 text-ink">
                    {o.title}
                  </h6>
                  <p className="text-[12.5px] text-inkMuted mt-1.5 leading-relaxed">
                    {o.desc}
                  </p>
                </div>
              ))}
            </div>
          </div>

          {/* Methodology */}
          <div className="relative z-10 mt-9">
            <SubLabel>Methodology</SubLabel>
            <div className="flex flex-col md:flex-row items-start gap-5 md:gap-0 overflow-x-auto pb-1.5">
              {methodology.map((m, i) => (
                <div
                  key={m.step}
                  className="relative flex flex-row md:flex-col items-center md:text-center gap-3.5 md:gap-0 flex-1 min-w-0 md:min-w-[130px]"
                >
                  {i < methodology.length - 1 && (
                    <span className="hidden md:block absolute top-[17px] left-[calc(50%+30px)] w-[calc(100%-30px)] h-px bg-white/15" />
                  )}
                  <div className="w-[34px] h-[34px] rounded-full bg-panelAlt border border-white/15 flex items-center justify-center font-mono text-sm text-amber font-semibold flex-none z-10">
                    {m.step}
                  </div>
                  <div className="md:mt-3">
                    <div className="font-display text-[13.5px] font-semibold text-ink">{m.label}</div>
                    <div className="text-[11.5px] text-inkMuted mt-1 leading-relaxed max-w-[150px]">{m.desc}</div>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Results */}
          <div className="relative z-10 mt-9">
            <SubLabel>Results</SubLabel>
            <div className="grid grid-cols-2 md:grid-cols-3 gap-px bg-white/10 border border-white/10 rounded-xl overflow-hidden">
              {stats.map((s) => (
                <div key={s.lab} className="bg-panelAlt px-5 py-5">
                  <div className="font-display text-[26px] font-bold text-amber">{s.num}</div>
                  <div className="font-mono text-[10.5px] text-inkMuted mt-1.5 leading-relaxed">{s.lab}</div>
                </div>
              ))}
            </div>
          </div>

          {/* Team + SDG */}
          <div className="relative z-10 mt-9 grid grid-cols-1 md:grid-cols-2 gap-7">
            <div>
              <SubLabel>Team</SubLabel>
              <div className="flex gap-3.5 flex-wrap">
                <div className="flex items-center gap-2.5 border border-white/10 rounded-full pl-1.5 pr-3.5 py-1.5">
                  <span className="w-7 h-7 rounded-full bg-panelAlt border border-amber/20 text-amber flex items-center justify-center font-mono text-[10.5px] font-semibold flex-none">
                    04
                  </span>
                  <span className="text-[12.5px] text-ink font-semibold">
                    Team of 4 — Vidyavardhaka CE
                  </span>
                </div>
              </div>
            </div>
            <div>
              <SubLabel>SDG mapping</SubLabel>
              <div className="flex gap-2.5 flex-wrap">
                {sdgs.map((s) => (
                  <span
                    key={s}
                    className="font-mono text-[11px] text-teal border border-teal/20 bg-teal/10 px-3 py-1.5 rounded-md"
                  >
                    {s}
                  </span>
                ))}
              </div>
            </div>
          </div>

          <div className="relative z-10 flex gap-2 flex-wrap mt-9">
            {tags.map((t) => (
              <span
                key={t}
                className="font-mono text-[11px] text-inkMuted border border-white/10 px-2.5 py-1.5 rounded-md"
              >
                {t}
              </span>
            ))}
          </div>

          <div className="relative z-10 mt-7">
            <a
              href="https://github.com/ANUSHREE52/Full-Stack"
              target="_blank"
              rel="noopener noreferrer"
              className="font-mono text-[13px] px-5 py-3 rounded-lg border border-white/15 text-ink inline-flex items-center gap-2 transition-all hover:-translate-y-0.5 hover:border-teal hover:text-teal"
            >
              View on GitHub →
            </a>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
