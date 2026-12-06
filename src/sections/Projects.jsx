import { Github, ArrowUpRight } from "lucide-react";
import { projects } from "../data/portfolio";

export default function Projects() {
  return (
    <section id="projects" className="relative scroll-mt-24 overflow-hidden py-28">
      <div className="blob right-0 top-10 h-[360px] w-[360px] bg-hs-teal/10" />
      <div className="container-x relative">
        <div data-reveal className="max-w-2xl">
          <p className="eyebrow">Beyond themes</p>
          <h2 className="section-title mt-4">Other things I've built</h2>
          <p className="mt-5 text-lg text-soft">
            HubSpot developer projects and full-stack apps from my MERN days.
          </p>
        </div>

        <div data-stagger className="mt-12 grid gap-6 md:grid-cols-2">
          {projects.map((p) => (
            <article
              key={p.title}
              className="glass group flex flex-col rounded-3xl p-7 transition-all duration-500 hover:-translate-y-1 hover:border-hs-orange/40"
            >
              <div className="flex items-start justify-between gap-4">
                <h3 className="text-xl font-bold leading-snug">{p.title}</h3>
                <div className="flex shrink-0 gap-3 text-white/50">
                  {p.github && (
                    <a href={p.github} target="_blank" rel="noopener noreferrer" aria-label="GitHub" className="hover:text-hs-orange">
                      <Github size={19} />
                    </a>
                  )}
                  {p.demo && (
                    <a href={p.demo} target="_blank" rel="noopener noreferrer" aria-label="Live demo" className="hover:text-hs-orange">
                      <ArrowUpRight size={20} />
                    </a>
                  )}
                </div>
              </div>
              <p className="mt-3 flex-1 text-[15px] leading-relaxed text-soft">
                {p.description}
              </p>
              <div className="mt-6 flex flex-wrap gap-2">
                {p.tags.map((t) => (
                  <span key={t} className="rounded-full bg-white/[0.06] px-3 py-1 font-mono text-xs text-white/70">
                    {t}
                  </span>
                ))}
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
