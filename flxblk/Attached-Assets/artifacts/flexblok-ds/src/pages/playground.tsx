import { useState } from "react";
import { motion } from "framer-motion";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Input } from "@/components/ui/input";
import { Switch } from "@/components/ui/switch";
import { Checkbox } from "@/components/ui/checkbox";
import { Label } from "@/components/ui/label";
import { Copy, Loader2 } from "lucide-react";
import { toast } from "sonner";
import { useTheme } from "next-themes";

type ComponentType = "Button" | "Badge" | "Input" | "Switch" | "Checkbox";

const COMPONENTS: ComponentType[] = ["Button", "Badge", "Input", "Switch", "Checkbox"];

const BUTTON_VARIANTS = ["default", "secondary", "outline", "ghost", "destructive"] as const;
const BADGE_VARIANTS = ["default", "secondary", "outline", "destructive"] as const;
const SIZES = ["sm", "default", "lg"] as const;

type ButtonVariant = typeof BUTTON_VARIANTS[number];
type BadgeVariant = typeof BADGE_VARIANTS[number];
type Size = typeof SIZES[number];

function CodeBlock({ code }: { code: string }) {
  const copy = () => {
    navigator.clipboard.writeText(code);
    toast.success("Code copied to clipboard");
  };
  return (
    <div className="relative mt-6">
      <pre className="text-xs font-mono bg-muted border border-border rounded-xl p-4 overflow-auto leading-relaxed text-muted-foreground whitespace-pre-wrap">
        {code}
      </pre>
      <button
        data-testid="button-copy-code"
        onClick={copy}
        className="absolute top-3 right-3 p-1.5 rounded-lg border border-border bg-background hover:bg-accent transition-colors text-muted-foreground"
      >
        <Copy className="w-3.5 h-3.5" />
      </button>
    </div>
  );
}

export function Playground() {
  const { theme, setTheme } = useTheme();

  const [component, setComponent] = useState<ComponentType>("Button");
  const [buttonVariant, setButtonVariant] = useState<ButtonVariant>("default");
  const [badgeVariant, setBadgeVariant] = useState<BadgeVariant>("default");
  const [size, setSize] = useState<Size>("default");
  const [disabled, setDisabled] = useState(false);
  const [loading, setLoading] = useState(false);
  const [label, setLabel] = useState("Click me");
  const [radius, setRadius] = useState(12);

  const isDark = theme === "dark";

  const borderRadiusStyle = { borderRadius: `${radius}px` };

  function Preview() {
    const sharedStyle = { ...borderRadiusStyle };
    if (component === "Button") {
      return (
        <Button
          data-testid="preview-button"
          variant={buttonVariant}
          size={size}
          disabled={disabled || loading}
          style={sharedStyle}
        >
          {loading && <Loader2 className="w-4 h-4 mr-2 animate-spin" />}
          {label}
        </Button>
      );
    }
    if (component === "Badge") {
      return <Badge data-testid="preview-badge" variant={badgeVariant} style={sharedStyle}>{label}</Badge>;
    }
    if (component === "Input") {
      return (
        <Input
          data-testid="preview-input"
          placeholder={label}
          disabled={disabled}
          size={size === "sm" ? undefined : undefined}
          className="max-w-xs"
          style={sharedStyle}
        />
      );
    }
    if (component === "Switch") {
      return <Switch data-testid="preview-switch" disabled={disabled} />;
    }
    if (component === "Checkbox") {
      return (
        <div className="flex items-center gap-2">
          <Checkbox data-testid="preview-checkbox" disabled={disabled} id="preview-check" />
          <Label htmlFor="preview-check">{label}</Label>
        </div>
      );
    }
    return null;
  }

  function getCode() {
    if (component === "Button") {
      const attrs = [
        buttonVariant !== "default" ? `variant="${buttonVariant}"` : "",
        size !== "default" ? `size="${size}"` : "",
        disabled ? "disabled" : "",
        loading ? "disabled" : "",
      ].filter(Boolean).join(" ");
      return `<Button${attrs ? " " + attrs : ""}>\n  ${loading ? '<Loader2 className="w-4 h-4 mr-2 animate-spin" />\n  ' : ""}${label}\n</Button>`;
    }
    if (component === "Badge") {
      return `<Badge${badgeVariant !== "default" ? ` variant="${badgeVariant}"` : ""}>\n  ${label}\n</Badge>`;
    }
    if (component === "Input") {
      return `<Input\n  placeholder="${label}"${disabled ? "\n  disabled" : ""}\n/>`;
    }
    if (component === "Switch") {
      return `<Switch${disabled ? " disabled" : ""} />`;
    }
    if (component === "Checkbox") {
      return `<Checkbox${disabled ? " disabled" : ""} />\n<Label>${label}</Label>`;
    }
    return "";
  }

  return (
    <motion.div
      initial={{ opacity: 0, y: 10 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.4, ease: "easeOut" }}
      className="p-12 md:p-16 max-w-6xl mx-auto"
    >
      <header className="space-y-3 mb-12">
        <h1 className="text-4xl font-semibold tracking-tight">Playground</h1>
        <p className="text-lg text-muted-foreground max-w-2xl">
          Adjust controls and preview components live. All changes update instantly.
        </p>
      </header>

      <div className="flex flex-col lg:flex-row gap-8 items-start">
        {/* Controls panel */}
        <div className="w-full lg:w-72 shrink-0 space-y-7">

          {/* Component selector */}
          <div className="space-y-3">
            <h2 className="text-xs font-semibold tracking-wider uppercase text-muted-foreground">Component</h2>
            <div className="flex flex-col gap-1">
              {COMPONENTS.map(c => (
                <button
                  key={c}
                  data-testid={`select-component-${c}`}
                  onClick={() => setComponent(c)}
                  className={`px-3 py-2 text-sm rounded-lg text-left transition-colors ${
                    component === c
                      ? "bg-primary text-primary-foreground font-medium"
                      : "text-muted-foreground hover:bg-accent hover:text-foreground"
                  }`}
                >
                  {c}
                </button>
              ))}
            </div>
          </div>

          {/* Variant */}
          {component === "Button" && (
            <div className="space-y-3">
              <h2 className="text-xs font-semibold tracking-wider uppercase text-muted-foreground">Variant</h2>
              <div className="flex flex-col gap-1">
                {BUTTON_VARIANTS.map(v => (
                  <button
                    key={v}
                    data-testid={`select-variant-${v}`}
                    onClick={() => setButtonVariant(v)}
                    className={`px-3 py-2 text-sm rounded-lg text-left capitalize transition-colors ${
                      buttonVariant === v
                        ? "bg-accent text-foreground font-medium border border-border"
                        : "text-muted-foreground hover:bg-accent hover:text-foreground"
                    }`}
                  >
                    {v}
                  </button>
                ))}
              </div>
            </div>
          )}

          {component === "Badge" && (
            <div className="space-y-3">
              <h2 className="text-xs font-semibold tracking-wider uppercase text-muted-foreground">Variant</h2>
              <div className="flex flex-col gap-1">
                {BADGE_VARIANTS.map(v => (
                  <button
                    key={v}
                    data-testid={`select-badge-variant-${v}`}
                    onClick={() => setBadgeVariant(v)}
                    className={`px-3 py-2 text-sm rounded-lg text-left capitalize transition-colors ${
                      badgeVariant === v
                        ? "bg-accent text-foreground font-medium border border-border"
                        : "text-muted-foreground hover:bg-accent hover:text-foreground"
                    }`}
                  >
                    {v}
                  </button>
                ))}
              </div>
            </div>
          )}

          {/* Size */}
          {(component === "Button" || component === "Input") && (
            <div className="space-y-3">
              <h2 className="text-xs font-semibold tracking-wider uppercase text-muted-foreground">Size</h2>
              <div className="flex gap-2">
                {SIZES.map(s => (
                  <button
                    key={s}
                    data-testid={`select-size-${s}`}
                    onClick={() => setSize(s)}
                    className={`flex-1 py-1.5 text-xs font-medium rounded-lg border transition-colors ${
                      size === s
                        ? "bg-primary text-primary-foreground border-primary"
                        : "border-border text-muted-foreground hover:border-primary/40"
                    }`}
                  >
                    {s.toUpperCase()}
                  </button>
                ))}
              </div>
            </div>
          )}

          {/* Label */}
          {(component === "Button" || component === "Badge" || component === "Checkbox" || component === "Input") && (
            <div className="space-y-3">
              <h2 className="text-xs font-semibold tracking-wider uppercase text-muted-foreground">Label</h2>
              <Input
                data-testid="input-label"
                value={label}
                onChange={e => setLabel(e.target.value)}
                placeholder="Label text"
              />
            </div>
          )}

          {/* Border radius */}
          {(component === "Button" || component === "Badge" || component === "Input") && (
            <div className="space-y-3">
              <h2 className="text-xs font-semibold tracking-wider uppercase text-muted-foreground">
                Border Radius — {radius}px
              </h2>
              <input
                data-testid="slider-radius"
                type="range"
                min={0}
                max={24}
                value={radius}
                onChange={e => setRadius(Number(e.target.value))}
                className="w-full accent-primary"
              />
              <div className="flex justify-between text-[10px] text-muted-foreground">
                <span>0</span><span>12</span><span>24</span>
              </div>
            </div>
          )}

          {/* States */}
          <div className="space-y-3">
            <h2 className="text-xs font-semibold tracking-wider uppercase text-muted-foreground">States</h2>
            <div className="space-y-2.5">
              {(component === "Button" || component === "Input" || component === "Switch" || component === "Checkbox") && (
                <div className="flex items-center justify-between">
                  <Label htmlFor="toggle-disabled" className="text-sm text-muted-foreground cursor-pointer">Disabled</Label>
                  <Switch
                    id="toggle-disabled"
                    data-testid="toggle-disabled"
                    checked={disabled}
                    onCheckedChange={setDisabled}
                  />
                </div>
              )}
              {component === "Button" && (
                <div className="flex items-center justify-between">
                  <Label htmlFor="toggle-loading" className="text-sm text-muted-foreground cursor-pointer">Loading</Label>
                  <Switch
                    id="toggle-loading"
                    data-testid="toggle-loading"
                    checked={loading}
                    onCheckedChange={setLoading}
                  />
                </div>
              )}
            </div>
          </div>

          {/* Theme */}
          <div className="space-y-3">
            <h2 className="text-xs font-semibold tracking-wider uppercase text-muted-foreground">Theme</h2>
            <div className="flex gap-2">
              {["light", "dark"].map(t => (
                <button
                  key={t}
                  data-testid={`select-theme-${t}`}
                  onClick={() => setTheme(t)}
                  className={`flex-1 py-1.5 text-xs font-medium rounded-lg border capitalize transition-colors ${
                    (isDark ? "dark" : "light") === t
                      ? "bg-primary text-primary-foreground border-primary"
                      : "border-border text-muted-foreground hover:border-primary/40"
                  }`}
                >
                  {t}
                </button>
              ))}
            </div>
          </div>
        </div>

        {/* Preview + Code */}
        <div className="flex-1 space-y-4">
          {/* Live preview */}
          <div className="rounded-2xl border border-border bg-card p-12 min-h-[280px] flex items-center justify-center">
            <motion.div
              key={`${component}-${buttonVariant}-${badgeVariant}-${size}-${disabled}-${loading}`}
              initial={{ opacity: 0, scale: 0.96 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.2, ease: "easeOut" }}
            >
              <Preview />
            </motion.div>
          </div>

          {/* Code output */}
          <div>
            <p className="text-xs font-semibold tracking-wider uppercase text-muted-foreground mb-1">Generated Code</p>
            <CodeBlock code={getCode()} />
          </div>
        </div>
      </div>
    </motion.div>
  );
}
