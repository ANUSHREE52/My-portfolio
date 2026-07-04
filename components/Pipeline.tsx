const LINE = "rgba(236,238,241,0.16)";
const PANEL = "#161E27";
const PANEL_ALT = "#1C2632";
const INK = "#ECEEF1";
const INK_MUTED = "#8C96A5";
const AMBER = "#E7A13D";
const TEAL = "#49B8AC";

export default function Pipeline() {
  return (
    <div
      className="relative rounded-[20px] border border-white/10 p-5"
      style={{
        background:
          "radial-gradient(circle at 50% 30%, rgba(73,184,172,0.08), transparent 65%)",
      }}
    >
      <svg
        viewBox="0 0 460 460"
        className="w-full h-auto block"
        role="img"
        aria-label="Diagram of the EduPing pipeline: documents are ingested, summarized by a local LLM, and delivered over WhatsApp."
      >
        {/* input nodes */}
        <g>
          <rect x="14" y="16" width="56" height="30" rx="7" fill={PANEL} stroke={LINE} strokeWidth={1.2} />
          <text x="42" y="35" textAnchor="middle" fontFamily="var(--font-mono)" fontSize="11" fontWeight={600} fill={INK}>PDF</text>
          <rect x="140" y="16" width="56" height="30" rx="7" fill={PANEL} stroke={LINE} strokeWidth={1.2} />
          <text x="168" y="35" textAnchor="middle" fontFamily="var(--font-mono)" fontSize="11" fontWeight={600} fill={INK}>CSV</text>
          <rect x="264" y="16" width="56" height="30" rx="7" fill={PANEL} stroke={LINE} strokeWidth={1.2} />
          <text x="292" y="35" textAnchor="middle" fontFamily="var(--font-mono)" fontSize="11" fontWeight={600} fill={INK}>TXT</text>
          <rect x="388" y="16" width="58" height="30" rx="7" fill={PANEL} stroke={LINE} strokeWidth={1.2} />
          <text x="417" y="35" textAnchor="middle" fontFamily="var(--font-mono)" fontSize="11" fontWeight={600} fill={INK}>DOCX</text>
        </g>

        {/* converging lines */}
        <path d="M42,46 L42,74 Q42,86 60,86 L200,86 Q230,86 230,100" fill="none" stroke={LINE} strokeWidth={1.6} />
        <path d="M168,46 L168,66 Q168,86 190,86 L200,86" fill="none" stroke={LINE} strokeWidth={1.6} />
        <path d="M292,46 L292,66 Q292,86 270,86 L230,86" fill="none" stroke={LINE} strokeWidth={1.6} />
        <path d="M417,46 L417,74 Q417,86 400,86 L230,86 Q230,86 230,100" fill="none" stroke={LINE} strokeWidth={1.6} />
        <path className="animate-flow" d="M42,46 L42,74 Q42,86 60,86 L200,86 Q230,86 230,100" fill="none" stroke={TEAL} strokeWidth={1.6} strokeDasharray="5 7" />
        <path className="animate-flow" d="M417,46 L417,74 Q417,86 400,86 L230,86 Q230,86 230,100" fill="none" stroke={TEAL} strokeWidth={1.6} strokeDasharray="5 7" />

        {/* LLM node */}
        <rect x="110" y="102" width="240" height="66" rx="10" fill={PANEL} stroke={AMBER} strokeWidth={1.2} />
        <text x="230" y="130" textAnchor="middle" fontFamily="var(--font-mono)" fontSize="11" fontWeight={600} fill={INK}>OLLAMA + PHI</text>
        <text x="230" y="147" textAnchor="middle" fontFamily="var(--font-body)" fontSize="9" fill={INK_MUTED}>local inference · zero cloud dependency</text>
        <circle cx="330" cy="115" r="3" fill={AMBER} />

        {/* badge */}
        <rect x="330" y="182" width="118" height="30" rx="15" fill={PANEL_ALT} stroke={AMBER} strokeWidth={1} />
        <text x="389" y="201" textAnchor="middle" fontFamily="var(--font-mono)" fontSize="10.5" fontWeight={600} fill={AMBER}>84% automated</text>
        <path d="M330,197 L318,197" fill="none" stroke={LINE} strokeWidth={1.6} />

        {/* trunk to delivery */}
        <path d="M230,168 L230,224" fill="none" stroke={LINE} strokeWidth={1.6} />
        <path className="animate-flow" d="M230,168 L230,224" fill="none" stroke={TEAL} strokeWidth={1.6} strokeDasharray="5 7" />

        {/* delivery node */}
        <rect x="80" y="226" width="300" height="66" rx="10" fill={PANEL} stroke={LINE} strokeWidth={1.2} />
        <text x="230" y="254" textAnchor="middle" fontFamily="var(--font-mono)" fontSize="11" fontWeight={600} fill={INK}>WHATSAPP DELIVERY</text>
        <text x="230" y="271" textAnchor="middle" fontFamily="var(--font-body)" fontSize="9" fill={INK_MUTED}>Selenium · OTP auth · auto-retry logic</text>

        {/* trunk to admin */}
        <path d="M230,292 L230,332" fill="none" stroke={LINE} strokeWidth={1.6} />
        <path className="animate-flow" d="M230,292 L230,332" fill="none" stroke={TEAL} strokeWidth={1.6} strokeDasharray="5 7" />

        {/* admin node */}
        <rect x="130" y="334" width="200" height="58" rx="10" fill={PANEL} stroke={LINE} strokeWidth={1.2} />
        <text x="230" y="359" textAnchor="middle" fontFamily="var(--font-mono)" fontSize="11" fontWeight={600} fill={INK}>STREAMLIT + SQLITE</text>
        <text x="230" y="376" textAnchor="middle" fontFamily="var(--font-body)" fontSize="9" fill={INK_MUTED}>admin interface &amp; fallback control</text>

        {/* fallback annotation */}
        <path d="M330,392 L330,412 Q330,420 320,420 L100,420" fill="none" stroke={LINE} strokeWidth={1.6} />
        <text x="100" y="438" textAnchor="start" fontFamily="var(--font-body)" fontSize="9" fill={INK_MUTED}>deterministic fallback for edge cases</text>
      </svg>
      <div className="text-center mt-1.5 font-mono text-[11px] tracking-wide text-inkFaint">
        EduPing — end-to-end ingestion → summarization → delivery
      </div>
    </div>
  );
}
