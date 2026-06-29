import React from "react";
import { Command } from "cmdk";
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
  Hash,
} from "lucide-react";
import { Dialog, DialogContent } from "@/components/ui/dialog";

const routes = [
  { name: "Home", path: "/", icon: LayoutDashboard, group: "Navigation" },
  { name: "Foundations", path: "/foundations", icon: Palette, group: "Core" },
  { name: "Components", path: "/components", icon: Component, group: "Core" },
  { name: "Blockchain Components", path: "/blockchain-components", icon: LinkIcon, group: "Core" },
  { name: "Patterns", path: "/patterns", icon: Blocks, group: "Core" },
  { name: "Templates", path: "/templates", icon: LayoutTemplate, group: "Core" },
  { name: "Design Tokens", path: "/tokens", icon: Layers, group: "Resources" },
  { name: "Icons", path: "/icons", icon: Smile, group: "Resources" },
  { name: "Playground", path: "/playground", icon: TerminalSquare, group: "Resources" },
  { name: "About", path: "/about", icon: Info, group: "System" },
];

const groups = Array.from(new Set(routes.map((r) => r.group)));

export function CommandPalette({
  open,
  onOpenChange,
}: {
  open: boolean;
  onOpenChange: (open: boolean) => void;
}) {
  const [, setLocation] = useLocation();

  React.useEffect(() => {
    const down = (e: KeyboardEvent) => {
      if (e.key === "k" && (e.metaKey || e.ctrlKey)) {
        e.preventDefault();
        onOpenChange(true);
      }
    };

    document.addEventListener("keydown", down);
    return () => document.removeEventListener("keydown", down);
  }, [onOpenChange]);

  const onSelect = (path: string) => {
    setLocation(path);
    onOpenChange(false);
  };

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent
        className="p-0 overflow-hidden max-w-xl border-0 rounded-2xl bg-popover"
        style={{ boxShadow: "var(--shadow-command)" }}
      >
        <Command className="w-full flex flex-col overflow-hidden text-foreground">
          {/* Input */}
          <div className="flex items-center border-b border-border/60 px-4 gap-3">
            <Hash className="w-4 h-4 text-muted-foreground/50 flex-shrink-0" />
            <Command.Input
              placeholder="Search documentation, components, patterns..."
              className="flex-1 h-[52px] bg-transparent outline-none placeholder:text-muted-foreground/50 text-sm text-foreground"
            />
            <kbd
              className="flex items-center gap-0.5 text-[10px] bg-muted border border-border/60 px-1.5 py-0.5 rounded-[5px] font-mono text-muted-foreground/60 flex-shrink-0"
              onClick={() => onOpenChange(false)}
            >
              esc
            </kbd>
          </div>

          {/* Results */}
          <Command.List className="max-h-[380px] overflow-y-auto py-2">
            <Command.Empty className="flex flex-col items-center justify-center py-12 text-center gap-3">
              <div className="w-10 h-10 rounded-xl bg-muted/60 border border-border/60 flex items-center justify-center">
                <Hash className="w-4 h-4 text-muted-foreground/40" />
              </div>
              <div>
                <p className="text-sm font-medium text-foreground/70">No results found</p>
                <p className="text-xs text-muted-foreground mt-0.5">Try a different search term</p>
              </div>
            </Command.Empty>

            {groups.map((group) => (
              <Command.Group
                key={group}
                heading={group}
                className="[&_[cmdk-group-heading]]:text-[10px] [&_[cmdk-group-heading]]:font-semibold [&_[cmdk-group-heading]]:tracking-widest [&_[cmdk-group-heading]]:uppercase [&_[cmdk-group-heading]]:text-muted-foreground/50 [&_[cmdk-group-heading]]:px-4 [&_[cmdk-group-heading]]:py-2.5 [&_[cmdk-group-heading]]:select-none"
              >
                {routes
                  .filter((r) => r.group === group)
                  .map((route) => (
                    <Command.Item
                      key={route.path}
                      value={route.name}
                      onSelect={() => onSelect(route.path)}
                      className="flex items-center gap-3 mx-2 px-3 py-2.5 text-sm rounded-[8px] cursor-pointer aria-selected:bg-primary aria-selected:text-primary-foreground text-foreground/70 aria-selected:text-primary-foreground transition-colors duration-100"
                    >
                      <route.icon className="w-[15px] h-[15px] flex-shrink-0 opacity-60 aria-selected:opacity-100" />
                      <span className="font-medium">{route.name}</span>
                    </Command.Item>
                  ))}
              </Command.Group>
            ))}
          </Command.List>

          {/* Footer */}
          <div className="border-t border-border/40 px-4 py-2.5 flex items-center justify-between">
            <span className="text-[11px] text-muted-foreground/40 select-none">FLEXBLOK DS</span>
            <div className="flex items-center gap-3 text-[11px] text-muted-foreground/40 select-none">
              <span className="flex items-center gap-1">
                <kbd className="text-[10px] bg-muted border border-border/60 px-1 py-0.5 rounded font-mono">↑↓</kbd>
                navigate
              </span>
              <span className="flex items-center gap-1">
                <kbd className="text-[10px] bg-muted border border-border/60 px-1 py-0.5 rounded font-mono">↵</kbd>
                open
              </span>
            </div>
          </div>
        </Command>
      </DialogContent>
    </Dialog>
  );
}
