import React from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";

const fadeUp = { hidden: { opacity: 0, y: 8 }, show: { opacity: 1, y: 0 } };

export function Foundations() {
  return (
    <motion.div
      initial={{ opacity: 0, y: 10 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.35, ease: "easeOut" }}
      className="px-10 py-14 md:px-16 md:py-20 max-w-5xl mx-auto"
    >
      {/* Page header */}
      <div className="mb-12">
        <p className="text-[11px] font-semibold tracking-widest uppercase text-muted-foreground/50 mb-4">
          Foundations
        </p>
        <h1 className="text-[2rem] font-semibold tracking-[-0.025em] text-foreground mb-3">
          The visual language of FLEXBLOK.
        </h1>
        <p className="text-[1.05rem] text-muted-foreground leading-[1.75] max-w-xl">
          Every color, spacing unit, radius, and motion value that constitutes the system.
        </p>
      </div>

      <Tabs defaultValue="color">
        <TabsList className="mb-10 flex gap-1 bg-transparent p-0 overflow-x-auto flex-wrap">
          {["color", "typography", "spacing", "elevation", "motion", "blur", "grid"].map((tab) => (
            <TabsTrigger
              key={tab}
              value={tab}
              className="px-4 py-2 text-[12px] font-medium rounded-lg capitalize data-[state=active]:bg-foreground data-[state=active]:text-background data-[state=inactive]:text-muted-foreground data-[state=inactive]:hover:text-foreground transition-all duration-150"
            >
              {tab === "blur" ? "Blur & Glass" : tab}
            </TabsTrigger>
          ))}
        </TabsList>

        {/* ── COLOR ── */}
        <TabsContent value="color" className="space-y-14">
          <motion.section variants={fadeUp} initial="hidden" animate="show">
            <div className="mb-8">
              <p className="text-[11px] tracking-widest uppercase font-semibold text-muted-foreground/50 mb-2">Base Palette</p>
              <p className="text-[13px] text-muted-foreground max-w-lg leading-relaxed">
                Semantic color tokens built on warm off-white foundations. Every value has meaning — nothing is arbitrary.
              </p>
            </div>
            <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
              {[
                { name: "Background", hsl: "36 25% 98%", usage: "App canvas" },
                { name: "Foreground", hsl: "220 15% 12%", usage: "Primary text" },
                { name: "Card", hsl: "0 0% 100%", usage: "Elevated surfaces" },
                { name: "Sidebar", hsl: "220 12% 96.5%", usage: "Navigation bg" },
                { name: "Primary", hsl: "220 20% 25%", usage: "Actions & links" },
                { name: "Muted", hsl: "36 12% 95%", usage: "Subtle fills" },
                { name: "Destructive", hsl: "0 84% 60%", usage: "Errors & danger" },
                { name: "Border", hsl: "30 12% 88%", usage: "Dividers" },
              ].map((c) => (
                <div key={c.name} className="group">
                  <div
                    className="h-20 w-full rounded-[10px] border border-border/60 mb-3 shadow-card"
                    style={{ backgroundColor: `hsl(${c.hsl})` }}
                  />
                  <p className="text-[13px] font-semibold text-foreground">{c.name}</p>
                  <p className="text-[11px] font-mono text-muted-foreground mt-0.5">{c.hsl}</p>
                  <p className="text-[11px] text-muted-foreground/60 mt-0.5">{c.usage}</p>
                </div>
              ))}
            </div>
          </motion.section>

          <motion.section variants={fadeUp} initial="hidden" animate="show">
            <div className="mb-8">
              <p className="text-[11px] tracking-widest uppercase font-semibold text-muted-foreground/50 mb-2">Dark Mode Variants</p>
            </div>
            <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
              {[
                { name: "Background", hsl: "228 10% 6%", usage: "Dark canvas" },
                { name: "Card", hsl: "228 10% 8.5%", usage: "Elevated surfaces" },
                { name: "Primary", hsl: "220 25% 72%", usage: "Actions & links" },
                { name: "Sidebar", hsl: "228 10% 7%", usage: "Navigation bg" },
              ].map((c) => (
                <div key={c.name} className="group">
                  <div
                    className="h-16 w-full rounded-[10px] border border-border/40 mb-3"
                    style={{ backgroundColor: `hsl(${c.hsl})` }}
                  />
                  <p className="text-[12px] font-semibold text-foreground">{c.name}</p>
                  <p className="text-[10px] font-mono text-muted-foreground mt-0.5">{c.hsl}</p>
                </div>
              ))}
            </div>
          </motion.section>
        </TabsContent>

        {/* ── TYPOGRAPHY ── */}
        <TabsContent value="typography">
          <motion.section initial="hidden" animate="show" variants={fadeUp}>
            <div className="mb-10">
              <p className="text-[11px] tracking-widest uppercase font-semibold text-muted-foreground/50 mb-2">Type Scale</p>
              <p className="text-[13px] text-muted-foreground leading-relaxed max-w-lg">
                Inter — set in light, regular, medium, semibold, and bold. All sizes maintain a minimum contrast ratio of 4.5:1.
              </p>
            </div>
            <div className="space-y-0 border border-border/60 rounded-2xl overflow-hidden shadow-card">
              {[
                { role: "Display", size: "60px", weight: "Semibold", tracking: "-0.03em", cls: "text-[60px] font-semibold tracking-[-0.03em]", sample: "Decentralized." },
                { role: "H1", size: "48px", weight: "Semibold", tracking: "-0.025em", cls: "text-5xl font-semibold tracking-tight", sample: "Enterprise trust layer." },
                { role: "H2", size: "36px", weight: "Semibold", tracking: "-0.02em", cls: "text-4xl font-semibold", sample: "Network participants." },
                { role: "H3", size: "24px", weight: "Medium", tracking: "-0.01em", cls: "text-2xl font-medium", sample: "Transaction overview." },
                { role: "Body", size: "16px", weight: "Regular", tracking: "0", cls: "text-base font-normal", sample: "Every identity, document, and asset anchored with cryptographic certainty." },
                { role: "Small", size: "14px", weight: "Medium", tracking: "0", cls: "text-sm font-medium", sample: "Verification status · Last updated 2 hours ago." },
                { role: "Caption", size: "12px", weight: "Regular", tracking: "0", cls: "text-xs font-normal", sample: "SHA-256: 3a7f2b1c4d9e0f..." },
                { role: "Mono", size: "13px", weight: "Regular", tracking: "0", cls: "text-[13px] font-mono", sample: "0x1a2b3c4d5e6f7890abcd" },
              ].map((t, i) => (
                <div key={t.role} className={`grid grid-cols-[140px_1fr] gap-6 px-6 py-5 ${i < 7 ? "border-b border-border/40" : ""} bg-card`}>
                  <div className="pt-0.5">
                    <p className="text-[12px] font-semibold text-foreground">{t.role}</p>
                    <p className="text-[11px] text-muted-foreground/60 font-mono mt-0.5">{t.size} / {t.weight}</p>
                  </div>
                  <div className={`${t.cls} text-foreground leading-tight overflow-hidden`}>
                    {t.sample}
                  </div>
                </div>
              ))}
            </div>
          </motion.section>
        </TabsContent>

        {/* ── SPACING ── */}
        <TabsContent value="spacing">
          <motion.section initial="hidden" animate="show" variants={fadeUp}>
            <div className="mb-10">
              <p className="text-[11px] tracking-widest uppercase font-semibold text-muted-foreground/50 mb-2">Spacing Scale</p>
              <p className="text-[13px] text-muted-foreground leading-relaxed max-w-lg">
                A 4px base grid. Rhythm creates visual order. Every gap, padding, and margin traces back to this unit.
              </p>
            </div>
            <div className="space-y-0 border border-border/60 rounded-2xl overflow-hidden shadow-card bg-card">
              {[
                { name: "1", px: 4, rem: "0.25" },
                { name: "2", px: 8, rem: "0.5" },
                { name: "3", px: 12, rem: "0.75" },
                { name: "4", px: 16, rem: "1.0" },
                { name: "5", px: 20, rem: "1.25" },
                { name: "6", px: 24, rem: "1.5" },
                { name: "8", px: 32, rem: "2.0" },
                { name: "10", px: 40, rem: "2.5" },
                { name: "12", px: 48, rem: "3.0" },
                { name: "16", px: 64, rem: "4.0" },
                { name: "20", px: 80, rem: "5.0" },
                { name: "24", px: 96, rem: "6.0" },
              ].map((s, i, arr) => (
                <div key={s.name} className={`flex items-center gap-6 px-6 py-3.5 ${i < arr.length - 1 ? "border-b border-border/40" : ""}`}>
                  <div className="w-20 font-mono text-[12px] text-muted-foreground">space-{s.name}</div>
                  <div className="w-14 text-[12px] text-muted-foreground">{s.px}px</div>
                  <div className="w-14 text-[12px] text-muted-foreground">{s.rem}rem</div>
                  <div className="flex-1 flex items-center">
                    <div
                      className="h-[10px] rounded-full bg-primary/15 border border-primary/20"
                      style={{ width: Math.min(s.px * 3, 360) }}
                    />
                  </div>
                </div>
              ))}
            </div>
          </motion.section>
        </TabsContent>

        {/* ── ELEVATION ── */}
        <TabsContent value="elevation">
          <motion.section initial="hidden" animate="show" variants={fadeUp}>
            <div className="mb-10">
              <p className="text-[11px] tracking-widest uppercase font-semibold text-muted-foreground/50 mb-2">Elevation</p>
              <p className="text-[13px] text-muted-foreground leading-relaxed max-w-lg">
                Five layered shadow tokens that create natural depth. Multi-stop shadows read as organic rather than generated.
              </p>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-5 gap-5">
              {[
                { name: "Flat", token: "none", shadow: "none" },
                { name: "Card", token: "--shadow-card", shadow: "var(--shadow-card)" },
                { name: "Hover", token: "--shadow-card-hover", shadow: "var(--shadow-card-hover)" },
                { name: "Float", token: "--shadow-float", shadow: "var(--shadow-float)" },
                { name: "Command", token: "--shadow-command", shadow: "var(--shadow-command)" },
              ].map((s) => (
                <div key={s.name} className="flex flex-col items-center gap-5">
                  <div
                    className="w-full h-28 rounded-[14px] bg-card border border-border/50 flex items-center justify-center"
                    style={{ boxShadow: s.shadow }}
                  />
                  <div className="text-center">
                    <p className="text-[13px] font-semibold text-foreground">{s.name}</p>
                    <p className="text-[10px] font-mono text-muted-foreground/60 mt-0.5">{s.token}</p>
                  </div>
                </div>
              ))}
            </div>
          </motion.section>
        </TabsContent>

        {/* ── MOTION ── */}
        <TabsContent value="motion">
          <motion.section initial="hidden" animate="show" variants={fadeUp}>
            <div className="mb-10">
              <p className="text-[11px] tracking-widest uppercase font-semibold text-muted-foreground/50 mb-2">Motion</p>
              <p className="text-[13px] text-muted-foreground leading-relaxed max-w-lg">
                Motion signals causality and status. Every animation is purposeful — never decorative in isolation.
              </p>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-5 mb-10">
              {[
                { name: "Fade Up", desc: "Page entries, content reveals", duration: "350ms", ease: "easeOut", anim: { initial: { opacity: 0, y: 16 }, whileInView: { opacity: 1, y: 0 } } },
                { name: "Scale In", desc: "Tooltips, popovers, dropdowns", duration: "150ms", ease: "easeOut", anim: { initial: { opacity: 0, scale: 0.92 }, whileInView: { opacity: 1, scale: 1 } } },
                { name: "Slide Right", desc: "Drawers, detail panels", duration: "250ms", ease: "easeOut", anim: { initial: { opacity: 0, x: -12 }, whileInView: { opacity: 1, x: 0 } } },
              ].map((m) => (
                <div key={m.name} className="p-6 rounded-[14px] border border-border/60 bg-card shadow-card flex flex-col items-center gap-5">
                  <div className="w-full h-28 flex items-center justify-center bg-muted/40 rounded-[10px]">
                    <motion.div
                      {...m.anim}
                      transition={{ duration: 0.35, repeat: Infinity, repeatDelay: 1.5, ease: "easeOut" }}
                      className="w-12 h-12 rounded-[10px] bg-primary"
                    />
                  </div>
                  <div className="text-center space-y-1">
                    <p className="text-[13px] font-semibold text-foreground">{m.name}</p>
                    <p className="text-[11px] text-muted-foreground">{m.desc}</p>
                    <p className="text-[10px] font-mono text-muted-foreground/50">{m.duration} · {m.ease}</p>
                  </div>
                </div>
              ))}
            </div>
            <div className="border border-border/60 rounded-2xl overflow-hidden shadow-card bg-card">
              {[
                { token: "Instant", ms: "0ms", use: "Focus rings, border color" },
                { token: "Fast", ms: "150ms", use: "Hover states, button press" },
                { token: "Standard", ms: "200ms", use: "Most UI transitions" },
                { token: "Deliberate", ms: "350ms", use: "Page transitions, reveals" },
                { token: "Slow", ms: "500ms", use: "Complex layout shifts" },
              ].map((t, i, arr) => (
                <div key={t.token} className={`grid grid-cols-[120px_80px_1fr] gap-6 px-6 py-3.5 ${i < arr.length - 1 ? "border-b border-border/40" : ""}`}>
                  <p className="text-[12px] font-semibold text-foreground">{t.token}</p>
                  <p className="text-[12px] font-mono text-muted-foreground">{t.ms}</p>
                  <p className="text-[12px] text-muted-foreground">{t.use}</p>
                </div>
              ))}
            </div>
          </motion.section>
        </TabsContent>

        {/* ── BLUR ── */}
        <TabsContent value="blur">
          <motion.section initial="hidden" animate="show" variants={fadeUp}>
            <div className="mb-10">
              <p className="text-[11px] tracking-widest uppercase font-semibold text-muted-foreground/50 mb-2">Blur & Glass</p>
              <p className="text-[13px] text-muted-foreground leading-relaxed max-w-lg">
                Glass morphism is used sparingly — topbars, modals, and floating panels. Never decoratively.
              </p>
            </div>
            <div className="relative h-56 rounded-2xl overflow-hidden mb-8" style={{ background: "linear-gradient(135deg, hsl(220 40% 30%) 0%, hsl(260 40% 40%) 50%, hsl(320 40% 40%) 100%)" }}>
              <div className="absolute inset-0 flex items-center justify-center gap-5">
                {[
                  { label: "blur-sm", cls: "backdrop-blur-sm" },
                  { label: "blur-md", cls: "backdrop-blur-md" },
                  { label: "blur-lg", cls: "backdrop-blur-lg" },
                  { label: "blur-xl", cls: "backdrop-blur-xl" },
                ].map((b) => (
                  <div key={b.label} className={`w-28 h-36 rounded-[14px] border border-white/20 bg-white/10 flex items-end justify-center pb-4 ${b.cls}`}>
                    <span className="text-white/90 text-[11px] font-mono font-medium">{b.label}</span>
                  </div>
                ))}
              </div>
            </div>
            <div className="border border-border/60 rounded-2xl overflow-hidden shadow-card bg-card">
              {[
                { use: "Topbar", blur: "backdrop-blur-md", opacity: "bg-background/90" },
                { use: "Command palette", blur: "backdrop-blur-xl", opacity: "bg-popover/95" },
                { use: "Floating panels", blur: "backdrop-blur-lg", opacity: "bg-card/80" },
                { use: "Overlays", blur: "backdrop-blur-sm", opacity: "bg-background/60" },
              ].map((r, i, arr) => (
                <div key={r.use} className={`grid grid-cols-[160px_1fr_1fr] gap-6 px-6 py-3.5 ${i < arr.length - 1 ? "border-b border-border/40" : ""}`}>
                  <p className="text-[12px] font-medium text-foreground">{r.use}</p>
                  <p className="text-[11px] font-mono text-muted-foreground">{r.blur}</p>
                  <p className="text-[11px] font-mono text-muted-foreground">{r.opacity}</p>
                </div>
              ))}
            </div>
          </motion.section>
        </TabsContent>

        {/* ── GRID ── */}
        <TabsContent value="grid">
          <motion.section initial="hidden" animate="show" variants={fadeUp}>
            <div className="mb-10">
              <p className="text-[11px] tracking-widest uppercase font-semibold text-muted-foreground/50 mb-2">Grid System</p>
              <p className="text-[13px] text-muted-foreground leading-relaxed max-w-lg">
                A 12-column fluid grid with 16px gutters. All layouts collapse gracefully through defined breakpoints.
              </p>
            </div>
            <div className="space-y-6">
              <div>
                <p className="text-[11px] font-mono text-muted-foreground/50 mb-3">12 columns / 16px gap</p>
                <div className="grid grid-cols-12 gap-2">
                  {Array.from({ length: 12 }).map((_, i) => (
                    <div key={i} className="flex flex-col items-center gap-2">
                      <div className="w-full h-14 rounded-md bg-primary/8 border border-primary/15 flex items-center justify-center">
                        <span className="text-[10px] font-mono text-primary/50">{i + 1}</span>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
              <div className="space-y-3 pt-6">
                <p className="text-[11px] font-mono text-muted-foreground/50">Common layouts</p>
                {[
                  { label: "Full width", cols: [12] },
                  { label: "Half / Half", cols: [6, 6] },
                  { label: "Two-thirds / One-third", cols: [8, 4] },
                  { label: "Sidebar + Content", cols: [3, 9] },
                  { label: "Card grid (3 col)", cols: [4, 4, 4] },
                  { label: "Card grid (4 col)", cols: [3, 3, 3, 3] },
                ].map((layout) => (
                  <div key={layout.label} className="flex items-center gap-4">
                    <span className="text-[11px] text-muted-foreground/60 w-44 shrink-0">{layout.label}</span>
                    <div className="flex-1 grid grid-cols-12 gap-1.5">
                      {layout.cols.map((span, i) => (
                        <div key={i} className="h-8 rounded bg-primary/10 border border-primary/15 flex items-center justify-center" style={{ gridColumn: `span ${span}` }}>
                          <span className="text-[10px] font-mono text-primary/50">{span}</span>
                        </div>
                      ))}
                    </div>
                  </div>
                ))}
              </div>
              <div className="pt-6">
                <p className="text-[11px] font-mono text-muted-foreground/50 mb-3">Breakpoints</p>
                <div className="border border-border/60 rounded-2xl overflow-hidden shadow-card bg-card">
                  {[
                    { bp: "sm", px: "640px", cols: "4 col" },
                    { bp: "md", px: "768px", cols: "8 col" },
                    { bp: "lg", px: "1024px", cols: "12 col" },
                    { bp: "xl", px: "1280px", cols: "12 col + wider gutters" },
                    { bp: "2xl", px: "1536px", cols: "12 col + max-width container" },
                  ].map((r, i, arr) => (
                    <div key={r.bp} className={`grid grid-cols-[80px_100px_1fr] gap-6 px-6 py-3.5 ${i < arr.length - 1 ? "border-b border-border/40" : ""}`}>
                      <p className="text-[12px] font-mono font-semibold text-foreground">{r.bp}</p>
                      <p className="text-[12px] font-mono text-muted-foreground">{r.px}</p>
                      <p className="text-[12px] text-muted-foreground">{r.cols}</p>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </motion.section>
        </TabsContent>
      </Tabs>
    </motion.div>
  );
}
