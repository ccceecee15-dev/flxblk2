import React from "react";
import { motion } from "framer-motion";

const SectionLabel = ({ children }: { children: React.ReactNode }) => (
  <p className="text-[11px] font-semibold tracking-widest uppercase text-muted-foreground/50 mb-6">{children}</p>
);

export function Tokens() {
  return (
    <motion.div
      initial={{ opacity: 0, y: 10 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.35, ease: "easeOut" }}
      className="px-10 py-14 md:px-16 md:py-20 max-w-5xl mx-auto"
    >
      <div className="mb-14">
        <p className="text-[11px] font-semibold tracking-widest uppercase text-muted-foreground/50 mb-4">Design Tokens</p>
        <h1 className="text-[2rem] font-semibold tracking-[-0.025em] text-foreground mb-3">
          Atomic variables of the FLEXBLOK system.
        </h1>
        <p className="text-[1.05rem] text-muted-foreground leading-[1.75] max-w-xl">
          Every value exists to create consistency at scale. Tokens are the single source of truth for color, spacing, radius, shadow, and motion.
        </p>
      </div>

      <div className="space-y-20">

        {/* Color Tokens */}
        <section>
          <SectionLabel>Color Tokens</SectionLabel>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
            {[
              { token: "--background", hsl: "36 25% 98%", usage: "App canvas background" },
              { token: "--foreground", hsl: "220 15% 12%", usage: "Primary text" },
              { token: "--primary", hsl: "220 20% 25%", usage: "Primary actions, highlights" },
              { token: "--card", hsl: "0 0% 100%", usage: "Elevated card surfaces" },
              { token: "--sidebar", hsl: "220 12% 96.5%", usage: "Sidebar background" },
              { token: "--muted", hsl: "36 12% 95%", usage: "Muted fills" },
              { token: "--muted-foreground", hsl: "220 8% 48%", usage: "Secondary text" },
              { token: "--border", hsl: "30 12% 88%", usage: "Default borders" },
              { token: "--destructive", hsl: "0 84% 60%", usage: "Destructive actions" },
              { token: "--accent", hsl: "36 10% 93%", usage: "Hover backgrounds" },
              { token: "--input", hsl: "30 10% 86%", usage: "Input borders" },
              { token: "--ring", hsl: "220 20% 25%", usage: "Focus rings" },
            ].map((t) => (
              <div key={t.token} className="p-4 rounded-[12px] border border-border/60 bg-card shadow-card flex gap-4 items-start">
                <div
                  className="w-12 h-12 rounded-[8px] border border-border/40 flex-shrink-0 mt-0.5"
                  style={{ backgroundColor: `hsl(${t.hsl})` }}
                />
                <div className="min-w-0">
                  <p className="text-[12px] font-mono font-semibold text-foreground truncate">{t.token}</p>
                  <p className="text-[11px] font-mono text-muted-foreground mt-0.5">{t.hsl}</p>
                  <p className="text-[11px] text-muted-foreground/60 mt-1 leading-tight">{t.usage}</p>
                </div>
              </div>
            ))}
          </div>
        </section>

        {/* Shadow Tokens */}
        <section>
          <SectionLabel>Shadow Tokens</SectionLabel>
          <div className="grid grid-cols-2 md:grid-cols-5 gap-5 mb-6">
            {[
              { name: "Card", token: "--shadow-card", shadow: "var(--shadow-card)" },
              { name: "Card Hover", token: "--shadow-card-hover", shadow: "var(--shadow-card-hover)" },
              { name: "Float", token: "--shadow-float", shadow: "var(--shadow-float)" },
              { name: "Command", token: "--shadow-command", shadow: "var(--shadow-command)" },
              { name: "Topbar", token: "--shadow-topbar", shadow: "var(--shadow-topbar)" },
            ].map((s) => (
              <div key={s.name} className="flex flex-col items-center gap-4">
                <div
                  className="w-full h-20 rounded-[12px] bg-card border border-border/40"
                  style={{ boxShadow: s.shadow }}
                />
                <div className="text-center">
                  <p className="text-[12px] font-semibold text-foreground">{s.name}</p>
                  <p className="text-[10px] font-mono text-muted-foreground/60 mt-0.5 truncate max-w-[100px] mx-auto">{s.token}</p>
                </div>
              </div>
            ))}
          </div>
        </section>

        {/* Spacing Tokens */}
        <section>
          <SectionLabel>Spacing Tokens</SectionLabel>
          <div className="border border-border/60 rounded-2xl overflow-hidden shadow-card bg-card">
            <div className="grid grid-cols-[100px_80px_80px_1fr] gap-4 px-6 py-3 border-b border-border/40 bg-muted/30">
              {["Token", "px", "rem", "Visual"].map((h) => (
                <p key={h} className="text-[11px] font-semibold text-muted-foreground">{h}</p>
              ))}
            </div>
            {[
              { t: "space-1", px: 4, rem: "0.25" },
              { t: "space-2", px: 8, rem: "0.5" },
              { t: "space-3", px: 12, rem: "0.75" },
              { t: "space-4", px: 16, rem: "1.0" },
              { t: "space-6", px: 24, rem: "1.5" },
              { t: "space-8", px: 32, rem: "2.0" },
              { t: "space-12", px: 48, rem: "3.0" },
              { t: "space-16", px: 64, rem: "4.0" },
              { t: "space-20", px: 80, rem: "5.0" },
              { t: "space-24", px: 96, rem: "6.0" },
            ].map((row, i, arr) => (
              <div key={row.t} className={`grid grid-cols-[100px_80px_80px_1fr] gap-4 px-6 py-3 ${i < arr.length - 1 ? "border-b border-border/30" : ""}`}>
                <p className="text-[12px] font-mono text-muted-foreground">{row.t}</p>
                <p className="text-[12px] text-foreground">{row.px}px</p>
                <p className="text-[12px] text-foreground">{row.rem}rem</p>
                <div className="flex items-center">
                  <div className="h-2.5 rounded-full bg-primary/12 border border-primary/15" style={{ width: Math.min(row.px * 2.5, 260) }} />
                </div>
              </div>
            ))}
          </div>
        </section>

        {/* Radius Tokens */}
        <section>
          <SectionLabel>Radius Tokens</SectionLabel>
          <div className="grid grid-cols-3 md:grid-cols-6 gap-5">
            {[
              { token: "--radius-sm", val: "8px", cls: "rounded-sm" },
              { token: "--radius-md", val: "10px", cls: "rounded-md" },
              { token: "--radius", val: "12px", cls: "rounded-lg" },
              { token: "--radius-xl", val: "16px", cls: "rounded-xl" },
              { token: "--radius-2xl", val: "20px", cls: "rounded-2xl" },
              { token: "full", val: "9999px", cls: "rounded-full" },
            ].map((r) => (
              <div key={r.token} className="flex flex-col items-center gap-3">
                <div className={`w-16 h-16 bg-primary/8 border border-primary/20 ${r.cls}`} />
                <div className="text-center">
                  <p className="text-[10px] font-mono font-semibold text-foreground">{r.val}</p>
                  <p className="text-[10px] font-mono text-muted-foreground/60 mt-0.5">{r.token}</p>
                </div>
              </div>
            ))}
          </div>
        </section>

        {/* Animation Tokens */}
        <section>
          <SectionLabel>Animation Tokens</SectionLabel>
          <div className="border border-border/60 rounded-2xl overflow-hidden shadow-card bg-card">
            <div className="grid grid-cols-[120px_200px_1fr] gap-4 px-6 py-3 border-b border-border/40 bg-muted/30">
              {["Token", "Value", "Usage"].map((h) => (
                <p key={h} className="text-[11px] font-semibold text-muted-foreground">{h}</p>
              ))}
            </div>
            {[
              { token: "duration-100", val: "100ms", use: "Micro interactions" },
              { token: "duration-150", val: "150ms", use: "Hover, focus states" },
              { token: "duration-200", val: "200ms", use: "Standard transitions" },
              { token: "duration-300", val: "300ms", use: "Page elements" },
              { token: "duration-500", val: "500ms", use: "Full page transitions" },
              { token: "ease-out", val: "cubic-bezier(0, 0, 0.2, 1)", use: "Entrances, appearing elements" },
              { token: "ease-in-out", val: "cubic-bezier(0.4, 0, 0.2, 1)", use: "State changes, transforms" },
            ].map((row, i, arr) => (
              <div key={row.token} className={`grid grid-cols-[120px_200px_1fr] gap-4 px-6 py-3.5 ${i < arr.length - 1 ? "border-b border-border/30" : ""}`}>
                <p className="text-[12px] font-mono text-muted-foreground">{row.token}</p>
                <p className="text-[11px] font-mono text-foreground">{row.val}</p>
                <p className="text-[12px] text-muted-foreground">{row.use}</p>
              </div>
            ))}
          </div>
        </section>

        {/* Z-Index */}
        <section>
          <SectionLabel>Z-Index Scale</SectionLabel>
          <div className="border border-border/60 rounded-2xl overflow-hidden shadow-card bg-card">
            <div className="grid grid-cols-[80px_80px_1fr] gap-4 px-6 py-3 border-b border-border/40 bg-muted/30">
              {["Token", "Value", "Context"].map((h) => (
                <p key={h} className="text-[11px] font-semibold text-muted-foreground">{h}</p>
              ))}
            </div>
            {[
              { token: "z-0", value: "0", ctx: "Base layer, static content" },
              { token: "z-10", value: "10", ctx: "Sticky elements, local toolbars" },
              { token: "z-20", value: "20", ctx: "Navbars, sidebars" },
              { token: "z-30", value: "30", ctx: "Dropdowns, popovers" },
              { token: "z-40", value: "40", ctx: "Modals, drawers, dialogs" },
              { token: "z-50", value: "50", ctx: "Toasts, critical alerts" },
            ].map((row, i, arr) => (
              <div key={row.token} className={`grid grid-cols-[80px_80px_1fr] gap-4 px-6 py-3.5 ${i < arr.length - 1 ? "border-b border-border/30" : ""}`}>
                <p className="text-[12px] font-mono font-semibold text-foreground">{row.token}</p>
                <p className="text-[12px] text-muted-foreground">{row.value}</p>
                <p className="text-[12px] text-muted-foreground">{row.ctx}</p>
              </div>
            ))}
          </div>
        </section>

      </div>
    </motion.div>
  );
}
