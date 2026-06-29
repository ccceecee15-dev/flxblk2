import React from "react";
import { motion } from "framer-motion";

const stagger = { hidden: {}, show: { transition: { staggerChildren: 0.08, delayChildren: 0.1 } } };
const fadeUp = { hidden: { opacity: 0, y: 10 }, show: { opacity: 1, y: 0 } };

export function About() {
  return (
    <motion.div
      variants={stagger}
      initial="hidden"
      animate="show"
      className="px-10 py-14 md:px-16 md:py-20 max-w-4xl mx-auto"
    >
      {/* Header */}
      <motion.div variants={fadeUp} className="mb-20">
        <p className="text-[11px] font-semibold tracking-widest uppercase text-muted-foreground/50 mb-5">About FLEXBLOK DS</p>
        <h1 className="text-[2.5rem] md:text-[3rem] font-semibold tracking-[-0.03em] leading-[1.08] text-foreground mb-6 max-w-2xl">
          A visual operating system for the decentralized enterprise.
        </h1>
        <p className="text-[1.1rem] text-muted-foreground leading-[1.8] max-w-xl">
          FLEXBLOK DS is not a component library. It is a complete design language — a system of values, patterns, and principles that define how FLEXBLOK products look, feel, and behave.
        </p>
      </motion.div>

      {/* Philosophy pillars */}
      <motion.section variants={fadeUp} className="mb-20">
        <p className="text-[11px] font-semibold tracking-widest uppercase text-muted-foreground/50 mb-10">Design Philosophy</p>
        <div className="space-y-0 border border-border/60 rounded-2xl overflow-hidden shadow-card">
          {[
            {
              n: "01",
              title: "Precision",
              body: "Every component is engineered with exactness. Spacing values trace to a 4px grid. Shadows are multi-stop and organic. Typography is set at optical sizes. Nothing is arbitrary."
            },
            {
              n: "02",
              title: "Calm",
              body: "Interfaces should reduce cognitive load, not add to it. We choose warmth over noise, restraint over decoration, breathing room over density."
            },
            {
              n: "03",
              title: "Trust",
              body: "In decentralized systems, the UI is the only proxy for security. The design must instill confidence immediately — through visual hierarchy, clear state communication, and consistent behavior."
            },
            {
              n: "04",
              title: "Scale",
              body: "Components are built to handle real data. Tables support thousands of rows. Empty states have personality. Loading states are elegant. Every edge case is designed."
            },
            {
              n: "05",
              title: "Craftsmanship",
              body: "The details other design systems ignore are the ones we obsess over. Hover states. Focus rings. Transition timing. Scroll behavior. These are the differences between a tool and a product."
            },
          ].map((p, i, arr) => (
            <div key={p.n} className={`grid md:grid-cols-[96px_1fr] gap-6 px-8 py-8 bg-card ${i < arr.length - 1 ? "border-b border-border/40" : ""}`}>
              <div className="text-[2.5rem] font-bold text-muted-foreground/[0.08] leading-none select-none pt-1">{p.n}</div>
              <div>
                <h3 className="text-[15px] font-semibold text-foreground mb-2">{p.title}</h3>
                <p className="text-[13px] text-muted-foreground leading-[1.75]">{p.body}</p>
              </div>
            </div>
          ))}
        </div>
      </motion.section>

      {/* Design references */}
      <motion.section variants={fadeUp} className="mb-20">
        <p className="text-[11px] font-semibold tracking-widest uppercase text-muted-foreground/50 mb-6">Inspiration</p>
        <p className="text-[13px] text-muted-foreground leading-[1.75] max-w-2xl mb-8">
          FLEXBLOK DS does not imitate any single product. Instead, it captures the <em>emotional qualities</em> of products that have earned respect through exceptional craft.
        </p>
        <div className="grid grid-cols-2 md:grid-cols-3 gap-3">
          {[
            { name: "Anthropic", quality: "Editorial warmth. Calm surfaces. Trust through restraint." },
            { name: "Linear", quality: "Pixel-perfect precision. Floating panels. Interaction density." },
            { name: "Stripe", quality: "Layered depth. Premium charts. Restrained gradients." },
            { name: "Apple", quality: "Perfect proportions. Visual hierarchy. Uncompromising balance." },
            { name: "Vercel", quality: "Dark-mode sophistication. Developer-grade clarity. Monochrome depth." },
            { name: "Notion", quality: "Spatial composition. Editorial layout. Confident whitespace." },
          ].map((r) => (
            <div key={r.name} className="p-5 rounded-[12px] border border-border/60 bg-card shadow-card">
              <p className="text-[13px] font-semibold text-foreground mb-1.5">{r.name}</p>
              <p className="text-[11px] text-muted-foreground leading-[1.6]">{r.quality}</p>
            </div>
          ))}
        </div>
      </motion.section>

      {/* Changelog */}
      <motion.section variants={fadeUp}>
        <p className="text-[11px] font-semibold tracking-widest uppercase text-muted-foreground/50 mb-6">Changelog</p>
        <div className="space-y-0 border border-border/60 rounded-2xl overflow-hidden shadow-card">
          {[
            { version: "v0.2.0", date: "Jun 29, 2026", status: "Current", changes: "Version 2 — Complete visual overhaul. Elevated foundations, redesigned all pages, new shadow system, editorial layouts, and 8 industry templates." },
            { version: "v0.1.1", date: "Jun 2026", status: "Released", changes: "Shell elevation pass — warm palette, sidebar accent indicators, command palette grouping, and home page stagger animations." },
            { version: "v0.1.0", date: "Jun 2026", status: "Released", changes: "Initial release. Foundations, Components, Blockchain primitives, Patterns, and basic Templates." },
          ].map((r, i, arr) => (
            <div key={r.version} className={`grid md:grid-cols-[120px_80px_80px_1fr] gap-4 px-7 py-5 bg-card ${i < arr.length - 1 ? "border-b border-border/40" : ""}`}>
              <p className="text-[13px] font-mono font-semibold text-primary">{r.version}</p>
              <p className="text-[12px] text-muted-foreground whitespace-nowrap">{r.date}</p>
              <div>
                <span className={`inline-flex items-center px-2 py-0.5 rounded-full text-[10px] font-semibold ${r.status === "Current" ? "bg-primary/10 text-primary" : "bg-muted text-muted-foreground"}`}>
                  {r.status}
                </span>
              </div>
              <p className="text-[12px] text-muted-foreground leading-[1.65]">{r.changes}</p>
            </div>
          ))}
        </div>
        <div className="mt-4 px-2 flex items-center gap-2">
          <div className="w-1.5 h-1.5 rounded-full bg-muted-foreground/30" />
          <p className="text-[11px] text-muted-foreground/50">Roadmap: v0.3.0 — Figma kit, accessibility audit, interactive Storybook, dark mode refinement, mobile patterns.</p>
        </div>
      </motion.section>
    </motion.div>
  );
}
