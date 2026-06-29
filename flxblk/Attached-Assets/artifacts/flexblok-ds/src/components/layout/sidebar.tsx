import React from "react";
import { useLocation } from "wouter";
import {
  LayoutDashboard,
  Palette,
  Component,
  Link as LinkIcon,
  Blocks,
  LayoutTemplate,
  Layers,
  Smile,
  TerminalSquare,
  Info,
  Command,
} from "lucide-react";
import { cn } from "@/lib/utils";
import { Link } from "wouter";

const navigation = [
  {
    group: "Overview",
    items: [
      { name: "Home", href: "/", icon: LayoutDashboard },
    ],
  },
  {
    group: "Core",
    items: [
      { name: "Foundations", href: "/foundations", icon: Palette },
      { name: "Components", href: "/components", icon: Component },
      { name: "Blockchain Components", href: "/blockchain-components", icon: LinkIcon },
      { name: "Patterns", href: "/patterns", icon: Blocks },
      { name: "Templates", href: "/templates", icon: LayoutTemplate },
    ],
  },
  {
    group: "Resources",
    items: [
      { name: "Design Tokens", href: "/tokens", icon: Layers },
      { name: "Icons", href: "/icons", icon: Smile },
      { name: "Playground", href: "/playground", icon: TerminalSquare },
    ],
  },
  {
    group: "System",
    items: [
      { name: "About", href: "/about", icon: Info },
    ],
  },
];

export function Sidebar() {
  const [location] = useLocation();

  return (
    <div
      className="w-60 border-r border-sidebar-border bg-sidebar flex-shrink-0 flex flex-col h-full hidden md:flex"
      style={{ boxShadow: "inset -1px 0 0 hsl(var(--sidebar-border) / 0.6)" }}
    >
      {/* Logo */}
      <div className="h-[3.25rem] flex items-center px-5 border-b border-sidebar-border/60">
        <Link
          href="/"
          className="flex items-center gap-2.5 text-sidebar-foreground hover:text-foreground transition-colors duration-150 group"
        >
          {/* Refined logomark */}
          <div className="w-[22px] h-[22px] bg-sidebar-primary rounded-[5px] flex items-center justify-center flex-shrink-0 group-hover:opacity-90 transition-opacity">
            <div className="w-[7px] h-[7px] bg-sidebar-primary-foreground rounded-[2px]" />
          </div>
          <span className="text-sm font-semibold tracking-tight text-sidebar-primary">
            FLEXBLOK
          </span>
        </Link>
      </div>

      {/* Navigation */}
      <div className="flex-1 overflow-y-auto py-5 px-3 space-y-6">
        {navigation.map((group, i) => (
          <div key={i} className="space-y-0.5">
            <h3 className="text-[10px] font-semibold text-sidebar-foreground/40 tracking-widest uppercase px-2 pb-2 pt-1">
              {group.group}
            </h3>
            {group.items.map((item) => {
              const isActive = location === item.href;
              return (
                <Link
                  key={item.href}
                  href={item.href}
                  className={cn(
                    "relative flex items-center gap-2.5 px-2 py-[6px] text-[13px] font-medium rounded-[6px] transition-all duration-150 group cursor-pointer",
                    isActive
                      ? "nav-item-active bg-sidebar-accent text-sidebar-accent-foreground"
                      : "text-sidebar-foreground/70 hover:bg-sidebar-accent/60 hover:text-sidebar-accent-foreground"
                  )}
                >
                  <item.icon
                    className={cn(
                      "w-[15px] h-[15px] flex-shrink-0 transition-colors duration-150",
                      isActive
                        ? "text-sidebar-primary"
                        : "text-sidebar-foreground/40 group-hover:text-sidebar-foreground/70"
                    )}
                  />
                  {item.name}
                </Link>
              );
            })}
          </div>
        ))}
      </div>

      {/* Footer */}
      <div className="px-3 py-3 border-t border-sidebar-border/60">
        <div className="flex items-center justify-between px-2 py-1.5 rounded-[6px] text-[11px] text-sidebar-foreground/40">
          <span className="font-mono tracking-tight">v0.1.0</span>
          <kbd className="flex items-center gap-0.5 font-mono opacity-60">
            <Command className="w-2.5 h-2.5" />
            <span>K</span>
          </kbd>
        </div>
      </div>
    </div>
  );
}
