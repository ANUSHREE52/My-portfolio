import { Reveal } from "./Reveal";

export default function ContactFooter() {
  return (
    <footer className="pt-24 pb-10 border-t border-white/10 mt-5" id="contact">
      <div className="max-w-[1180px] mx-auto px-8">
        <Reveal className="bg-panel border border-white/10 rounded-2xl px-9 py-9 flex justify-between items-center gap-5 flex-wrap">
          <div>
            <div className="font-mono text-[12.5px] text-teal">$ anushree --contact</div>
            <h3 className="font-display font-semibold text-[clamp(22px,3vw,30px)] mt-3 text-ink">
              Let&apos;s build something.
            </h3>
            <p className="text-inkMuted mt-2.5 text-[14.5px]">
              Open to full-time roles and collaborative projects. Fastest
              reply is by email.
            </p>
          </div>
          <div className="flex gap-3 flex-wrap">
            <a
              href="mailto:anushreenwork@gmail.com"
              className="font-mono text-[13px] px-5 py-3 rounded-lg bg-amber text-[#191307] font-semibold inline-flex items-center gap-2 transition-transform hover:-translate-y-0.5"
            >
              Email me →
            </a>
            <a
              href="https://github.com/ANUSHREE52"
              target="_blank"
              rel="noopener noreferrer"
              className="font-mono text-[13px] px-5 py-3 rounded-lg border border-white/15 text-ink inline-flex items-center gap-2 transition-all hover:-translate-y-0.5 hover:border-teal hover:text-teal"
            >
              GitHub
            </a>
            <a
              href="https://www.linkedin.com/in/anushree-n-462544263/"
              target="_blank"
              rel="noopener noreferrer"
              className="font-mono text-[13px] px-5 py-3 rounded-lg border border-white/15 text-ink inline-flex items-center gap-2 transition-all hover:-translate-y-0.5 hover:border-teal hover:text-teal"
            >
              LinkedIn
            </a>
          </div>
        </Reveal>

        <div className="flex justify-between items-center mt-9 font-mono text-[11.5px] text-inkFaint flex-wrap gap-3">
          <span>© 2026 Anushree N. Built from scratch, no template.</span>
          <div className="flex gap-5">
            <a href="mailto:anushreenwork@gmail.com" className="hover:text-teal">Email</a>
            <a href="https://github.com/ANUSHREE52" target="_blank" rel="noopener noreferrer" className="hover:text-teal">GitHub</a>
            <a href="https://www.linkedin.com/in/anushree-n-462544263/" target="_blank" rel="noopener noreferrer" className="hover:text-teal">LinkedIn</a>
          </div>
        </div>
      </div>
    </footer>
  );
}
