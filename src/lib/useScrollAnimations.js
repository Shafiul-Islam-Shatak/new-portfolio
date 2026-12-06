import { useLayoutEffect } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

// GSAP animations for the whole page.
//  - [data-hero]         hero text, animated in on load
//  - [data-hero-visual]  hero photo, slides in and drifts on scroll
//  - [data-float]        hero badges that bob up and down
//  - [data-count]        numbers that count up
//  - [data-reveal]       fades up when scrolled into view
//  - [data-stagger]      its children fade up one after another
export default function useScrollAnimations() {
  useLayoutEffect(() => {
    const mm = gsap.matchMedia();

    // Respect visitors who turned on "reduce motion" in their OS
    mm.add("(prefers-reduced-motion: no-preference)", () => {
      // Hero intro
      const tl = gsap.timeline({ defaults: { ease: "power3.out" } });
      tl.from("[data-hero]", { y: 40, opacity: 0, duration: 0.9, stagger: 0.12 })
        .from("[data-hero-visual]", { x: 60, opacity: 0, rotate: 2, duration: 1.1 }, "-=0.8");

      // Stats count up
      gsap.utils.toArray("[data-count]").forEach((el) => {
        const end = Number(el.dataset.count);
        const obj = { v: 0 };
        gsap.to(obj, {
          v: end,
          duration: 1.6,
          delay: 0.6,
          ease: "power2.out",
          onUpdate: () => (el.textContent = Math.round(obj.v)),
        });
      });

      // Glass badges around the photo bob gently up and down
      gsap.utils.toArray("[data-float]").forEach((el, i) => {
        gsap.to(el, {
          y: i % 2 ? 10 : -10,
          duration: 2.6 + i * 0.4,
          ease: "sine.inOut",
          yoyo: true,
          repeat: -1,
          delay: 1.2,
        });
      });

      // Photo drifts up slightly as you scroll past the hero
      gsap.to("[data-hero-visual]", {
        yPercent: -12,
        ease: "none",
        scrollTrigger: { trigger: "#top", start: "top top", end: "bottom top", scrub: true },
      });

      // Single blocks
      gsap.utils.toArray("[data-reveal]").forEach((el) => {
        gsap.from(el, {
          y: 50,
          opacity: 0,
          duration: 0.9,
          ease: "power3.out",
          scrollTrigger: { trigger: el, start: "top 85%", once: true },
        });
      });

      // Grids: children come in one by one
      gsap.utils.toArray("[data-stagger]").forEach((grid) => {
        gsap.from(grid.children, {
          y: 60,
          opacity: 0,
          duration: 0.8,
          ease: "power3.out",
          stagger: 0.1,
          // Hand control back to CSS afterwards so hover effects still work
          clearProps: "transform,opacity",
          scrollTrigger: { trigger: grid, start: "top 85%", once: true },
        });
      });
    });

    // Images can change the page height after first paint
    const refresh = () => ScrollTrigger.refresh();
    window.addEventListener("load", refresh);

    return () => {
      window.removeEventListener("load", refresh);
      mm.revert();
    };
  }, []);
}
