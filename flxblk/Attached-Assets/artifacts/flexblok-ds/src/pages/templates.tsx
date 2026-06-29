import React, { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { ArrowRight, Check, ChevronLeft } from "lucide-react";
import { cn } from "@/lib/utils";

const TEMPLATES = [
  {
    id: "healthcare",
    industry: "Healthcare",
    name: "Patient Records Hub",
    tagline: "HIPAA-compliant patient data management with blockchain-anchored audit trails.",
    accent: "#0A7A5A",
    accentLight: "#E6F5F0",
    features: ["Patient registry with DID-linked identity", "Secure medical record access controls", "HIPAA audit trail on-chain", "Consent management workflows", "Care team collaboration", "Lab result verification", "Medication tracking", "Mobile-responsive patient portal"],
    bars: [65, 80, 55, 90, 72, 88, 60, 95],
    stats: [{ label: "Active Patients", val: "8,421" }, { label: "Records Verified", val: "24,183" }, { label: "Access Events", val: "1.2M" }, { label: "Compliance", val: "99.8%" }],
  },
  {
    id: "finance",
    industry: "Financial Services",
    name: "Portfolio Risk Terminal",
    tagline: "Real-time assets under management, risk scoring, and regulatory reporting.",
    accent: "#1E3A8A",
    accentLight: "#EFF2FB",
    features: ["AUM dashboard with real-time P&L", "Risk scoring engine (VaR, Sharpe)", "Regulatory compliance reporting", "Multi-sig transaction approval", "Smart contract portfolio positions", "Counterparty exposure tracking", "Automated stress testing", "FIX/REST API connectivity"],
    bars: [72, 85, 60, 95, 68, 90, 75, 100],
    stats: [{ label: "AUM", val: "$4.2B" }, { label: "Portfolios", val: "1,847" }, { label: "Risk Score", val: "AA+" }, { label: "Alerts", val: "3" }],
  },
  {
    id: "supply-chain",
    industry: "Supply Chain",
    name: "Logistics Command",
    tagline: "End-to-end shipment tracking, customs clearance, and provenance verification.",
    accent: "#B45309",
    accentLight: "#FEF3E2",
    features: ["Real-time shipment GPS tracking", "Customs documentation on-chain", "Supplier verification registry", "Cold chain temperature monitoring", "Bill of lading tokenization", "Delivery confirmation workflows", "Carbon footprint per shipment", "Freight cost optimization"],
    bars: [55, 70, 85, 45, 90, 65, 80, 58],
    stats: [{ label: "Active Shipments", val: "3,291" }, { label: "Ports Tracked", val: "847" }, { label: "On-time Rate", val: "94.2%" }, { label: "CO₂ Saved", val: "142t" }],
  },
  {
    id: "government",
    industry: "Government",
    name: "Citizen Services Platform",
    tagline: "Digital case processing, benefit distribution, and identity verification at scale.",
    accent: "#1F4B82",
    accentLight: "#EEF2F9",
    features: ["Citizen digital identity (DID)", "Benefits case management", "Permit and license processing", "Interagency data sharing", "Audit-ready compliance logs", "Multi-language support", "Offline-capable field forms", "Public transparency dashboard"],
    bars: [80, 60, 75, 90, 55, 85, 70, 88],
    stats: [{ label: "Citizens Served", val: "2.1M" }, { label: "Cases Open", val: "14,832" }, { label: "Avg Resolution", val: "4.2d" }, { label: "Satisfaction", val: "87%" }],
  },
  {
    id: "ai-governance",
    industry: "AI Governance",
    name: "Model Operations Center",
    tagline: "Bias tracking, fairness scoring, and model accountability for enterprise AI.",
    accent: "#5B21B6",
    accentLight: "#F3EEFF",
    features: ["Model registry with version control", "Bias detection across protected classes", "Fairness metric dashboards", "Audit-ready decision logs", "Human-in-the-loop approval flows", "Model card generation", "Regulatory compliance mapping", "Incident response workflows"],
    bars: [88, 75, 92, 68, 85, 78, 95, 82],
    stats: [{ label: "Models Tracked", val: "284" }, { label: "Bias Alerts", val: "7" }, { label: "Fairness Score", val: "96.4" }, { label: "Audits Passed", val: "41" }],
  },
  {
    id: "esg",
    industry: "ESG",
    name: "Sustainability Intelligence",
    tagline: "Carbon accounting, ESG scoring, and sustainability reporting with verified data.",
    accent: "#166534",
    accentLight: "#ECFDF5",
    features: ["Carbon footprint by scope (1, 2, 3)", "ESG rating dashboard", "Supply chain emissions mapping", "Net-zero pathway modeling", "Third-party data verification", "Regulatory framework alignment (GRI, TCFD)", "Investor-grade reporting", "Offset registry integration"],
    bars: [60, 75, 80, 55, 90, 70, 65, 85],
    stats: [{ label: "Carbon Tracked", val: "14,280t" }, { label: "ESG Score", val: "A-" }, { label: "Net Zero Target", val: "2035" }, { label: "Partners", val: "156" }],
  },
  {
    id: "doc-provenance",
    industry: "Document Provenance",
    name: "Document Trust Registry",
    tagline: "Immutable document provenance, chain of custody, and multi-party signature workflows.",
    accent: "#1E40AF",
    accentLight: "#EFF4FF",
    features: ["Cryptographic document fingerprinting", "Chain of custody visualization", "Multi-party e-signature flows", "Notarization on-chain", "Tamper detection alerts", "Document expiry management", "Cross-jurisdiction compliance", "API for third-party integration"],
    bars: [90, 82, 75, 95, 68, 88, 78, 85],
    stats: [{ label: "Documents", val: "184,291" }, { label: "Signatories", val: "3,847" }, { label: "Verified", val: "99.1%" }, { label: "Disputes", val: "0" }],
  },
  {
    id: "identity",
    industry: "Identity Management",
    name: "Identity Fabric",
    tagline: "Decentralized identity infrastructure for enterprise workforce and partner networks.",
    accent: "#9F1239",
    accentLight: "#FFF1F3",
    features: ["DID issuance and revocation", "Verifiable credential management", "Zero-knowledge proof support", "LDAP/Active Directory bridge", "SSO and OAuth integration", "Role-based access control (RBAC)", "Privileged access management", "Identity governance workflows"],
    bars: [85, 78, 92, 70, 88, 80, 75, 95],
    stats: [{ label: "Identities", val: "42,180" }, { label: "Credentials", val: "128,493" }, { label: "Access Events", val: "4.7M" }, { label: "Threats Blocked", val: "1,284" }],
  },
];

function TemplateThumbnail({ template }: { template: typeof TEMPLATES[0] }) {
  const { accent, accentLight, stats, bars } = template;
  return (
    <div className="w-full h-full bg-[#F9F8F6] overflow-hidden" style={{ fontFamily: "Inter, sans-serif" }}>
      {/* Mini topbar */}
      <div className="h-6 bg-white border-b border-gray-100 flex items-center px-4 gap-3">
        <div className="w-3 h-3 rounded-[2px] flex-shrink-0" style={{ backgroundColor: accent }} />
        <div className="h-1.5 w-12 rounded-full bg-gray-200" />
        <div className="flex-1" />
        <div className="h-1.5 w-6 rounded-full bg-gray-200" />
        <div className="w-3.5 h-3.5 rounded-full bg-gray-200" />
      </div>
      <div className="flex h-[calc(100%-24px)]">
        {/* Mini sidebar */}
        <div className="w-16 bg-white border-r border-gray-100 py-3 px-2 space-y-1 flex-shrink-0">
          {[80, 60, 70, 50, 65, 55].map((w, i) => (
            <div key={i} className={cn("h-2.5 rounded-sm", i === 0 ? "opacity-100" : "opacity-30")} style={{ width: `${w}%`, backgroundColor: i === 0 ? accent : "#94a3b8" }} />
          ))}
        </div>
        {/* Content */}
        <div className="flex-1 p-3 space-y-2 overflow-hidden">
          <div className="h-2 w-20 rounded-full bg-gray-800 opacity-70" />
          {/* Stats row */}
          <div className="grid grid-cols-4 gap-1.5">
            {stats.map((s) => (
              <div key={s.label} className="rounded-md p-1.5 bg-white border border-gray-100">
                <div className="h-1.5 w-6 rounded-full bg-gray-200 mb-1" />
                <div className="h-2 w-8 rounded-sm font-bold" style={{ backgroundColor: accent, opacity: 0.7 }} />
              </div>
            ))}
          </div>
          {/* Chart area */}
          <div className="rounded-md bg-white border border-gray-100 p-2 h-16 flex flex-col">
            <div className="h-1.5 w-12 rounded-full bg-gray-200 mb-2" />
            <div className="flex-1 flex items-end gap-0.5">
              {bars.map((h, i) => (
                <div key={i} className="flex-1 rounded-t-[1px]" style={{ height: `${h}%`, backgroundColor: accent, opacity: 0.6 }} />
              ))}
            </div>
          </div>
          {/* Table rows */}
          <div className="rounded-md bg-white border border-gray-100 overflow-hidden">
            <div className="h-3 border-b border-gray-50 bg-gray-50/80 flex items-center px-2 gap-2">
              {[30, 20, 25, 15].map((w, i) => <div key={i} className="h-1 rounded-full bg-gray-300" style={{ width: `${w}%` }} />)}
            </div>
            {[1, 2, 3].map((r) => (
              <div key={r} className="h-3 border-b border-gray-50 last:border-0 flex items-center px-2 gap-2">
                {[25, 18, 22, 12].map((w, i) => <div key={i} className="h-1 rounded-full bg-gray-200" style={{ width: `${w}%`, opacity: i === 3 ? 0.7 : 1 }} />)}
                <div className="ml-auto h-1.5 w-6 rounded-full" style={{ backgroundColor: accentLight, border: `1px solid ${accent}40` }} />
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}

function TemplateDetail({ template, onBack }: { template: typeof TEMPLATES[0]; onBack: () => void }) {
  return (
    <motion.div
      initial={{ opacity: 0, x: 16 }}
      animate={{ opacity: 1, x: 0 }}
      exit={{ opacity: 0 }}
      transition={{ duration: 0.25, ease: "easeOut" }}
      className="space-y-10"
    >
      <div className="flex items-center gap-3">
        <button onClick={onBack} className="flex items-center gap-1.5 text-[13px] text-muted-foreground hover:text-foreground transition-colors">
          <ChevronLeft className="w-4 h-4" /> All Templates
        </button>
        <span className="text-border">·</span>
        <Badge variant="outline" className="text-[10px]">{template.industry}</Badge>
      </div>

      <div className="grid md:grid-cols-2 gap-10 items-start">
        {/* Preview */}
        <div className="rounded-2xl border border-border/60 overflow-hidden shadow-float aspect-[4/3]">
          <TemplateThumbnail template={template} />
        </div>

        {/* Info */}
        <div className="space-y-6">
          <div>
            <h1 className="text-[1.75rem] font-semibold tracking-tight text-foreground mb-2">{template.name}</h1>
            <p className="text-[14px] text-muted-foreground leading-[1.75]">{template.tagline}</p>
          </div>

          <div className="grid grid-cols-2 gap-3">
            {template.stats.map((s) => (
              <div key={s.label} className="p-3 rounded-[10px] border border-border/60 bg-card shadow-card">
                <p className="text-[10px] text-muted-foreground mb-0.5">{s.label}</p>
                <p className="text-[1.1rem] font-semibold tracking-tight" style={{ color: template.accent }}>{s.val}</p>
              </div>
            ))}
          </div>

          <div>
            <p className="text-[11px] font-semibold tracking-widest uppercase text-muted-foreground/50 mb-3">Included Modules</p>
            <div className="grid grid-cols-1 gap-1.5">
              {template.features.map((f) => (
                <div key={f} className="flex items-center gap-2.5 text-[13px] text-muted-foreground">
                  <Check className="w-3.5 h-3.5 flex-shrink-0" style={{ color: template.accent }} />
                  {f}
                </div>
              ))}
            </div>
          </div>

          <div className="pt-2 flex gap-3">
            <Button className="flex-1 gap-2" style={{ backgroundColor: template.accent, borderColor: template.accent }}>
              Clone Template <ArrowRight className="w-4 h-4" />
            </Button>
            <Button variant="outline">Preview</Button>
          </div>

          <p className="text-[11px] text-muted-foreground/50 leading-relaxed">
            This template is production-ready. Clone it to create a new FLEXBLOK project pre-configured with all modules, component patterns, and design tokens for the {template.industry} domain.
          </p>
        </div>
      </div>
    </motion.div>
  );
}

export function Templates() {
  const [selected, setSelected] = useState<string | null>(null);
  const activeTemplate = TEMPLATES.find((t) => t.id === selected);

  return (
    <motion.div
      initial={{ opacity: 0, y: 10 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.35, ease: "easeOut" }}
      className="px-10 py-14 md:px-16 md:py-20 max-w-6xl mx-auto"
    >
      <AnimatePresence mode="wait">
        {activeTemplate ? (
          <TemplateDetail key={selected} template={activeTemplate} onBack={() => setSelected(null)} />
        ) : (
          <motion.div key="grid" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} transition={{ duration: 0.2 }}>
            <div className="mb-12">
              <p className="text-[11px] font-semibold tracking-widest uppercase text-muted-foreground/50 mb-4">Templates</p>
              <h1 className="text-[2rem] font-semibold tracking-[-0.025em] text-foreground mb-3">
                Start with structure, not noise.
              </h1>
              <p className="text-[1.05rem] text-muted-foreground leading-[1.75] max-w-2xl">
                Eight production-ready enterprise applications built on the FLEXBLOK design language. Each template includes a complete set of screens, components, and patterns — ready to clone and extend.
              </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-2 gap-5">
              {TEMPLATES.map((tpl, i) => (
                <motion.button
                  key={tpl.id}
                  initial={{ opacity: 0, y: 12 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.3, delay: i * 0.05, ease: "easeOut" }}
                  onClick={() => setSelected(tpl.id)}
                  className="group rounded-2xl border border-border/60 bg-card overflow-hidden cursor-pointer text-left w-full"
                  style={{ boxShadow: "var(--shadow-card)", transition: "box-shadow 200ms ease, transform 200ms ease, border-color 200ms ease" }}
                  onMouseEnter={(e) => {
                    const el = e.currentTarget as HTMLElement;
                    el.style.boxShadow = "var(--shadow-card-hover)";
                    el.style.transform = "translateY(-2px)";
                    el.style.borderColor = `${tpl.accent}40`;
                  }}
                  onMouseLeave={(e) => {
                    const el = e.currentTarget as HTMLElement;
                    el.style.boxShadow = "var(--shadow-card)";
                    el.style.transform = "translateY(0)";
                    el.style.borderColor = "";
                  }}
                  aria-label={`Open ${tpl.name} template`}
                >
                  {/* Thumbnail */}
                  <div className="h-44 border-b border-border/40 relative overflow-hidden">
                    <TemplateThumbnail template={tpl} />
                    {/* Hover overlay */}
                    <div className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-200 flex items-center justify-center"
                      style={{ background: `${tpl.accent}18` }}>
                      <div className="flex items-center gap-2 px-4 py-2 rounded-full text-[12px] font-semibold text-white"
                        style={{ backgroundColor: tpl.accent, boxShadow: "0 4px 16px rgba(0,0,0,0.2)" }}>
                        View Template <ArrowRight className="w-3.5 h-3.5" />
                      </div>
                    </div>
                  </div>

                  {/* Card footer */}
                  <div className="p-5">
                    <div className="flex items-start justify-between gap-3 mb-3">
                      <div>
                        <div className="flex items-center gap-2 mb-1.5">
                          <div className="w-2.5 h-2.5 rounded-full flex-shrink-0" style={{ backgroundColor: tpl.accent }} />
                          <span className="text-[10px] font-semibold tracking-widest uppercase text-muted-foreground/60">{tpl.industry}</span>
                        </div>
                        <h3 className="text-[15px] font-semibold text-foreground">{tpl.name}</h3>
                      </div>
                      <div className="flex-shrink-0 w-7 h-7 rounded-full border border-border/60 flex items-center justify-center text-muted-foreground/40 group-hover:text-foreground group-hover:border-foreground/20 transition-all">
                        <ArrowRight className="w-3 h-3" />
                      </div>
                    </div>
                    <p className="text-[12px] text-muted-foreground leading-[1.65] mb-4">{tpl.tagline}</p>
                    <div className="flex flex-wrap gap-1.5">
                      {tpl.features.slice(0, 4).map((f) => (
                        <span key={f} className="text-[10px] px-2 py-0.5 rounded-full border border-border/50 text-muted-foreground/70">{f.split(" ").slice(0, 3).join(" ")}</span>
                      ))}
                      {tpl.features.length > 4 && (
                        <span className="text-[10px] px-2 py-0.5 rounded-full border border-border/50 text-muted-foreground/50">+{tpl.features.length - 4} more</span>
                      )}
                    </div>
                  </div>
                </motion.button>
              ))}
            </div>

            <div className="mt-10 p-6 rounded-2xl border border-border/60 bg-card shadow-card">
              <div className="flex items-start gap-5">
                <div>
                  <h3 className="text-[14px] font-semibold text-foreground mb-1.5">Building a new vertical?</h3>
                  <p className="text-[13px] text-muted-foreground leading-relaxed max-w-xl">
                    Templates are extensible starting points. Clone any template, swap the domain-specific content, and build on the FLEXBLOK component foundation. Every template ships with the full design token system and mobile-responsive layouts.
                  </p>
                </div>
                <Button variant="outline" size="sm" className="flex-shrink-0 gap-2 text-xs">
                  Request a Template <ArrowRight className="w-3 h-3" />
                </Button>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.div>
  );
}
