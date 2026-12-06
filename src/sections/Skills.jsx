import { Blocks, Mail, Atom, Store, Palette, Wrench } from "lucide-react";
import { skillGroups } from "../data/portfolio";

const ICONS = {
  "HubSpot CMS": Blocks,
  "Email & Sales Hub": Mail,
  "CMS React": Atom,
  Marketplace: Store,
  Frontend: Palette,
  "Tools & workflow": Wrench,
};

export default function Skills() {
  return (
    <section id="skills" className="relative scroll-mt-24 overflow-hidden bg-hs-night py-28">
      <div className="blob left-1/4 top-0 h-[420px] w-[420px] bg-hs-orange/15" />
      <div className="blob -right-32 bottom-0 h-[380px] w-[380px] bg-hs-teal/15 [animation-delay:-7s]" />

      <div className="container-x relative">
        <div data-reveal className="max-w-2xl">
          <p className="eyebrow">Skills</p>
          <h2 className="section-title mt-4">
            HubSpot from <span className="text-gradient">end to end</span>
          </h2>
          <p className="mt-5 text-lg text-soft">
            Websites, themes, emails, quotes and CRM dashboards, plus the
            frontend skills that make it all look sharp.
          </p>
        </div>

        <div data-stagger className="mt-14 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          {skillGroups.map((g) => {
            const Icon = ICONS[g.title] || Blocks;
            return (
              <div
                key={g.title}
                className={`group rounded-3xl p-7 transition-all duration-500 hover:-translate-y-1 ${
                  g.featured
                    ? "glass-strong bg-gradient-to-br from-hs-orange/20 via-white/[0.06] to-hs-violet/20"
                    : "glass hover:bg-white/[0.09]"
                }`}
              >
                <div className="grid h-12 w-12 place-items-center rounded-2xl bg-gradient-to-br from-hs-orange to-hs-violet shadow-[inset_0_1px_0_rgba(255,255,255,0.35)]">
                  <Icon size={22} />
                </div>
                <h3 className="mt-6 text-xl font-bold">{g.title}</h3>
                <p className="mt-2 text-white/60">{g.blurb}</p>
                <div className="mt-6 flex flex-wrap gap-2">
                  {g.skills.map((s) => (
                    <span key={s} className="chip">
                      {s}
                    </span>
                  ))}
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
