import { experience, education } from "../data/portfolio";
import { GraduationCap, ArrowUpRight } from "lucide-react";

export default function Experience() {
  return (
    <section id="experience" className="relative scroll-mt-24 overflow-hidden py-28">
      <div className="blob -left-40 top-20 h-[420px] w-[420px] bg-hs-violet/20" />
      <div className="container-x relative grid gap-16 lg:grid-cols-[1.4fr_1fr]">
        <div>
          <div data-reveal>
            <p className="eyebrow">Experience</p>
            <h2 className="section-title mt-4">My journey at <span className="text-gradient">HubXpert</span></h2>
          </div>

          <ol className="relative mt-12 border-l border-white/15 pl-8">
            {experience.map((job) => (
              <li key={job.role} data-reveal className="glass relative mb-8 rounded-3xl p-7 last:mb-0">
                <span
                  className={`absolute -left-[42px] top-8 grid h-5 w-5 place-items-center rounded-full ${
                    job.current ? "bg-hs-orange" : "bg-white/30"
                  }`}
                >
                  {job.current && (
                    <span className="h-5 w-5 animate-ping rounded-full bg-hs-orange/60" />
                  )}
                </span>
                <p className="font-mono text-sm text-hs-orange">{job.period}</p>
                <h3 className="mt-2 text-2xl font-bold">{job.role}</h3>
                <p className="mt-1 flex flex-wrap items-center gap-2 text-white/60">
                  {job.company}
                  <span className="rounded-full border border-white/15 bg-white/10 px-2.5 py-0.5 text-xs text-white/80">
                    HubSpot Platinum Solutions Partner
                  </span>
                </p>
                <ul className="mt-5 space-y-3">
                  {job.points.map((p) => (
                    <li key={p} className="flex gap-3 text-white/80">
                      <span className="mt-2.5 h-1.5 w-1.5 shrink-0 rounded-full bg-hs-orange" />
                      {p}
                    </li>
                  ))}
                </ul>
              </li>
            ))}
          </ol>
        </div>

        <div data-reveal>
          <div className="glass-strong rounded-3xl p-8 lg:sticky lg:top-28">
            <p className="flex items-center gap-2 font-display text-lg font-semibold">
              <GraduationCap size={20} className="text-hs-orange" /> Education
            </p>
            <ul className="mt-6 space-y-6">
              {education.map((e) => (
                <li key={e.title} className="border-t border-white/10 pt-6 first:border-0 first:pt-0">
                  <p className="font-mono text-xs text-white/50">{e.period}</p>
                  <p className="mt-1 font-semibold">{e.title}</p>
                  <p className="text-sm text-white/60">{e.place}</p>
                  {e.link ? (
                    <a
                      href={e.link}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="mt-1 inline-flex items-center gap-1 text-sm text-hs-orange hover:underline"
                    >
                      {e.note} <ArrowUpRight size={14} />
                    </a>
                  ) : (
                    <p className="mt-1 text-sm text-hs-orange">{e.note}</p>
                  )}
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>
    </section>
  );
}
