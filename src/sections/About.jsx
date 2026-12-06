import { Globe, LayoutDashboard, Mail, FileText, Store, Blocks } from "lucide-react";
import { profile } from "../data/portfolio";

const ICONS = [Globe, LayoutDashboard, Mail, FileText, Store, Blocks];

export default function About() {
  return (
    <section id="about" className="relative scroll-mt-24 overflow-hidden bg-hs-night py-28">
      <div className="blob -right-40 top-20 h-[380px] w-[380px] bg-hs-violet/20" />

      <div className="container-x relative">
        <div className="grid gap-12 lg:grid-cols-[1fr_1.1fr] lg:items-end">
          <div data-reveal>
            <p className="eyebrow">About me</p>
            <h2 className="section-title mt-4">
              From intern to building across the{" "}
              <span className="text-gradient">whole HubSpot platform.</span>
            </h2>
          </div>
          <div data-reveal>
            {profile.bio.map((p) => (
              <p key={p.slice(0, 20)} className="mt-4 text-lg leading-relaxed text-soft first:mt-0">
                {p}
              </p>
            ))}
          </div>
        </div>

        <p data-reveal className="mt-20 font-display text-xl font-semibold">
          What I've built for HubXpert clients
        </p>
        <div data-stagger className="mt-6 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {profile.clientWork.map((item, i) => {
            const Icon = ICONS[i % ICONS.length];
            return (
              <div
                key={item.title}
                className="glass group rounded-3xl p-6 transition-all duration-500 hover:-translate-y-1 hover:bg-white/[0.09]"
              >
                <div className="grid h-11 w-11 place-items-center rounded-2xl bg-gradient-to-br from-hs-orange/90 to-hs-violet/90 shadow-[inset_0_1px_0_rgba(255,255,255,0.3)]">
                  <Icon size={20} />
                </div>
                <h3 className="mt-5 text-lg font-bold">{item.title}</h3>
                <p className="mt-2 text-[15px] leading-relaxed text-soft">{item.text}</p>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
