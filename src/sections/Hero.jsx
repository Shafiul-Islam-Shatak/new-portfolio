import { ArrowRight, Download, Mail, Layers } from "lucide-react";
import { profile, stats } from "../data/portfolio";
import photo from "../assets/images/shatak-summit.jpg";

export default function Hero() {
  return (
    <section id="top" className="relative overflow-hidden pb-24 pt-36 sm:pt-44">
      {/* Background: grid lines + glowing blobs the glass sits on */}
      <div className="grid-lines absolute inset-0 [mask-image:radial-gradient(ellipse_at_center,black_20%,transparent_70%)]" />
      <div className="blob -left-32 top-10 h-[420px] w-[420px] bg-hs-violet/30" />
      <div className="blob -right-20 top-40 h-[460px] w-[460px] bg-hs-orange/25 [animation-delay:-6s]" />
      <div className="blob bottom-0 left-1/3 h-[300px] w-[300px] bg-hs-teal/15 [animation-delay:-11s]" />

      <div className="container-x relative grid items-center gap-16 lg:grid-cols-[1.2fr_1fr]">
        <div className="min-w-0">
          <p data-hero className="glass inline-flex flex-wrap items-center gap-2 rounded-full px-4 py-2 font-mono text-xs uppercase tracking-[0.14em] text-white/80 sm:tracking-[0.2em]">
            <span className="h-2 w-2 animate-pulse rounded-full bg-hs-teal" />
            {profile.role} · {profile.company}
          </p>

          <h1
            data-hero
            className="mt-7 font-display text-[2.6rem] font-extrabold leading-[1.05] tracking-tight sm:text-6xl lg:text-7xl"
          >
            I build HubSpot experiences{" "}
            <span className="text-gradient">teams love</span> to use.
          </h1>

          <p data-hero className="mt-7 max-w-xl text-lg leading-relaxed text-soft">
            Hi, I'm {profile.name}. I build HubSpot websites, Marketplace themes,
            email and quote templates, CRM dashboards and CMS React modules for
            clients at HubXpert, a HubSpot Platinum Solutions Partner.
          </p>

          <div data-hero className="mt-9 flex flex-wrap gap-4">
            <a href="#themes" className="btn-liquid">
              See my themes <ArrowRight size={16} />
            </a>
            <a href={profile.resume} className="btn-glass">
              Download resume <Download size={16} />
            </a>
          </div>

          <dl data-hero className="glass mt-12 grid max-w-lg grid-cols-3 gap-4 rounded-3xl p-5 sm:p-6">
            {stats.map((s) => (
              <div key={s.label}>
                <dt className="sr-only">{s.label}</dt>
                <dd className="font-display text-3xl font-bold sm:text-4xl">
                  <span data-count={s.value}>{s.value}</span>
                  <span className="text-hs-orange">{s.suffix}</span>
                </dd>
                <p className="mt-1 text-xs leading-snug text-white/55 sm:text-sm">{s.label}</p>
              </div>
            ))}
          </dl>
        </div>

        {/* Photo in a rounded glass frame (3:4, no oval) */}
        <div data-hero-visual className="relative mx-auto w-full max-w-md min-w-0">
          <div className="absolute -inset-3 rounded-[2.75rem] bg-gradient-to-br from-hs-orange/50 to-hs-violet/50 blur-2xl" />
          <div className="glass-strong relative rounded-[2.5rem] p-3">
            <img
              src={photo}
              alt={`${profile.name} at HubSpot for Bangladesh Growth Summit 2025`}
              className="aspect-[3/4] w-full rounded-[2rem] object-cover object-top"
            />
          </div>

          <div data-float className="glass-strong absolute -left-4 top-12 rounded-2xl px-4 py-3 sm:-left-10">
            <p className="flex items-center gap-2 font-mono text-[11px] uppercase tracking-widest text-white/60">
              <Layers size={12} /> Marketplace
            </p>
            <p className="font-display text-lg font-bold">9 live themes</p>
          </div>

          <div data-float className="glass-strong absolute -right-2 bottom-24 rounded-2xl px-4 py-3 sm:-right-8">
            <p className="font-mono text-[11px] uppercase tracking-widest text-white/60">Now at</p>
            <p className="font-display text-lg font-bold">{profile.company}</p>
            <p className="mt-1 inline-flex items-center gap-1 rounded-full bg-gradient-to-r from-slate-200 to-white px-2 py-0.5 text-[10px] font-semibold uppercase tracking-wider text-hs-ink">
              Platinum Partner
            </p>
          </div>

          <a
            href="#contact"
            data-float
            className="glass-strong absolute -bottom-5 left-1/2 flex -translate-x-1/2 items-center gap-2 whitespace-nowrap rounded-full px-5 py-2.5 text-sm font-semibold transition hover:bg-white/20"
          >
            <span className="h-2 w-2 rounded-full bg-hs-teal" />
            Open to HubSpot projects <Mail size={14} />
          </a>
        </div>
      </div>
    </section>
  );
}
