import React from "react";
import { motion } from "framer-motion";
import { Link } from "wouter";
import { ArrowRight, Palette, Component, Link as LinkIcon, Blocks, TerminalSquare } from "lucide-react";

const fadeUp = {
  hidden: { opacity: 0, y: 12 },
  show: { opacity: 1, y: 0 },
};

const stagger = {
  hidden: {},
  show: { transition: { staggerChildren: 0.07, delayChildren: 0.05 } },
};

export function Home() {
  return (
    <motion.div
      variants={stagger}
      initial="hidden"
      animate="show"
      className="px-10 py-14 md:px-16 md:py-20 max-w-5xl mx-auto space-y-20"
    >
      {/* Hero */}
      <motion.section variants={fadeUp} className="space-y-7 relative">
        {/* Soft radial halo behind the heading */}
        <div
          className="pointer-events-none absolute -top-10 -left-8 w-[480px] h-[320px] opacity-[0.07] dark:opacity-[0.05] blur-3xl rounded-full"
          style={{ background: "radial-gradient(ellipse, hsl(220 40% 60%) 0%, transparent 70%)" }}
          aria-hidden
        />

        <motion.div
          variants={fadeUp}
          className="inline-flex items-center gap-2 px-3 py-1 rounded-full border border-primary/20 bg-primary/6 text-primary text-[11px] font-semibold tracking-widest uppercase"
        >
          <span className="w-1.5 h-1.5 rounded-full bg-primary opacity-70 animate-pulse" />
          FLEXBLOK Design System — v0.1.0
        </motion.div>

        <motion.h1
          variants={fadeUp}
          className="text-[2.75rem] md:text-[3.5rem] font-semibold tracking-[-0.03em] text-foreground leading-[1.08] max-w-3xl"
        >
          The structural language of <br className="hidden md:block" />
          <span className="text-foreground/60">decentralized trust.</span>
        </motion.h1>

        <motion.p
          variants={fadeUp}
          className="text-[1.05rem] text-muted-foreground max-w-2xl leading-[1.75]"
        >
          An authoritative, enterprise-grade design system built for precision, scale, and clarity.
          The command center for every FLEXBLOK interface.
        </motion.p>
      </motion.section>

      {/* Core Modules Grid */}
      <motion.section variants={fadeUp}>
        <p className="text-[11px] font-semibold tracking-widest uppercase text-muted-foreground/60 mb-5">
          Core Modules
        </p>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-3">
          {[
            {
              href: "/foundations",
              icon: Palette,
              title: "Foundations",
              desc: "Color, typography, and core spacing principles.",
            },
            {
              href: "/components",
              icon: Component,
              title: "Components",
              desc: "Accessible, scalable UI building blocks.",
            },
            {
              href: "/blockchain-components",
              icon: LinkIcon,
              title: "Blockchain",
              desc: "Primitives specific to web3 and decentralized apps.",
            },
            {
              href: "/patterns",
              icon: Blocks,
              title: "Patterns",
              desc: "Proven UX workflows for complex scenarios.",
            },
          ].map((card) => (
            <Link
              key={card.href}
              href={card.href}
              className="group relative p-6 rounded-[14px] border border-card-border bg-card overflow-hidden cursor-pointer"
              style={{ boxShadow: "var(--shadow-card)", transition: "box-shadow 200ms ease, transform 200ms ease, border-color 200ms ease" }}
              onMouseEnter={(e) => {
                const el = e.currentTarget as HTMLElement;
                el.style.boxShadow = "var(--shadow-card-hover)";
                el.style.transform = "translateY(-1px)";
                el.style.borderColor = "hsl(var(--primary) / 0.25)";
              }}
              onMouseLeave={(e) => {
                const el = e.currentTarget as HTMLElement;
                el.style.boxShadow = "var(--shadow-card)";
                el.style.transform = "translateY(0)";
                el.style.borderColor = "";
              }}
            >
              {/* Subtle inner glow on hover */}
              <div className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-300 pointer-events-none rounded-[14px]"
                style={{ background: "radial-gradient(ellipse 60% 40% at 30% 20%, hsl(220 40% 70% / 0.05) 0%, transparent 80%)" }}
              />
              <div className="relative">
                <div className="w-9 h-9 rounded-[8px] bg-primary/6 border border-primary/10 text-primary flex items-center justify-center mb-5 group-hover:bg-primary/10 transition-colors duration-200">
                  <card.icon className="w-4 h-4" />
                </div>
                <h3 className="font-semibold text-[14px] text-foreground mb-1.5 group-hover:text-primary transition-colors duration-200">
                  {card.title}
                </h3>
                <p className="text-[13px] text-muted-foreground leading-relaxed">{card.desc}</p>
              </div>
            </Link>
          ))}

          {/* Playground — wide card */}
          <Link
            href="/playground"
            className="group relative p-6 rounded-[14px] border border-card-border bg-card lg:col-span-2 overflow-hidden cursor-pointer"
            style={{ boxShadow: "var(--shadow-card)", transition: "box-shadow 200ms ease, transform 200ms ease, border-color 200ms ease" }}
            onMouseEnter={(e) => {
              const el = e.currentTarget as HTMLElement;
              el.style.boxShadow = "var(--shadow-card-hover)";
              el.style.transform = "translateY(-1px)";
              el.style.borderColor = "hsl(var(--primary) / 0.25)";
            }}
            onMouseLeave={(e) => {
              const el = e.currentTarget as HTMLElement;
              el.style.boxShadow = "var(--shadow-card)";
              el.style.transform = "translateY(0)";
              el.style.borderColor = "";
            }}
          >
            <div className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-300 pointer-events-none rounded-[14px]"
              style={{ background: "radial-gradient(ellipse 50% 60% at 90% 80%, hsl(220 40% 70% / 0.05) 0%, transparent 80%)" }}
            />
            <div className="relative flex items-start justify-between gap-8">
              <div>
                <div className="w-9 h-9 rounded-[8px] bg-primary/6 border border-primary/10 text-primary flex items-center justify-center mb-5 group-hover:bg-primary/10 transition-colors duration-200">
                  <TerminalSquare className="w-4 h-4" />
                </div>
                <h3 className="font-semibold text-[14px] text-foreground mb-1.5 group-hover:text-primary transition-colors duration-200">
                  Interactive Playground
                </h3>
                <p className="text-[13px] text-muted-foreground leading-relaxed max-w-sm">
                  Test components in isolation. Adjust props, see responsive behavior, and copy implementation code.
                </p>
              </div>
              <div className="hidden sm:flex w-9 h-9 rounded-full border border-border/60 items-center justify-center text-muted-foreground/50 flex-shrink-0 mt-1 group-hover:bg-primary group-hover:text-primary-foreground group-hover:border-primary transition-all duration-200">
                <ArrowRight className="w-3.5 h-3.5" />
              </div>
            </div>
          </Link>
        </div>
      </motion.section>

      {/* Recently Updated */}
      <motion.section variants={fadeUp} className="border-t border-border/60 pt-10">
        <div className="flex items-center justify-between mb-7">
          <p className="text-[11px] font-semibold tracking-widest uppercase text-muted-foreground/60">
            Recently Updated
          </p>
          <Link
            href="/about"
            className="text-[12px] font-medium text-muted-foreground hover:text-primary flex items-center gap-1 transition-colors duration-150"
          >
            View changelog
            <ArrowRight className="w-3 h-3" />
          </Link>
        </div>

        <div className="space-y-0">
          {[
            {
              tag: "Component",
              title: "Data Table v2.0",
              date: "Today",
              desc: "Added virtualized scrolling and advanced column filtering.",
            },
            {
              tag: "Blockchain",
              title: "Wallet Connection Flow",
              date: "Last week",
              desc: "Standardized error states for failed network handshakes.",
            },
            {
              tag: "Foundation",
              title: "Color System Refactor",
              date: "2 weeks ago",
              desc: "Improved contrast ratios across dark mode surfaces.",
            },
          ].map((item, i) => (
            <div
              key={i}
              className="flex flex-col sm:flex-row sm:items-center gap-3 sm:gap-6 px-4 py-3.5 rounded-[10px] hover:bg-muted/40 transition-colors duration-150 cursor-default group -mx-4"
            >
              <div className="w-[88px] text-[11px] font-mono text-muted-foreground/50 flex-shrink-0">
                {item.date}
              </div>
              <div className="flex-1 flex items-center gap-3 min-w-0">
                <span className="px-2 py-[3px] rounded-[5px] text-[9px] font-bold bg-muted border border-border/50 text-muted-foreground uppercase tracking-widest flex-shrink-0">
                  {item.tag}
                </span>
                <span className="text-[13px] font-medium text-foreground truncate">{item.title}</span>
              </div>
              <div className="text-[12px] text-muted-foreground/60 sm:w-[36%] truncate hidden sm:block">
                {item.desc}
              </div>
            </div>
          ))}
        </div>
      </motion.section>
    </motion.div>
  );
}
