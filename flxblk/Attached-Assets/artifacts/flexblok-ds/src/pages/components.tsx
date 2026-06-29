import React, { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Badge } from "@/components/ui/badge";
import { Checkbox } from "@/components/ui/checkbox";
import { Switch } from "@/components/ui/switch";
import { Alert, AlertDescription, AlertTitle } from "@/components/ui/alert";
import { Progress } from "@/components/ui/progress";
import { Avatar, AvatarFallback } from "@/components/ui/avatar";
import { Skeleton } from "@/components/ui/skeleton";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from "@/components/ui/accordion";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Slider } from "@/components/ui/slider";
import { RadioGroup, RadioGroupItem } from "@/components/ui/radio-group";
import { Label } from "@/components/ui/label";
import { Dialog, DialogContent, DialogDescription, DialogHeader, DialogTitle, DialogTrigger } from "@/components/ui/dialog";
import { Drawer, DrawerClose, DrawerContent, DrawerDescription, DrawerFooter, DrawerHeader, DrawerTitle, DrawerTrigger } from "@/components/ui/drawer";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import { toast } from "sonner";
import { Info, AlertCircle, CheckCircle2, Search, ChevronDown } from "lucide-react";
import { cn } from "@/lib/utils";

const CATEGORIES = [
  {
    label: "Form Controls",
    items: ["Button", "Input", "Select", "Checkbox", "Radio", "Switch", "Slider"],
  },
  {
    label: "Data Display",
    items: ["Badge", "Avatar", "Table", "Progress", "Accordion"],
  },
  {
    label: "Feedback",
    items: ["Alert", "Toast", "Skeleton"],
  },
  {
    label: "Overlay",
    items: ["Dialog", "Drawer", "Tabs"],
  },
];

function PreviewCanvas({ children }: { children: React.ReactNode }) {
  return (
    <div className="min-h-[320px] rounded-[14px] border border-border/60 bg-background flex items-center justify-center p-10"
      style={{ backgroundImage: "radial-gradient(circle, hsl(var(--border) / 0.5) 1px, transparent 1px)", backgroundSize: "20px 20px" }}
    >
      <div className="flex flex-col items-center gap-4 w-full max-w-lg">{children}</div>
    </div>
  );
}

function ComponentPreview({ name }: { name: string }) {
  switch (name) {
    case "Button":
      return (
        <PreviewCanvas>
          <div className="flex flex-wrap gap-3 justify-center">
            <Button variant="default">Primary</Button>
            <Button variant="secondary">Secondary</Button>
            <Button variant="outline">Outline</Button>
            <Button variant="ghost">Ghost</Button>
            <Button variant="destructive">Destructive</Button>
          </div>
          <div className="flex flex-wrap gap-3 justify-center">
            <Button size="lg">Large</Button>
            <Button size="default">Default</Button>
            <Button size="sm">Small</Button>
          </div>
          <div className="flex flex-wrap gap-3 justify-center">
            <Button disabled>Disabled</Button>
            <Button variant="outline" disabled>Outline Disabled</Button>
          </div>
        </PreviewCanvas>
      );

    case "Input":
      return (
        <PreviewCanvas>
          <div className="w-full max-w-sm space-y-3">
            <Input placeholder="Default input" />
            <div className="relative">
              <Search className="w-4 h-4 absolute left-3 top-1/2 -translate-y-1/2 text-muted-foreground" />
              <Input className="pl-9" placeholder="Search..." />
            </div>
            <Input type="password" placeholder="Password" />
            <Input defaultValue="Filled value" />
            <Input placeholder="Disabled input" disabled />
          </div>
        </PreviewCanvas>
      );

    case "Select":
      return (
        <PreviewCanvas>
          <div className="w-full max-w-xs space-y-3">
            <Select>
              <SelectTrigger>
                <SelectValue placeholder="Select network" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="mainnet">Ethereum Mainnet</SelectItem>
                <SelectItem value="goerli">Goerli Testnet</SelectItem>
                <SelectItem value="polygon">Polygon</SelectItem>
                <SelectItem value="arbitrum">Arbitrum One</SelectItem>
              </SelectContent>
            </Select>
            <Select defaultValue="active">
              <SelectTrigger>
                <SelectValue />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="active">Active</SelectItem>
                <SelectItem value="pending">Pending</SelectItem>
                <SelectItem value="archived">Archived</SelectItem>
              </SelectContent>
            </Select>
          </div>
        </PreviewCanvas>
      );

    case "Checkbox":
      return (
        <PreviewCanvas>
          <div className="space-y-4 w-full max-w-xs">
            {["Accept terms and conditions", "Receive email notifications", "Enable two-factor authentication"].map((label, i) => (
              <div key={label} className="flex items-center gap-3">
                <Checkbox id={`check-${i}`} defaultChecked={i === 0} />
                <label htmlFor={`check-${i}`} className="text-sm font-medium cursor-pointer select-none">{label}</label>
              </div>
            ))}
            <div className="flex items-center gap-3 opacity-40">
              <Checkbox disabled />
              <span className="text-sm font-medium">Disabled state</span>
            </div>
          </div>
        </PreviewCanvas>
      );

    case "Radio":
      return (
        <PreviewCanvas>
          <RadioGroup defaultValue="verified" className="space-y-3">
            {[
              { value: "verified", label: "Verified identity", desc: "KYC complete" },
              { value: "pending", label: "Pending review", desc: "Submitted for review" },
              { value: "unverified", label: "Unverified", desc: "No credentials" },
            ].map((opt) => (
              <div key={opt.value} className="flex items-start gap-3">
                <RadioGroupItem value={opt.value} id={opt.value} className="mt-0.5" />
                <Label htmlFor={opt.value} className="cursor-pointer">
                  <span className="text-sm font-medium block">{opt.label}</span>
                  <span className="text-xs text-muted-foreground">{opt.desc}</span>
                </Label>
              </div>
            ))}
          </RadioGroup>
        </PreviewCanvas>
      );

    case "Switch":
      return (
        <PreviewCanvas>
          <div className="space-y-4 w-full max-w-xs">
            {[
              { label: "Two-factor authentication", on: true },
              { label: "Email notifications", on: false },
              { label: "API access", on: true },
              { label: "Disabled option", on: false, disabled: true },
            ].map((s) => (
              <div key={s.label} className={cn("flex items-center justify-between py-1", s.disabled && "opacity-40")}>
                <span className="text-sm font-medium">{s.label}</span>
                <Switch defaultChecked={s.on} disabled={s.disabled} />
              </div>
            ))}
          </div>
        </PreviewCanvas>
      );

    case "Slider":
      return (
        <PreviewCanvas>
          <div className="w-full max-w-sm space-y-8">
            <div className="space-y-3">
              <div className="flex justify-between text-sm"><span className="font-medium">Gas limit</span><span className="text-muted-foreground font-mono">21,000</span></div>
              <Slider defaultValue={[40]} max={100} step={1} />
            </div>
            <div className="space-y-3">
              <div className="flex justify-between text-sm"><span className="font-medium">Slippage tolerance</span><span className="text-muted-foreground font-mono">0.5%</span></div>
              <Slider defaultValue={[5]} max={100} step={1} />
            </div>
          </div>
        </PreviewCanvas>
      );

    case "Badge":
      return (
        <PreviewCanvas>
          <div className="space-y-4">
            <div className="flex flex-wrap gap-3 justify-center">
              <Badge variant="default">Default</Badge>
              <Badge variant="secondary">Secondary</Badge>
              <Badge variant="outline">Outline</Badge>
              <Badge variant="destructive">Destructive</Badge>
            </div>
            <div className="flex flex-wrap gap-3 justify-center">
              <Badge className="bg-emerald-100 text-emerald-700 border-emerald-200">Verified</Badge>
              <Badge className="bg-amber-100 text-amber-700 border-amber-200">Pending</Badge>
              <Badge className="bg-red-100 text-red-700 border-red-200">Failed</Badge>
              <Badge className="bg-blue-100 text-blue-700 border-blue-200">Syncing</Badge>
            </div>
          </div>
        </PreviewCanvas>
      );

    case "Avatar":
      return (
        <PreviewCanvas>
          <div className="flex flex-col gap-6 items-center">
            <div className="flex items-center gap-4">
              {["AC", "SM", "JO", "MK"].map((init, i) => {
                const colors = ["bg-blue-100 text-blue-700", "bg-violet-100 text-violet-700", "bg-emerald-100 text-emerald-700", "bg-amber-100 text-amber-700"];
                return (
                  <Avatar key={init} className={`border border-border w-${10 + i * 2} h-${10 + i * 2}`}>
                    <AvatarFallback className={`${colors[i]} font-semibold text-sm`}>{init}</AvatarFallback>
                  </Avatar>
                );
              })}
            </div>
            <div className="flex items-center -space-x-2">
              {["AC", "SM", "JO", "MK", "+5"].map((init, i) => (
                <Avatar key={init} className="border-2 border-background w-9 h-9">
                  <AvatarFallback className="bg-primary/10 text-primary text-xs font-semibold">{init}</AvatarFallback>
                </Avatar>
              ))}
            </div>
          </div>
        </PreviewCanvas>
      );

    case "Table":
      return (
        <div className="rounded-[14px] border border-border/60 overflow-hidden shadow-card bg-card">
          <Table>
            <TableHeader>
              <TableRow className="bg-muted/30 hover:bg-muted/30">
                <TableHead className="font-semibold text-foreground">Name</TableHead>
                <TableHead className="font-semibold text-foreground">Role</TableHead>
                <TableHead className="font-semibold text-foreground">Status</TableHead>
                <TableHead className="font-semibold text-foreground text-right">Last Active</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {[
                { name: "Sarah Mitchell", role: "Admin", status: "Active", last: "2 min ago" },
                { name: "James Okonkwo", role: "Reviewer", status: "Active", last: "1h ago" },
                { name: "Leila Nasser", role: "Auditor", status: "Offline", last: "3d ago" },
                { name: "David Park", role: "Viewer", status: "Pending", last: "1w ago" },
              ].map((row) => (
                <TableRow key={row.name} className="hover:bg-muted/20">
                  <TableCell className="font-medium">{row.name}</TableCell>
                  <TableCell className="text-muted-foreground">{row.role}</TableCell>
                  <TableCell>
                    <Badge variant="outline" className={cn("text-[11px]",
                      row.status === "Active" && "text-emerald-600 border-emerald-200 bg-emerald-50",
                      row.status === "Offline" && "text-muted-foreground",
                      row.status === "Pending" && "text-amber-600 border-amber-200 bg-amber-50"
                    )}>
                      {row.status}
                    </Badge>
                  </TableCell>
                  <TableCell className="text-right text-muted-foreground text-sm">{row.last}</TableCell>
                </TableRow>
              ))}
            </TableBody>
          </Table>
        </div>
      );

    case "Progress":
      return (
        <PreviewCanvas>
          <div className="w-full max-w-sm space-y-6">
            {[
              { label: "Identity verification", value: 100, color: "bg-emerald-500" },
              { label: "Document review", value: 68 },
              { label: "Contract signing", value: 33 },
              { label: "Compliance check", value: 12 },
            ].map((p) => (
              <div key={p.label} className="space-y-2">
                <div className="flex justify-between text-sm">
                  <span className="font-medium">{p.label}</span>
                  <span className="text-muted-foreground font-mono">{p.value}%</span>
                </div>
                <Progress value={p.value} className="h-2" />
              </div>
            ))}
          </div>
        </PreviewCanvas>
      );

    case "Accordion":
      return (
        <div className="w-full rounded-[14px] border border-border/60 overflow-hidden shadow-card bg-card">
          <Accordion type="single" collapsible defaultValue="item-1">
            {[
              { id: "item-1", q: "What is a decentralized identity?", a: "A decentralized identity (DID) is a globally unique identifier controlled by the identity owner, not by a centralized authority. It enables verifiable, self-sovereign identity across systems." },
              { id: "item-2", q: "How does on-chain document verification work?", a: "A cryptographic hash of the document is computed locally and anchored to the blockchain via a transaction. Any future change to the document will produce a different hash, instantly revealing tampering." },
              { id: "item-3", q: "What is the FLEXBLOK Trust tier?", a: "Trust tiers represent the level of verification a participant has completed — from basic email confirmation (Tier 1) through KYC (Tier 2) to accredited status (Tier 3)." },
            ].map((item) => (
              <AccordionItem key={item.id} value={item.id} className="border-b border-border/40 last:border-0 px-6">
                <AccordionTrigger className="text-[14px] font-medium text-foreground hover:text-foreground hover:no-underline py-4">{item.q}</AccordionTrigger>
                <AccordionContent className="text-[13px] text-muted-foreground leading-relaxed pb-5">{item.a}</AccordionContent>
              </AccordionItem>
            ))}
          </Accordion>
        </div>
      );

    case "Alert":
      return (
        <PreviewCanvas>
          <div className="w-full space-y-3">
            <Alert className="border-blue-200 bg-blue-50 text-blue-900">
              <Info className="h-4 w-4 text-blue-600" />
              <AlertTitle>Network update available</AlertTitle>
              <AlertDescription>A protocol upgrade is scheduled for block #19,500,000. No action required.</AlertDescription>
            </Alert>
            <Alert className="border-emerald-200 bg-emerald-50 text-emerald-900">
              <CheckCircle2 className="h-4 w-4 text-emerald-600" />
              <AlertTitle>Document verified successfully</AlertTitle>
              <AlertDescription>Hash confirmed on-chain. The document is authentic and unmodified.</AlertDescription>
            </Alert>
            <Alert variant="destructive">
              <AlertCircle className="h-4 w-4" />
              <AlertTitle>Transaction failed</AlertTitle>
              <AlertDescription>Insufficient gas. Please increase the gas limit and retry.</AlertDescription>
            </Alert>
          </div>
        </PreviewCanvas>
      );

    case "Toast":
      return (
        <PreviewCanvas>
          <div className="flex flex-wrap gap-3 justify-center">
            <Button variant="outline" onClick={() => toast("Document saved to drafts")}>Default</Button>
            <Button variant="outline" onClick={() => toast.success("Identity verified successfully")}>Success</Button>
            <Button variant="outline" onClick={() => toast.error("Transaction rejected by network")}>Error</Button>
            <Button variant="outline" onClick={() => toast.warning("Gas price is unusually high")}>Warning</Button>
            <Button variant="outline" onClick={() => toast.loading("Broadcasting transaction...")}>Loading</Button>
          </div>
        </PreviewCanvas>
      );

    case "Skeleton":
      return (
        <PreviewCanvas>
          <div className="w-full space-y-5 max-w-sm">
            <div className="flex items-center gap-3">
              <Skeleton className="h-10 w-10 rounded-full" />
              <div className="space-y-2 flex-1">
                <Skeleton className="h-3.5 w-1/2" />
                <Skeleton className="h-3 w-1/3" />
              </div>
            </div>
            <div className="space-y-2">
              <Skeleton className="h-3.5 w-full" />
              <Skeleton className="h-3.5 w-[85%]" />
              <Skeleton className="h-3.5 w-[70%]" />
            </div>
            <div className="grid grid-cols-3 gap-3">
              <Skeleton className="h-20 rounded-xl" />
              <Skeleton className="h-20 rounded-xl" />
              <Skeleton className="h-20 rounded-xl" />
            </div>
          </div>
        </PreviewCanvas>
      );

    case "Dialog":
      return (
        <PreviewCanvas>
          <Dialog>
            <DialogTrigger asChild>
              <Button>Open Dialog</Button>
            </DialogTrigger>
            <DialogContent className="sm:max-w-md">
              <DialogHeader>
                <DialogTitle>Confirm transaction</DialogTitle>
                <DialogDescription>
                  You are about to sign and broadcast a transaction to the FLEXBLOK mainnet. This action is irreversible.
                </DialogDescription>
              </DialogHeader>
              <div className="py-4 space-y-3">
                <div className="p-4 rounded-[10px] bg-muted/40 border border-border/60 space-y-2">
                  {[["To", "0x9f8e7d6c...5b4a"], ["Amount", "1,500.00 USDC"], ["Gas estimate", "0.0008 ETH"]].map(([k, v]) => (
                    <div key={k} className="flex justify-between text-sm">
                      <span className="text-muted-foreground">{k}</span>
                      <span className="font-mono font-medium">{v}</span>
                    </div>
                  ))}
                </div>
              </div>
              <div className="flex gap-2 justify-end">
                <Button variant="outline">Cancel</Button>
                <Button>Confirm & Sign</Button>
              </div>
            </DialogContent>
          </Dialog>
        </PreviewCanvas>
      );

    case "Drawer":
      return (
        <PreviewCanvas>
          <Drawer>
            <DrawerTrigger asChild>
              <Button variant="outline">Open Drawer</Button>
            </DrawerTrigger>
            <DrawerContent>
              <DrawerHeader className="text-left">
                <DrawerTitle>Document details</DrawerTitle>
                <DrawerDescription>Q3 Audit Report 2024.pdf · 2.4 MB · Verified</DrawerDescription>
              </DrawerHeader>
              <div className="px-6 pb-2 space-y-3">
                {[["Hash", "SHA-256: 3a7f2b1c4d9e0f..."], ["Uploaded by", "James Okonkwo"], ["Date", "Jun 28, 2025"], ["Block", "#19,241,882"]].map(([k, v]) => (
                  <div key={k} className="flex justify-between text-sm border-b border-border/40 pb-3 last:border-0">
                    <span className="text-muted-foreground">{k}</span>
                    <span className="font-mono text-xs text-right">{v}</span>
                  </div>
                ))}
              </div>
              <DrawerFooter>
                <Button>Download</Button>
                <DrawerClose asChild><Button variant="outline">Close</Button></DrawerClose>
              </DrawerFooter>
            </DrawerContent>
          </Drawer>
        </PreviewCanvas>
      );

    case "Tabs":
      return (
        <div className="w-full">
          <Tabs defaultValue="overview">
            <TabsList className="w-full justify-start">
              <TabsTrigger value="overview">Overview</TabsTrigger>
              <TabsTrigger value="transactions">Transactions</TabsTrigger>
              <TabsTrigger value="documents">Documents</TabsTrigger>
              <TabsTrigger value="settings">Settings</TabsTrigger>
            </TabsList>
            <TabsContent value="overview" className="mt-6 p-5 rounded-[14px] border border-border/60 bg-card shadow-card">
              <p className="text-sm text-muted-foreground">Overview content is displayed here. Switch tabs to explore other sections.</p>
            </TabsContent>
            <TabsContent value="transactions" className="mt-6 p-5 rounded-[14px] border border-border/60 bg-card shadow-card">
              <p className="text-sm text-muted-foreground">Transaction history and filtering.</p>
            </TabsContent>
            <TabsContent value="documents" className="mt-6 p-5 rounded-[14px] border border-border/60 bg-card shadow-card">
              <p className="text-sm text-muted-foreground">Document library and verification queue.</p>
            </TabsContent>
            <TabsContent value="settings" className="mt-6 p-5 rounded-[14px] border border-border/60 bg-card shadow-card">
              <p className="text-sm text-muted-foreground">Account and organization settings.</p>
            </TabsContent>
          </Tabs>
        </div>
      );

    default:
      return <PreviewCanvas><p className="text-sm text-muted-foreground">Coming soon.</p></PreviewCanvas>;
  }
}

export function Components() {
  const [active, setActive] = useState("Button");

  const getDescription = (name: string): string => {
    const descriptions: Record<string, string> = {
      Button: "The primary action primitive. Available in 5 variants and 3 sizes. Supports icons, loading states, and full accessibility.",
      Input: "Single-line text entry. Composable with icons, labels, and error states. Use in forms, search, and filter interfaces.",
      Select: "Dropdown selection for bounded option sets. Built on Radix UI for full keyboard and screen-reader support.",
      Checkbox: "Binary choice control. Groups of checkboxes represent independent options, never mutually exclusive ones.",
      Radio: "Mutually exclusive selection from a visible set. Always show all options simultaneously.",
      Switch: "Immediate toggle for system states. The change takes effect instantly — no form submission required.",
      Slider: "Range input for continuous values. Always show the current value alongside the control.",
      Badge: "Compact status and category labels. Semantic color variants communicate meaning, not decoration.",
      Avatar: "User identity representation. Stack avatars with negative margin for group displays.",
      Table: "Dense data display for structured records. Every column should answer a single question.",
      Progress: "Task or metric completion indicator. Use when the endpoint is defined and measurable.",
      Accordion: "Progressive disclosure for FAQs, settings, and grouped content. One or multiple panels may be open.",
      Alert: "Contextual feedback for user actions or system events. Three semantic levels: info, success, and error.",
      Toast: "Ephemeral notifications. Appear automatically and dismiss after 4 seconds. Never require user interaction to dismiss.",
      Skeleton: "Loading placeholder that matches the shape of expected content. Prevents layout shift.",
      Dialog: "Focused modal interruption for critical decisions. Always provide a clear cancel path.",
      Drawer: "Side or bottom panel for contextual detail. Preserves the underlying page in view.",
      Tabs: "Section navigation within a shared context. All tab content relates to the same subject.",
    };
    return descriptions[name] || "A core FLEXBLOK component.";
  };

  return (
    <motion.div
      initial={{ opacity: 0, y: 10 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.35, ease: "easeOut" }}
      className="flex h-full"
    >
      {/* Mobile nav */}
      <div className="block md:hidden border-b border-border/60 px-4 py-3 bg-sidebar/50">
        <Select value={active} onValueChange={setActive}>
          <SelectTrigger className="h-8 text-[13px]">
            <SelectValue />
          </SelectTrigger>
          <SelectContent>
            {CATEGORIES.map((cat) => (
              <React.Fragment key={cat.label}>
                <div className="px-2 py-1.5 text-[10px] font-semibold uppercase tracking-widest text-muted-foreground/50">{cat.label}</div>
                {cat.items.map((item) => (
                  <SelectItem key={item} value={item} className="text-[13px]">{item}</SelectItem>
                ))}
              </React.Fragment>
            ))}
          </SelectContent>
        </Select>
      </div>

      {/* Left sidebar */}
      <div className="w-52 flex-shrink-0 border-r border-border/60 bg-sidebar/50 overflow-y-auto py-6 hidden md:block">
        <div className="px-4 mb-6">
          <p className="text-[10px] font-bold tracking-widest uppercase text-muted-foreground/40 px-2">Components</p>
        </div>
        {CATEGORIES.map((cat) => (
          <div key={cat.label} className="mb-5">
            <p className="text-[10px] font-semibold tracking-widest uppercase text-muted-foreground/40 px-6 mb-1.5">{cat.label}</p>
            {cat.items.map((item) => (
              <button
                key={item}
                onClick={() => setActive(item)}
                className={cn(
                  "w-full text-left px-6 py-[6px] text-[13px] transition-colors duration-100",
                  active === item
                    ? "text-foreground font-semibold bg-sidebar-accent"
                    : "text-sidebar-foreground/70 hover:text-sidebar-foreground hover:bg-sidebar-accent/40"
                )}
              >
                {item}
              </button>
            ))}
          </div>
        ))}
      </div>

      {/* Main content */}
      <div className="flex-1 min-w-0 overflow-y-auto px-8 py-10">
        <AnimatePresence mode="wait">
          <motion.div
            key={active}
            initial={{ opacity: 0, y: 6 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.2, ease: "easeOut" }}
            className="max-w-3xl space-y-6"
          >
            <div className="mb-8">
              <h1 className="text-[1.75rem] font-semibold tracking-tight text-foreground mb-2">{active}</h1>
              <p className="text-[13px] text-muted-foreground leading-[1.75] max-w-xl">{getDescription(active)}</p>
            </div>

            <Tabs defaultValue="preview">
              <TabsList className="mb-6">
                <TabsTrigger value="preview">Preview</TabsTrigger>
                <TabsTrigger value="code">Code</TabsTrigger>
                <TabsTrigger value="usage">Usage</TabsTrigger>
              </TabsList>

              <TabsContent value="preview">
                <ComponentPreview name={active} />
              </TabsContent>

              <TabsContent value="code">
                <div className="rounded-[14px] border border-border/60 bg-[hsl(228_10%_8%)] overflow-hidden shadow-card">
                  <div className="flex items-center justify-between px-5 py-3 border-b border-white/[0.06]">
                    <span className="text-[11px] font-mono text-white/40">{active.toLowerCase()}.tsx</span>
                    <button className="text-[11px] text-white/40 hover:text-white/70 transition-colors font-mono">Copy</button>
                  </div>
                  <pre className="text-[12px] font-mono text-white/70 p-5 overflow-auto leading-relaxed">
{`import { ${active} } from "@/components/ui/${active.toLowerCase()}"

// Basic usage
<${active} />

// With variants
<${active} variant="default">Primary</${active}>
<${active} variant="secondary">Secondary</${active}>
<${active} variant="outline">Outline</${active}>

// Disabled state
<${active} disabled />`}
                  </pre>
                </div>
              </TabsContent>

              <TabsContent value="usage">
                <div className="rounded-[14px] border border-border/60 bg-card shadow-card p-6 space-y-4">
                  <h3 className="text-[13px] font-semibold text-foreground">Guidelines</h3>
                  <ul className="space-y-3">
                    {[
                      "Use consistently and predictably across the entire application.",
                      "Ensure all interactive states are accessible via keyboard and screen reader.",
                      "Never override semantic meaning with decorative color changes.",
                      "Combine with Label components when form context is needed.",
                    ].map((rule, i) => (
                      <li key={i} className="flex items-start gap-3 text-[13px]">
                        <span className="w-5 h-5 rounded-full bg-primary/8 border border-primary/15 text-primary flex items-center justify-center text-[10px] font-bold flex-shrink-0 mt-0.5">{i + 1}</span>
                        <span className="text-muted-foreground leading-relaxed">{rule}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </TabsContent>
            </Tabs>
          </motion.div>
        </AnimatePresence>
      </div>
    </motion.div>
  );
}
