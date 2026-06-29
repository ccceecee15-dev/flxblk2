import React from "react";
import { useLocation } from "wouter";
import { Search, Moon, Sun } from "lucide-react";
import { useTheme } from "@/components/theme-provider";
import { CommandPalette } from "@/components/command-palette";

export function Topbar() {
  const [location] = useLocation();
  const { theme, setTheme } = useTheme();
  const [cmdkOpen, setCmdkOpen] = React.useState(false);

  const path =
    location === "/"
      ? "Home"
      : location
          .split("/")
          .filter(Boolean)[0]
          .replace(/-/g, " ");
  const breadcrumb = path.charAt(0).toUpperCase() + path.slice(1);

  return (
    <>
      <header
        className="h-[3.25rem] border-b border-border/70 bg-background/90 backdrop-blur-md flex items-center justify-between px-6 sticky top-0 z-10"
        style={{ boxShadow: "var(--shadow-topbar)" }}
      >
        {/* Breadcrumb */}
        <div className="flex items-center gap-2 text-[13px]">
          <span className="text-muted-foreground/60 font-medium select-none">
            FLEXBLOK DS
          </span>
          <span className="text-border/80 select-none">·</span>
          <span className="font-medium text-foreground">{breadcrumb}</span>
        </div>

        <div className="flex items-center gap-2">
          {/* Search trigger — refined */}
          <button
            onClick={() => setCmdkOpen(true)}
            className="flex items-center gap-2 text-[12px] text-muted-foreground/70 bg-card hover:bg-muted/60 border border-border/60 rounded-lg px-3 py-1.5 transition-all duration-150 w-60 justify-between group"
            style={{ boxShadow: "var(--shadow-card)" }}
          >
            <span className="flex items-center gap-2">
              <Search className="w-3.5 h-3.5 opacity-60 group-hover:opacity-80 transition-opacity" />
              <span>Search documentation...</span>
            </span>
            <kbd className="flex items-center gap-0.5 text-[10px] bg-muted/50 border border-border/50 px-1.5 py-0.5 rounded-[4px] font-mono text-muted-foreground/60">
              ⌘K
            </kbd>
          </button>

          {/* Divider */}
          <div className="w-px h-4 bg-border/60 mx-1" />

          {/* Theme toggle */}
          <button
            onClick={() => setTheme(theme === "dark" ? "light" : "dark")}
            className="w-8 h-8 flex items-center justify-center rounded-lg hover:bg-muted/60 text-muted-foreground/60 hover:text-foreground transition-all duration-150"
            aria-label="Toggle theme"
          >
            {theme === "dark" ? (
              <Sun className="w-[15px] h-[15px]" />
            ) : (
              <Moon className="w-[15px] h-[15px]" />
            )}
          </button>
        </div>
      </header>

      <CommandPalette open={cmdkOpen} onOpenChange={setCmdkOpen} />
    </>
  );
}
