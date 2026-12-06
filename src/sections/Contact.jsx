import { useState } from "react";
import { Mail, Send, Github, Linkedin, Facebook } from "lucide-react";
import { profile } from "../data/portfolio";

const empty = { name: "", email: "", message: "" };

export default function Contact() {
  const [form, setForm] = useState(empty);
  const [status, setStatus] = useState(null);
  const [sending, setSending] = useState(false);

  // Messages are delivered by Web3Forms (same key as the old site)
  const handleSubmit = async (e) => {
    e.preventDefault();
    setSending(true);
    const data = new FormData();
    data.append("access_key", "198e1d59-029c-43c1-939c-23e521856570");
    data.append("subject", "New message from your portfolio");
    Object.entries(form).forEach(([k, v]) => data.append(k, v));
    try {
      const res = await fetch("https://api.web3forms.com/submit", { method: "POST", body: data });
      const json = await res.json();
      if (res.ok && json.success) {
        setStatus({ ok: true, text: "Thanks! Your message is on its way." });
        setForm(empty);
      } else {
        setStatus({ ok: false, text: json.message || "Something went wrong. Please try again." });
      }
    } catch {
      setStatus({ ok: false, text: "Something went wrong. Please try again." });
    }
    setSending(false);
  };

  const input =
    "w-full rounded-2xl border border-white/10 bg-white/[0.05] px-5 py-4 text-white placeholder:text-white/40 outline-none backdrop-blur transition focus:border-hs-orange/70 focus:bg-white/[0.08] focus:ring-4 focus:ring-hs-orange/15";

  return (
    <section id="contact" className="relative scroll-mt-24 overflow-hidden pb-10 pt-28">
      <div className="blob left-10 top-40 h-[380px] w-[380px] bg-hs-orange/25" />
      <div className="blob right-10 top-60 h-[380px] w-[380px] bg-hs-violet/25 [animation-delay:-9s]" />
      <div className="container-x relative">
        <div className="glass-strong grid gap-12 overflow-hidden rounded-[2.5rem] p-8 sm:p-14 lg:grid-cols-2">
          <div data-reveal>
            <p className="eyebrow">Contact</p>
            <h2 className="section-title mt-4">
              Need a HubSpot website, template or theme? <span className="text-gradient">Let's talk.</span>
            </h2>
            <p className="mt-5 text-lg text-soft">
              I'm open to HubSpot CMS projects, email and quote templates, custom
              modules and collaborations. I usually reply within a day.
            </p>

            <div className="mt-10">
              <a href={`mailto:${profile.email}`} className="flex items-center gap-4 font-medium hover:text-hs-orange">
                <span className="glass grid h-11 w-11 place-items-center rounded-full">
                  <Mail size={18} />
                </span>
                {profile.email}
              </a>
            </div>

            <div className="mt-10 flex gap-3">
              {[
                [profile.socials.linkedin, Linkedin, "LinkedIn"],
                [profile.socials.github, Github, "GitHub"],
                [profile.socials.facebook, Facebook, "Facebook"],
              ].map(([href, Icon, label]) => (
                <a
                  key={label}
                  href={href}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={label}
                  className="glass grid h-11 w-11 place-items-center rounded-full text-white transition hover:-translate-y-0.5 hover:bg-hs-orange"
                >
                  <Icon size={18} />
                </a>
              ))}
            </div>
          </div>

          <form data-reveal onSubmit={handleSubmit} className="space-y-4">
            <input
              className={input}
              placeholder="Your name"
              required
              value={form.name}
              onChange={(e) => setForm({ ...form, name: e.target.value })}
            />
            <input
              className={input}
              type="email"
              placeholder="Your email"
              required
              value={form.email}
              onChange={(e) => setForm({ ...form, email: e.target.value })}
            />
            <textarea
              className={`${input} min-h-[160px] resize-y`}
              placeholder="Tell me about your project"
              required
              value={form.message}
              onChange={(e) => setForm({ ...form, message: e.target.value })}
            />
            <button type="submit" disabled={sending} className="btn-liquid w-full !py-4 disabled:opacity-60">
              {sending ? "Sending…" : "Send message"} <Send size={16} />
            </button>
            {status && (
              <p className={`text-sm ${status.ok ? "text-hs-teal" : "text-red-400"}`}>{status.text}</p>
            )}
          </form>
        </div>

        <footer className="flex flex-col items-center justify-between gap-3 py-10 text-sm text-white/45 sm:flex-row">
          <p>© {new Date().getFullYear()} {profile.name}</p>
          <p>HubSpot React CMS Developer · Built with React, Tailwind &amp; GSAP</p>
        </footer>
      </div>
    </section>
  );
}
