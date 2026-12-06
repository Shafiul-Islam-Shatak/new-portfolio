import { useState } from "react";
import { ArrowUpRight, Check } from "lucide-react";
import { profile, themes } from "../data/portfolio";

const FILTERS = ["All", "Free", "Premium"];

const ThemeCard = ({ theme }) => {
  const isFree = theme.price === "Free";
  return (
    <article
      data-theme-card
      className="glass group flex flex-col overflow-hidden rounded-3xl transition-all duration-500 hover:-translate-y-1.5 hover:border-hs-orange/40 hover:shadow-[0_30px_60px_-25px_rgba(255,122,89,0.35)]"
    >
      <a
        href={theme.url}
        target="_blank"
        rel="noopener noreferrer"
        className="relative m-2 block aspect-[4/3] overflow-hidden rounded-[1.25rem] bg-hs-panel"
      >
        <img
          src={theme.image}
          alt={`${theme.name} HubSpot theme by HubXpert`}
          loading="lazy"
          className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-105"
        />
        <span
          className={`absolute left-4 top-4 rounded-full px-3 py-1 font-mono text-xs font-medium ${
            isFree ? "border border-white/20 bg-hs-ink/85 text-white backdrop-blur-md" : "bg-gradient-to-r from-hs-orange to-hs-violet text-white"
          }`}
        >
          {theme.price}
        </span>
      </a>

      <div className="flex flex-1 flex-col p-6">
        <div className="flex items-center justify-between gap-3">
          <p className="font-mono text-xs uppercase tracking-widest text-hs-orange">
            {theme.category}
          </p>
          <p className="text-xs text-white/45">{theme.installs}</p>
        </div>
        <h3 className="mt-2 text-2xl font-bold">{theme.name}</h3>
        <p className="mt-3 text-[15px] leading-relaxed text-soft">{theme.summary}</p>

        <ul className="mt-5 space-y-2">
          {theme.features.map((f) => (
            <li key={f} className="flex items-center gap-2 text-sm text-white/80">
              <Check size={15} className="text-hs-teal" /> {f}
            </li>
          ))}
        </ul>

        <a
          href={theme.url}
          target="_blank"
          rel="noopener noreferrer"
          className="mt-auto inline-flex items-center gap-1.5 pt-6 font-display text-sm font-semibold text-white transition-colors group-hover:text-hs-orange"
        >
          View on Marketplace
          <ArrowUpRight
            size={16}
            className="transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5"
          />
        </a>
      </div>
    </article>
  );
};

export default function Themes() {
  const [filter, setFilter] = useState("All");
  const shown = themes.filter((t) =>
    filter === "All" ? true : filter === "Free" ? t.price === "Free" : t.price !== "Free"
  );

  return (
    <section id="themes" className="relative scroll-mt-24 overflow-hidden py-28">
      <div className="blob -left-40 top-1/3 h-[420px] w-[420px] bg-hs-orange/15" />
      <div className="blob -right-40 bottom-20 h-[420px] w-[420px] bg-hs-violet/20 [animation-delay:-8s]" />
      <div className="container-x relative">
        <div data-reveal className="flex flex-col justify-between gap-8 md:flex-row md:items-end">
          <div className="max-w-2xl">
            <p className="eyebrow">HubSpot Template Marketplace</p>
            <h2 className="section-title mt-4">Themes I've built at <span className="text-gradient">HubXpert</span></h2>
            <p className="mt-5 text-lg text-soft">
              Nine drag-and-drop themes, live on the HubSpot Marketplace, for
              agencies, gyms, clinics, travel and wellness brands, and manufacturers.
            </p>
          </div>

          <div className="glass flex shrink-0 gap-1 rounded-full p-1">
            {FILTERS.map((f) => (
              <button
                key={f}
                onClick={() => setFilter(f)}
                className={`rounded-full px-5 py-2 text-sm font-semibold transition-colors ${
                  filter === f ? "bg-white/15 text-white shadow-[inset_0_1px_0_rgba(255,255,255,0.2)]" : "text-white/55 hover:text-white"
                }`}
              >
                {f}
              </button>
            ))}
          </div>
        </div>

        <div data-stagger className="mt-14 grid gap-7 sm:grid-cols-2 lg:grid-cols-3">
          {shown.map((t) => (
            <ThemeCard key={t.name} theme={t} />
          ))}
        </div>

        <div className="mt-14 text-center">
          <a
            href={profile.marketplace}
            target="_blank"
            rel="noopener noreferrer"
            className="btn-glass"
          >
            See all HubXpert themes on HubSpot <ArrowUpRight size={16} />
          </a>
        </div>
      </div>
    </section>
  );
}
