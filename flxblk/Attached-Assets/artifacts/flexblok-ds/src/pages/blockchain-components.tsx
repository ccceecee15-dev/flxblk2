import { useState, useCallback } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Progress } from "@/components/ui/progress";
import { Avatar, AvatarFallback } from "@/components/ui/avatar";
import { Separator } from "@/components/ui/separator";
import { toast } from "sonner";
import {
  Copy, ExternalLink, CheckCircle2, Clock, XCircle,
  FileText, ShieldCheck, Activity, Download, Share2,
  Building2, Key, RefreshCw, Trash2, ArrowRight,
  ChevronLeft, Wallet, User, Network, Lock, Eye, EyeOff,
  AlertTriangle, Hash, Layers, Server, Zap, Globe,
} from "lucide-react";

type ComponentDef = {
  id: string;
  name: string;
  category: "Identity" | "Documents" | "Transactions" | "Network" | "Assets" | "Governance";
  description: string;
  usage: string[];
  code: string;
  preview: () => React.ReactNode;
};

const CATEGORY_COLORS: Record<string, string> = {
  Identity: "text-blue-700 bg-blue-50 border-blue-200",
  Documents: "text-violet-700 bg-violet-50 border-violet-200",
  Transactions: "text-emerald-700 bg-emerald-50 border-emerald-200",
  Network: "text-amber-700 bg-amber-50 border-amber-200",
  Assets: "text-rose-700 bg-rose-50 border-rose-200",
  Governance: "text-slate-700 bg-slate-100 border-slate-200",
};

const CATEGORY_DOT: Record<string, string> = {
  Identity: "#1d4ed8",
  Documents: "#6d28d9",
  Transactions: "#047857",
  Network: "#b45309",
  Assets: "#be123c",
  Governance: "#475569",
};

const COMPONENTS: ComponentDef[] = [
  {
    id: "wallet-card",
    name: "Wallet Card",
    category: "Identity",
    description: "Displays a user's wallet address, ETH balance, USD equivalent, network status, and quick actions. The primary identity surface for connected users.",
    usage: [
      "Use in headers or profile panels for connected wallets.",
      "Always truncate addresses to 6+4 chars (0x1a2b...3c4d).",
      "Show network status with a colored dot — green for mainnet, amber for testnet.",
      "Copy and explorer actions must be keyboard accessible.",
    ],
    code: `<WalletCard
  name="Alex Chen"
  address="0x1a2b3c4d5e6f7890abcd"
  balance={4.2831}
  usd={14291}
  network="Mainnet"
/>`,
    preview: () => (
      <div className="w-[280px] p-5 rounded-xl border border-border bg-background shadow-sm space-y-4">
        <div className="flex items-center gap-3">
          <Avatar className="w-10 h-10 border border-border">
            <AvatarFallback className="bg-primary/5 text-primary text-sm font-semibold">AC</AvatarFallback>
          </Avatar>
          <div>
            <div className="font-semibold text-sm">Alex Chen</div>
            <div className="flex items-center gap-1.5 text-xs text-muted-foreground font-mono">
              0x1a2b...3c4d
              <button onClick={() => toast.success("Address copied")} className="hover:text-foreground transition-colors">
                <Copy className="w-3 h-3" />
              </button>
            </div>
          </div>
        </div>
        <div>
          <div className="text-2xl font-bold tracking-tight">4.2831 ETH</div>
          <div className="text-sm text-muted-foreground">$14,291.00</div>
        </div>
        <div className="flex items-center justify-between pt-3 border-t border-border">
          <div className="flex items-center gap-1.5">
            <div className="w-2 h-2 rounded-full bg-emerald-500" />
            <span className="text-xs font-medium">Mainnet</span>
          </div>
          <button className="text-xs text-primary hover:underline flex items-center gap-1">
            Explorer <ExternalLink className="w-3 h-3" />
          </button>
        </div>
      </div>
    ),
  },
  {
    id: "digital-identity",
    name: "Digital Identity",
    category: "Identity",
    description: "Shows a user's decentralized identity (DID), verification tier, and attested attributes. Central to trust flows in FLEXBLOK.",
    usage: [
      "Display only after successful wallet connection.",
      "Verification dots indicate tier (1=basic, 2=KYC, 3=accredited).",
      "Never show partial credential hashes — truncate or mask.",
      "Used in onboarding flows and identity management screens.",
    ],
    code: `<DigitalIdentity
  name="Sarah Mitchell"
  did="did:ethr:0x1234...abcd"
  level={3}
  attributes={["Name", "Email", "KYC", "Accreditation"]}
  issuer="FLEXBLOK Trust"
  issued="Jun 2024"
/>`,
    preview: () => (
      <div className="w-[300px] p-5 rounded-xl border border-border bg-background shadow-sm space-y-4">
        <div className="flex items-center gap-3">
          <Avatar className="w-12 h-12 border border-border">
            <AvatarFallback className="bg-blue-50 text-blue-600 font-semibold">SM</AvatarFallback>
          </Avatar>
          <div>
            <div className="font-semibold">Sarah Mitchell</div>
            <div className="text-xs text-muted-foreground font-mono">did:ethr:0x1234...abcd</div>
          </div>
        </div>
        <div className="space-y-2">
          <div className="flex justify-between text-xs">
            <span className="text-muted-foreground font-medium">Verification Level</span>
            <span className="font-semibold">3 of 3</span>
          </div>
          <div className="flex gap-1">
            {[1,2,3].map(i => <div key={i} className="h-1.5 flex-1 bg-emerald-500 rounded-full" />)}
          </div>
        </div>
        <div className="grid grid-cols-2 gap-1.5 text-xs">
          {["Name", "Email", "KYC", "Accreditation"].map(attr => (
            <div key={attr} className="flex items-center gap-1.5">
              <CheckCircle2 className="w-3.5 h-3.5 text-emerald-500 shrink-0" />
              <span>{attr}</span>
            </div>
          ))}
        </div>
        <div className="pt-3 border-t border-border flex justify-between text-[10px] text-muted-foreground uppercase tracking-wider">
          <span>Issued Jun 2024</span>
          <span>FLEXBLOK Trust</span>
        </div>
      </div>
    ),
  },
  {
    id: "organization-card",
    name: "Organization Card",
    category: "Identity",
    description: "Represents an on-chain registered organization with legal jurisdiction, member count, and status. Used in org directories and participant lists.",
    usage: [
      "Show alongside participant cards in network views.",
      "Status badge must reflect real-time on-chain state.",
      "Registration number should link to jurisdiction registry.",
      "Use in organization management tables and search results.",
    ],
    code: `<OrganizationCard
  name="Meridian Capital Group"
  type="Financial Institution"
  jurisdiction="Delaware, USA"
  regNumber="DE-2021-4892"
  members={247}
  status="Active"
  joined="Mar 2023"
/>`,
    preview: () => (
      <div className="w-[300px] p-5 rounded-xl border border-border bg-background shadow-sm space-y-4">
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 rounded-lg bg-primary/10 flex items-center justify-center font-bold text-primary text-sm">M</div>
          <div>
            <div className="font-semibold text-sm">Meridian Capital Group</div>
            <div className="flex items-center gap-1.5 mt-0.5">
              <Badge variant="outline" className="text-[10px] py-0 px-1.5">Financial Institution</Badge>
            </div>
          </div>
        </div>
        <div className="grid grid-cols-2 gap-2 text-xs text-muted-foreground">
          <div><span className="text-foreground font-medium">Delaware, USA</span><br/>Jurisdiction</div>
          <div><span className="text-foreground font-medium">247</span><br/>Members</div>
          <div><span className="font-mono text-foreground">DE-2021-4892</span><br/>Reg. Number</div>
          <div><span className="text-foreground font-medium">Mar 2023</span><br/>Joined</div>
        </div>
        <div className="flex items-center justify-between pt-3 border-t border-border">
          <Badge className="bg-emerald-100 text-emerald-700 border-0 text-xs">Active</Badge>
          <button className="text-xs text-primary hover:underline font-medium">View Profile</button>
        </div>
      </div>
    ),
  },
  {
    id: "participant-card",
    name: "Participant Card",
    category: "Identity",
    description: "Compact person card for workflow participants. Shows role, organization, permissions, and availability status.",
    usage: [
      "Use in approval flows, document signers, and network member lists.",
      "Permission chips should reflect actual RBAC grants.",
      "Last active timestamp must use relative time (2h ago, not exact).",
      "Message action should route to the platform's messaging interface.",
    ],
    code: `<ParticipantCard
  name="James Okonkwo"
  role="Compliance Officer"
  org="Meridian Capital"
  permissions={["Read", "Write", "Approve"]}
  lastActive="2 hours ago"
  online={false}
/>`,
    preview: () => (
      <div className="w-[280px] p-4 rounded-xl border border-border bg-background shadow-sm space-y-3">
        <div className="flex items-center gap-3">
          <div className="relative">
            <Avatar className="w-10 h-10 border border-border">
              <AvatarFallback className="bg-violet-50 text-violet-600 font-semibold text-sm">JO</AvatarFallback>
            </Avatar>
            <div className="absolute -bottom-0.5 -right-0.5 w-3 h-3 rounded-full bg-muted border-2 border-background" />
          </div>
          <div>
            <div className="font-semibold text-sm">James Okonkwo</div>
            <div className="text-xs text-muted-foreground">Compliance Officer · Meridian Capital</div>
          </div>
        </div>
        <div className="flex flex-wrap gap-1">
          {["Read", "Write", "Approve"].map(p => (
            <span key={p} className="px-2 py-0.5 rounded-md bg-muted text-muted-foreground text-[10px] font-medium border border-border">{p}</span>
          ))}
        </div>
        <div className="flex items-center justify-between pt-2 border-t border-border">
          <span className="text-[10px] text-muted-foreground">Last active 2h ago</span>
          <button className="text-xs text-primary hover:underline font-medium">Message</button>
        </div>
      </div>
    ),
  },
  {
    id: "document-card",
    name: "Document Card",
    category: "Documents",
    description: "File card for any document anchored on-chain. Displays hash, uploader, status, and quick actions. The foundational unit of FLEXBLOK's document layer.",
    usage: [
      "Always display the SHA-256 hash — it is the document's identity.",
      "Status badge reflects anchoring state: Pending, Verified, or Revoked.",
      "Download action should validate hash against chain before serving.",
      "Use in document galleries, verification flows, and audit views.",
    ],
    code: `<DocumentCard
  name="Q3 Audit Report 2024.pdf"
  type="PDF"
  size="2.4 MB"
  hash="3a7f2b1c..."
  uploadedBy="James Okonkwo"
  uploadedAt="Jun 28, 2025"
  status="Verified"
/>`,
    preview: () => (
      <div className="w-[300px] p-5 rounded-xl border border-border bg-background shadow-sm space-y-3">
        <div className="flex items-start gap-3">
          <div className="w-10 h-10 rounded-lg bg-red-50 border border-red-100 flex items-center justify-center shrink-0">
            <FileText className="w-5 h-5 text-red-500" />
          </div>
          <div className="flex-1 min-w-0">
            <div className="font-medium text-sm truncate">Q3 Audit Report 2024.pdf</div>
            <div className="flex items-center gap-2 mt-1">
              <Badge variant="outline" className="text-[10px] py-0 px-1.5">PDF</Badge>
              <span className="text-xs text-muted-foreground">2.4 MB</span>
            </div>
          </div>
        </div>
        <div className="text-[11px] font-mono text-muted-foreground bg-muted rounded-lg px-3 py-2 truncate">
          SHA-256: 3a7f2b1c4d9e0f...
        </div>
        <div className="text-xs text-muted-foreground">
          Uploaded by <span className="text-foreground font-medium">James Okonkwo</span> · Jun 28, 2025
        </div>
        <div className="flex items-center justify-between pt-2 border-t border-border">
          <div className="flex items-center gap-1.5">
            <CheckCircle2 className="w-3.5 h-3.5 text-emerald-500" />
            <span className="text-xs font-medium text-emerald-600">Verified</span>
          </div>
          <div className="flex gap-2">
            <button className="text-muted-foreground hover:text-foreground transition-colors"><Download className="w-3.5 h-3.5" /></button>
            <button className="text-muted-foreground hover:text-foreground transition-colors"><Share2 className="w-3.5 h-3.5" /></button>
          </div>
        </div>
      </div>
    ),
  },
  {
    id: "certificate-card",
    name: "Certificate Card",
    category: "Documents",
    description: "Digital compliance certificate with issuer details, validity dates, certificate ID, and a verifiable QR placeholder. Used for ISO, regulatory, and custom attestations.",
    usage: [
      "Certificate ID must be verifiable on-chain.",
      "Show expiry warnings 30 days before expiration.",
      "QR code links to the on-chain verification endpoint.",
      "Use in compliance dashboards and participant profiles.",
    ],
    code: `<CertificateCard
  title="Certificate of Compliance"
  standard="ISO 27001:2022"
  recipient="Meridian Capital Group"
  issuer="Bureau Veritas"
  issued="Jun 2024"
  expiry="Jun 2027"
  certId="BV-ISO-2024-00142"
/>`,
    preview: () => (
      <div className="w-[300px] p-5 rounded-xl border-2 border-border bg-background shadow-sm space-y-3">
        <div className="flex items-start justify-between">
          <div>
            <div className="text-[10px] uppercase tracking-widest text-muted-foreground font-semibold mb-1">Certificate of Compliance</div>
            <div className="font-bold text-lg">ISO 27001:2022</div>
          </div>
          <div className="w-10 h-10 grid grid-cols-4 gap-px opacity-30">
            {Array.from({length:16}).map((_,i) => <div key={i} className="bg-foreground rounded-px" />)}
          </div>
        </div>
        <Separator />
        <div className="space-y-1 text-sm">
          <div className="flex justify-between"><span className="text-muted-foreground">Recipient</span><span className="font-medium text-right text-xs">Meridian Capital Group</span></div>
          <div className="flex justify-between"><span className="text-muted-foreground">Issued by</span><span className="font-medium">Bureau Veritas</span></div>
          <div className="flex justify-between"><span className="text-muted-foreground">Validity</span><span className="font-medium">Jun 2024 – Jun 2027</span></div>
          <div className="flex justify-between"><span className="text-muted-foreground">Cert ID</span><span className="font-mono text-xs text-muted-foreground">BV-ISO-2024-00142</span></div>
        </div>
        <button className="w-full mt-2 py-2 rounded-lg border border-border text-xs font-medium hover:bg-muted transition-colors flex items-center justify-center gap-2">
          <ShieldCheck className="w-3.5 h-3.5" /> Verify on Chain
        </button>
      </div>
    ),
  },
  {
    id: "verification-badge",
    name: "Verification Badge",
    category: "Identity",
    description: "Three-state badge indicating identity or document verification status. Used inline across tables, cards, and profile views.",
    usage: [
      "Always pair with a tooltip explaining what was verified.",
      "Pending state should show submission date.",
      "Do not use 'Verified' unless chain confirmation has been received.",
      "Use as a column in identity and document tables.",
    ],
    code: `<VerificationBadge status="verified" label="Identity confirmed by FLEXBLOK" />
<VerificationBadge status="pending" label="Submitted Jun 28, 2025" />
<VerificationBadge status="unverified" label="Verification required" />`,
    preview: () => (
      <div className="space-y-3">
        <div className="flex items-center gap-3 px-4 py-3 rounded-xl border border-emerald-200 bg-emerald-50">
          <CheckCircle2 className="w-5 h-5 text-emerald-600 shrink-0" />
          <div>
            <div className="text-sm font-semibold text-emerald-700">Verified</div>
            <div className="text-xs text-emerald-600/70">Identity confirmed by FLEXBLOK</div>
          </div>
        </div>
        <div className="flex items-center gap-3 px-4 py-3 rounded-xl border border-amber-200 bg-amber-50">
          <Clock className="w-5 h-5 text-amber-600 shrink-0" />
          <div>
            <div className="text-sm font-semibold text-amber-700">Pending Review</div>
            <div className="text-xs text-amber-600/70">Submitted Jun 28, 2025</div>
          </div>
        </div>
        <div className="flex items-center gap-3 px-4 py-3 rounded-xl border border-border bg-muted/40">
          <XCircle className="w-5 h-5 text-muted-foreground shrink-0" />
          <div>
            <div className="text-sm font-semibold text-muted-foreground">Not Verified</div>
            <div className="text-xs text-muted-foreground/70">Verification required</div>
          </div>
        </div>
      </div>
    ),
  },
  {
    id: "audit-timeline",
    name: "Audit Timeline",
    category: "Documents",
    description: "Vertical event timeline for document and identity audit trails. Shows actors, timestamps, and current progression through a workflow.",
    usage: [
      "Each event must be immutable — sourced from on-chain data.",
      "Use pulsing dot to indicate the in-progress step.",
      "Future steps are greyed out until reached.",
      "Link actor names to their participant profiles.",
    ],
    code: `<AuditTimeline events={[
  { label: "Document submitted", actor: "Sarah Mitchell", time: "Jun 28 09:14", done: true },
  { label: "Reviewer assigned", actor: "System", time: "Jun 28 09:15", done: true },
  { label: "Review in progress", actor: "James Okonkwo", time: "Jun 29 10:02", current: true },
  { label: "Approval requested", pending: true },
  { label: "Final approval", pending: true },
]} />`,
    preview: () => {
      const events = [
        { label: "Document submitted", actor: "Sarah Mitchell", time: "Jun 28 09:14", done: true },
        { label: "Reviewer assigned", actor: "System", time: "Jun 28 09:15", done: true },
        { label: "Review in progress", actor: "James Okonkwo", time: "Jun 29 10:02", current: true },
        { label: "Approval requested", pending: true },
        { label: "Final approval", pending: true },
      ];
      return (
        <div className="w-[300px] space-y-0">
          {events.map((e, i) => (
            <div key={i} className="flex gap-4">
              <div className="flex flex-col items-center">
                <div className={`w-3 h-3 rounded-full shrink-0 mt-0.5 ${e.done ? "bg-emerald-500" : e.current ? "bg-primary ring-4 ring-primary/20 animate-pulse" : "bg-border"}`} />
                {i < events.length - 1 && <div className="w-px flex-1 bg-border my-1" />}
              </div>
              <div className={`pb-4 flex-1 ${e.pending ? "opacity-40" : ""}`}>
                <div className="text-sm font-medium">{e.label}</div>
                {(e.actor || e.time) && (
                  <div className="text-xs text-muted-foreground mt-0.5">
                    {e.actor && <span>{e.actor}</span>}
                    {e.time && <span className="ml-2 font-mono">{e.time}</span>}
                  </div>
                )}
              </div>
            </div>
          ))}
        </div>
      );
    },
  },
  {
    id: "evidence-viewer",
    name: "Evidence Viewer",
    category: "Documents",
    description: "Tabbed panel for reviewing uploaded evidence files, their metadata, and chain of custody records. Essential for audit and compliance workflows.",
    usage: [
      "Files tab shows attached evidence with hashes for integrity verification.",
      "Chain of Custody tab must pull directly from on-chain events.",
      "Metadata should include document fingerprint and hash algorithm.",
      "Use in audit detail views and compliance review screens.",
    ],
    code: `<EvidenceViewer
  files={evidenceFiles}
  metadata={docMetadata}
  custodyChain={custodyEvents}
/>`,
    preview: () => (
      <div className="w-[340px] rounded-xl border border-border bg-background shadow-sm overflow-hidden">
        <div className="flex border-b border-border">
          {["Files (3)", "Metadata", "Custody"].map((tab, i) => (
            <button key={tab} className={`flex-1 py-2.5 text-xs font-medium ${i === 0 ? "border-b-2 border-primary text-primary" : "text-muted-foreground hover:text-foreground"}`}>{tab}</button>
          ))}
        </div>
        <div className="p-4 space-y-3">
          {[
            { name: "affidavit_signed.pdf", size: "1.2 MB", hash: "3a7f...c4d1" },
            { name: "transaction_log.xlsx", size: "840 KB", hash: "9e2b...f8a3" },
            { name: "audit_report.pdf", size: "3.1 MB", hash: "7c5d...e9b2" },
          ].map((f) => (
            <div key={f.name} className="flex items-center gap-3 p-2.5 rounded-lg border border-border hover:bg-muted/50 transition-colors">
              <FileText className="w-4 h-4 text-muted-foreground shrink-0" />
              <div className="flex-1 min-w-0">
                <div className="text-xs font-medium truncate">{f.name}</div>
                <div className="text-[10px] text-muted-foreground font-mono">{f.hash} · {f.size}</div>
              </div>
              <button className="text-muted-foreground hover:text-foreground shrink-0"><Download className="w-3.5 h-3.5" /></button>
            </div>
          ))}
        </div>
      </div>
    ),
  },
  {
    id: "transaction-card",
    name: "Transaction Card",
    category: "Transactions",
    description: "Compact card for a single blockchain transaction. Shows direction, parties, amount, status, and block metadata. Available in Confirmed, Pending, and Failed states.",
    usage: [
      "Direction arrow (inbound/outbound) must be immediately clear.",
      "Status badge color must match system-wide conventions (green/amber/red).",
      "Gas fee display should be in native token, with USD in subtext.",
      "Link to block explorer must open in new tab.",
    ],
    code: `<TransactionCard
  direction="outbound"
  from="0x1a2b...3c4d"
  to="0x9f8e...7a6b"
  amount="1,500.00 USDC"
  status="confirmed"
  block={18472931}
  timestamp="2 min ago"
  gas="0.0008 ETH"
/>`,
    preview: () => (
      <div className="w-[320px] space-y-3">
        {[
          { status: "confirmed", label: "Confirmed", color: "text-emerald-600 bg-emerald-50 border-emerald-200", dot: "bg-emerald-500" },
          { status: "pending", label: "Pending", color: "text-amber-600 bg-amber-50 border-amber-200", dot: "bg-amber-400 animate-pulse" },
          { status: "failed", label: "Failed", color: "text-red-600 bg-red-50 border-red-200", dot: "bg-red-500" },
        ].map((tx) => (
          <div key={tx.status} className="p-4 rounded-xl border border-border bg-background space-y-2">
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-2 text-xs">
                <ArrowRight className="w-3.5 h-3.5 text-muted-foreground" />
                <span className="font-mono text-muted-foreground">0x1a2b...3c4d → 0x9f8e...7a6b</span>
              </div>
              <span className={`text-[10px] px-2 py-0.5 rounded-full border font-medium ${tx.color}`}>{tx.label}</span>
            </div>
            <div className="flex items-baseline justify-between">
              <span className="font-semibold text-base">1,500.00 USDC</span>
              <span className="text-xs text-muted-foreground">Block #18,472,931</span>
            </div>
          </div>
        ))}
      </div>
    ),
  },
  {
    id: "transaction-timeline",
    name: "Transaction Timeline",
    category: "Transactions",
    description: "Horizontal stepper showing a transaction's lifecycle from broadcast to finality. Includes live confirmation count.",
    usage: [
      "Update confirmation count in real time via WebSocket.",
      "Show estimated finality time based on current block rate.",
      "Failed state should surface the revert reason when available.",
      "Use in transaction detail modals and status notifications.",
    ],
    code: `<TransactionTimeline
  txHash="0xabc123...def456"
  status="confirming"
  confirmations={7}
  required={12}
  estimatedFinality="~40s"
/>`,
    preview: () => {
      const steps = ["Initiated", "Broadcasting", "Mempool", "Confirming 7/12", "Confirmed"];
      const current = 3;
      return (
        <div className="w-[340px] space-y-4">
          <div className="flex items-center">
            {steps.map((s, i) => (
              <div key={s} className="flex items-center flex-1">
                <div className="flex flex-col items-center">
                  <div className={`w-7 h-7 rounded-full flex items-center justify-center text-[10px] font-bold border-2 transition-colors
                    ${i < current ? "bg-emerald-500 border-emerald-500 text-white" :
                      i === current ? "bg-primary border-primary text-primary-foreground" :
                      "bg-background border-border text-muted-foreground"}`}>
                    {i < current ? "✓" : i + 1}
                  </div>
                  <span className={`text-[9px] mt-1.5 text-center leading-tight w-14 ${i <= current ? "text-foreground font-medium" : "text-muted-foreground"}`}>{s}</span>
                </div>
                {i < steps.length - 1 && <div className={`flex-1 h-0.5 mb-4 ${i < current ? "bg-emerald-500" : "bg-border"}`} />}
              </div>
            ))}
          </div>
          <div className="p-3 rounded-lg bg-muted/50 border border-border text-xs space-y-1">
            <div className="flex justify-between"><span className="text-muted-foreground">Tx Hash</span><span className="font-mono">0xabc1...ef45</span></div>
            <div className="flex justify-between"><span className="text-muted-foreground">Est. Finality</span><span>~40 seconds</span></div>
          </div>
        </div>
      );
    },
  },
  {
    id: "blockchain-explorer",
    name: "Blockchain Explorer",
    category: "Network",
    description: "Embedded mini block explorer widget. Shows latest blocks and transactions in a compact, information-dense layout with a search bar.",
    usage: [
      "Data should refresh every 12 seconds (1 block).",
      "Search must support block numbers, tx hashes, and addresses.",
      "Use in developer dashboards and network monitoring views.",
      "Link rows to full explorer detail pages.",
    ],
    code: `<BlockchainExplorer
  latestBlocks={blocks}
  latestTransactions={transactions}
  onSearch={(query) => navigate(\`/explorer/\${query}\`)}
/>`,
    preview: () => (
      <div className="w-[340px] rounded-xl border border-border bg-background shadow-sm overflow-hidden">
        <div className="px-4 py-3 border-b border-border flex items-center gap-2">
          <Hash className="w-4 h-4 text-muted-foreground" />
          <input className="flex-1 text-xs bg-transparent outline-none placeholder:text-muted-foreground" placeholder="Search blocks, txs, addresses..." />
        </div>
        <div className="p-3 space-y-1.5">
          <div className="text-[10px] uppercase tracking-wider text-muted-foreground font-semibold px-1 mb-2">Latest Blocks</div>
          {[
            { block: "19,241,882", txns: "147 txns", miner: "0xab12...cd34", age: "12s" },
            { block: "19,241,881", txns: "203 txns", miner: "0xef56...gh78", age: "24s" },
          ].map((b) => (
            <div key={b.block} className="flex items-center gap-3 p-2 rounded-lg hover:bg-muted/50 transition-colors text-xs">
              <div className="w-7 h-7 rounded bg-primary/5 flex items-center justify-center"><Layers className="w-3.5 h-3.5 text-primary" /></div>
              <div className="flex-1"><div className="font-mono font-medium">#{b.block}</div><div className="text-muted-foreground">{b.txns} · {b.miner}</div></div>
              <span className="text-muted-foreground text-[10px]">{b.age}</span>
            </div>
          ))}
          <div className="text-[10px] uppercase tracking-wider text-muted-foreground font-semibold px-1 mt-3 mb-2">Latest Transactions</div>
          {[
            { hash: "0x3f2a...b1c9", from: "0x1a2b", to: "0xef34", value: "1.2 ETH", age: "8s" },
            { hash: "0x7e5d...c8f4", from: "0xab12", to: "0x9f8e", value: "500 USDC", age: "14s" },
          ].map((tx) => (
            <div key={tx.hash} className="flex items-center gap-3 p-2 rounded-lg hover:bg-muted/50 transition-colors text-xs">
              <div className="w-7 h-7 rounded bg-muted flex items-center justify-center"><Activity className="w-3.5 h-3.5 text-muted-foreground" /></div>
              <div className="flex-1"><div className="font-mono text-primary">{tx.hash}</div><div className="text-muted-foreground">{tx.from} → {tx.to}</div></div>
              <div className="text-right text-[10px]"><div className="font-medium">{tx.value}</div><div className="text-muted-foreground">{tx.age}</div></div>
            </div>
          ))}
        </div>
      </div>
    ),
  },
  {
    id: "node-status",
    name: "Node Status",
    category: "Network",
    description: "Network health panel showing individual node status, sync progress, peer count, and uptime. Used in network monitoring dashboards.",
    usage: [
      "Poll node status every 30 seconds.",
      "Syncing state must show block progress as a percentage.",
      "Offline nodes should trigger an alert notification.",
      "Use in DevOps and infrastructure dashboards.",
    ],
    code: `<NodeStatus nodes={[
  { name: "Validator 01", type: "Validator", status: "online", peers: 42, block: 19241882, uptime: "99.97%" },
  { name: "Observer 01", type: "Observer", status: "syncing", sync: 94 },
  { name: "Archive 01", type: "Archive", status: "offline" },
]} />`,
    preview: () => (
      <div className="w-[320px] space-y-3">
        {[
          { name: "Validator-01", type: "Validator", status: "online", peers: 42, block: "19,241,882", uptime: "99.97%", dot: "bg-emerald-500" },
          { name: "Observer-01", type: "Observer", status: "syncing", sync: 94, dot: "bg-amber-400 animate-pulse" },
          { name: "Archive-01", type: "Archive", status: "offline", dot: "bg-red-500" },
        ].map((n) => (
          <div key={n.name} className="p-4 rounded-xl border border-border bg-background space-y-2">
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-2">
                <div className={`w-2.5 h-2.5 rounded-full ${n.dot}`} />
                <span className="font-medium text-sm">{n.name}</span>
                <Badge variant="outline" className="text-[10px] py-0 px-1.5">{n.type}</Badge>
              </div>
              <span className={`text-xs capitalize font-medium ${n.status === "online" ? "text-emerald-600" : n.status === "syncing" ? "text-amber-600" : "text-red-600"}`}>{n.status}</span>
            </div>
            {n.sync !== undefined && <Progress value={n.sync} className="h-1.5" />}
            {n.peers && <div className="flex gap-4 text-xs text-muted-foreground"><span>Peers: {n.peers}</span><span>Block: #{n.block}</span><span>Up: {n.uptime}</span></div>}
          </div>
        ))}
      </div>
    ),
  },
  {
    id: "api-key-card",
    name: "API Key Card",
    category: "Governance",
    description: "API credential card with masked key, scope badges, environment label, and lifecycle actions (Rotate, Revoke). Used in developer settings.",
    usage: [
      "Keys are always masked by default — require click-to-reveal with re-auth.",
      "Production keys must be clearly differentiated from dev keys.",
      "Rotate action should generate a new key with a 24-hour overlap period.",
      "Show last-used timestamp to identify stale keys.",
    ],
    code: `<APIKeyCard
  name="Production API Key"
  keyPreview="flx_prod_••••••••...abc3"
  permissions={["Read", "Write", "Admin"]}
  environment="production"
  created="Jan 15, 2025"
  lastUsed="2 hours ago"
/>`,
    preview: () => {
      const [revealed, setRevealed] = useState(false);
      return (
        <div className="w-[300px] p-5 rounded-xl border border-border bg-background shadow-sm space-y-4">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-2">
              <Key className="w-4 h-4 text-muted-foreground" />
              <span className="font-semibold text-sm">Production API Key</span>
            </div>
            <Badge className="bg-red-100 text-red-700 border-0 text-[10px]">Production</Badge>
          </div>
          <div className="flex items-center gap-2 px-3 py-2 rounded-lg bg-muted border border-border font-mono text-xs">
            <span className="flex-1 truncate">{revealed ? "flx_prod_sk_a8f3b2c1...abc3" : "flx_prod_••••••••••••...abc3"}</span>
            <button onClick={() => setRevealed(!revealed)} className="text-muted-foreground hover:text-foreground">
              {revealed ? <EyeOff className="w-3.5 h-3.5" /> : <Eye className="w-3.5 h-3.5" />}
            </button>
            <button onClick={() => toast.success("Key copied")} className="text-muted-foreground hover:text-foreground"><Copy className="w-3.5 h-3.5" /></button>
          </div>
          <div className="flex flex-wrap gap-1">
            {["Read", "Write", "Admin"].map(p => (
              <span key={p} className="px-2 py-0.5 rounded-md bg-muted text-muted-foreground text-[10px] font-medium border border-border">{p}</span>
            ))}
          </div>
          <div className="text-xs text-muted-foreground">Created Jan 15, 2025 · Last used <span className="text-foreground">2h ago</span></div>
          <div className="flex gap-2 pt-1 border-t border-border">
            <Button variant="outline" size="sm" className="flex-1 text-xs h-8 gap-1.5"><RefreshCw className="w-3 h-3" />Rotate</Button>
            <Button variant="outline" size="sm" className="flex-1 text-xs h-8 gap-1.5 text-red-600 hover:text-red-600 border-red-200 hover:bg-red-50"><Trash2 className="w-3 h-3" />Revoke</Button>
          </div>
        </div>
      );
    },
  },
  {
    id: "smart-contract-card",
    name: "Smart Contract Card",
    category: "Transactions",
    description: "Contract info panel with address, network, verified status, ABI function list with read/write labels, and deploy metadata.",
    usage: [
      "Verified badge confirms source code matches bytecode on Etherscan.",
      "Distinguish read functions (free) from write functions (gas required).",
      "Show proxy indicator for upgradeable contracts.",
      "Use in developer portals and contract management dashboards.",
    ],
    code: `<SmartContractCard
  name="ERC-20 Token Contract"
  address="0x1234...abcd"
  network="Ethereum Mainnet"
  verified={true}
  proxy={false}
  functions={["transfer (write)", "approve (write)", "balanceOf (read)", "totalSupply (read)"]}
  deployed="Mar 12, 2024"
  deployer="0xef56...gh78"
/>`,
    preview: () => (
      <div className="w-[300px] p-5 rounded-xl border border-border bg-background shadow-sm space-y-4">
        <div className="flex items-center justify-between">
          <span className="font-semibold text-sm">ERC-20 Token Contract</span>
          <div className="flex items-center gap-1 text-emerald-600">
            <ShieldCheck className="w-4 h-4" />
            <span className="text-xs font-medium">Verified</span>
          </div>
        </div>
        <div className="flex items-center gap-2 text-xs text-muted-foreground">
          <div className="w-2 h-2 rounded-full bg-blue-500" />
          <span>Ethereum Mainnet</span>
          <span className="font-mono flex-1 truncate text-foreground">0x1234...abcd</span>
          <button onClick={() => toast.success("Copied")}><Copy className="w-3 h-3" /></button>
        </div>
        <Separator />
        <div className="space-y-1.5">
          <div className="text-[10px] uppercase tracking-wider text-muted-foreground font-semibold">ABI Functions</div>
          {[
            { name: "transfer", type: "write" }, { name: "approve", type: "write" },
            { name: "balanceOf", type: "read" }, { name: "totalSupply", type: "read" },
          ].map(fn => (
            <div key={fn.name} className="flex items-center justify-between py-1 text-xs">
              <span className="font-mono">{fn.name}</span>
              <span className={`px-2 py-0.5 rounded text-[10px] font-medium ${fn.type === "write" ? "bg-amber-50 text-amber-600" : "bg-blue-50 text-blue-600"}`}>{fn.type}</span>
            </div>
          ))}
        </div>
        <div className="text-xs text-muted-foreground pt-1 border-t border-border">Deployed Mar 12, 2024 · <span className="font-mono">0xef56...gh78</span></div>
      </div>
    ),
  },
  {
    id: "asset-card",
    name: "Asset Card",
    category: "Assets",
    description: "Digital asset balance card with token info, USD value, 24h price change, and an inline sparkline chart.",
    usage: [
      "Sparkline uses 7-day price data sampled at 4-hour intervals.",
      "24h change color: green positive, red negative, grey flat.",
      "Always show contract address for non-native assets.",
      "Use in portfolio overviews and wallet dashboards.",
    ],
    code: `<AssetCard
  symbol="USDC"
  name="USD Coin"
  balance={250000}
  usd={250000}
  change24h={0.01}
  network="Ethereum"
  contract="0xa0b8...6eb8"
/>`,
    preview: () => {
      const sparkPoints = [48, 52, 49, 55, 53, 58, 56, 61, 59, 63];
      const max = Math.max(...sparkPoints), min = Math.min(...sparkPoints);
      const toY = (v: number) => 40 - ((v - min) / (max - min)) * 36;
      const pts = sparkPoints.map((v, i) => `${(i / (sparkPoints.length - 1)) * 100},${toY(v)}`).join(" ");
      return (
        <div className="w-[280px] p-5 rounded-xl border border-border bg-background shadow-sm space-y-3">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-full bg-blue-100 flex items-center justify-center font-bold text-blue-600 text-sm">U</div>
            <div>
              <div className="font-semibold">USDC</div>
              <div className="text-xs text-muted-foreground">USD Coin · Ethereum</div>
            </div>
            <div className="ml-auto text-right">
              <div className="text-sm font-bold">$250,000</div>
              <div className="text-xs text-emerald-600">+0.01%</div>
            </div>
          </div>
          <svg viewBox="0 0 100 40" className="w-full h-10" preserveAspectRatio="none">
            <polyline points={pts} fill="none" stroke="hsl(220 20% 25%)" strokeWidth="1.5" />
          </svg>
          <div className="text-xs text-muted-foreground font-mono truncate">Contract: 0xa0b8...6eb8</div>
        </div>
      );
    },
  },
  {
    id: "token-card",
    name: "Token Card",
    category: "Assets",
    description: "ERC-20 token statistics card. Shows supply, circulation, market cap, holder count, and token standard.",
    usage: [
      "Circulating supply should update from live on-chain data.",
      "Market cap = circulating supply × current price.",
      "Link token name to its contract in the explorer.",
      "Use in token governance and analytics dashboards.",
    ],
    code: `<TokenCard
  name="FLEXBLOK Token"
  symbol="FLX"
  totalSupply={100000000}
  circulating={42500000}
  marketCap={8500000}
  holders={3241}
  standard="ERC-20"
  contract="0xflx1...2345"
/>`,
    preview: () => (
      <div className="w-[280px] p-5 rounded-xl border border-border bg-background shadow-sm space-y-4">
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 rounded-full bg-primary/10 flex items-center justify-center font-bold text-primary">F</div>
          <div>
            <div className="font-semibold">FLEXBLOK Token</div>
            <div className="flex items-center gap-1.5 mt-0.5">
              <span className="text-xs text-muted-foreground">FLX</span>
              <Badge variant="outline" className="text-[10px] py-0 px-1.5">ERC-20</Badge>
            </div>
          </div>
        </div>
        <div className="grid grid-cols-2 gap-y-3 text-sm">
          {[
            { label: "Total Supply", value: "100M FLX" },
            { label: "Circulating", value: "42.5M FLX" },
            { label: "Market Cap", value: "$8.5M" },
            { label: "Holders", value: "3,241" },
          ].map(stat => (
            <div key={stat.label}>
              <div className="text-muted-foreground text-xs">{stat.label}</div>
              <div className="font-semibold">{stat.value}</div>
            </div>
          ))}
        </div>
        <div className="text-[10px] font-mono text-muted-foreground pt-2 border-t border-border truncate">0xflx1234...5678</div>
      </div>
    ),
  },
  {
    id: "nft-card",
    name: "NFT Card",
    category: "Assets",
    description: "Digital collectible card with image, collection info, rarity rank, last sale price, and attribute traits.",
    usage: [
      "Use lazy loading for NFT images — IPFS can be slow.",
      "Rarity rank should link to the collection's rarity source.",
      "Attribute chips should show trait type and value.",
      "Use in marketplace listings, portfolio views, and collection browsers.",
    ],
    code: `<NFTCard
  name="FLEXBLOK Genesis #0042"
  collection="FLEXBLOK Originals"
  tokenId={42}
  standard="ERC-721"
  owner="0x1a2b...3c4d"
  lastSale="2.5 ETH"
  rarityRank={142}
  totalSupply={10000}
  traits={[{ type: "Background", value: "Void" }, { type: "Eyes", value: "Sapphire" }, { type: "Frame", value: "Gold" }]}
/>`,
    preview: () => (
      <div className="w-[220px] rounded-xl border border-border bg-background shadow-sm overflow-hidden">
        <div className="h-44 bg-gradient-to-br from-primary/20 via-primary/10 to-background relative flex items-center justify-center">
          <div className="absolute inset-0 opacity-10" style={{ backgroundImage: "linear-gradient(rgba(0,0,0,.3) 1px,transparent 1px),linear-gradient(90deg,rgba(0,0,0,.3) 1px,transparent 1px)", backgroundSize: "20px 20px" }} />
          <div className="text-4xl font-black text-primary/30 select-none">#42</div>
          <div className="absolute top-2 right-2 bg-background/80 backdrop-blur-sm rounded-full px-2 py-0.5 text-[10px] font-bold text-foreground">#142 / 10K</div>
        </div>
        <div className="p-3 space-y-2">
          <div>
            <div className="font-semibold text-sm">FLEXBLOK Genesis #0042</div>
            <div className="text-xs text-muted-foreground">FLEXBLOK Originals · ERC-721</div>
          </div>
          <div className="flex flex-wrap gap-1">
            {[["Background","Void"],["Eyes","Sapphire"],["Frame","Gold"]].map(([t,v]) => (
              <span key={t} className="px-1.5 py-0.5 rounded bg-muted text-[9px] font-medium border border-border">{t}: {v}</span>
            ))}
          </div>
          <div className="flex justify-between items-center pt-1 border-t border-border">
            <span className="text-xs text-muted-foreground">Last sale</span>
            <span className="text-sm font-bold">2.5 ETH</span>
          </div>
        </div>
      </div>
    ),
  },
  {
    id: "permission-matrix",
    name: "Permission Matrix",
    category: "Governance",
    description: "Roles × permissions table showing which RBAC roles have which capabilities. Central governance primitive for access control configuration.",
    usage: [
      "Render from live RBAC data — never hardcode permissions.",
      "Use partial indicator for conditional grants (e.g., own-records-only).",
      "Clicking a cell opens a permission detail drawer.",
      "Use in admin and settings panels.",
    ],
    code: `<PermissionMatrix
  roles={["Admin", "Reviewer", "Auditor", "Viewer"]}
  permissions={["Create", "Read", "Update", "Delete", "Approve", "Export"]}
  grants={matrixData}
/>`,
    preview: () => {
      const roles = ["Admin", "Reviewer", "Auditor", "Viewer"];
      const perms = ["Create", "Read", "Update", "Delete", "Approve", "Export"];
      const matrix: Record<string, Record<string, "yes"|"no"|"partial">> = {
        Admin: { Create:"yes", Read:"yes", Update:"yes", Delete:"yes", Approve:"yes", Export:"yes" },
        Reviewer: { Create:"no", Read:"yes", Update:"partial", Delete:"no", Approve:"yes", Export:"partial" },
        Auditor: { Create:"no", Read:"yes", Update:"no", Delete:"no", Approve:"no", Export:"yes" },
        Viewer: { Create:"no", Read:"yes", Update:"no", Delete:"no", Approve:"no", Export:"no" },
      };
      return (
        <div className="w-[360px] overflow-auto rounded-xl border border-border bg-background">
          <table className="w-full text-xs">
            <thead>
              <tr className="border-b border-border bg-muted/50">
                <th className="py-2 px-3 text-left font-semibold text-muted-foreground">Role</th>
                {perms.map(p => <th key={p} className="py-2 px-2 font-semibold text-muted-foreground text-center">{p}</th>)}
              </tr>
            </thead>
            <tbody>
              {roles.map(role => (
                <tr key={role} className="border-b border-border last:border-0 hover:bg-muted/30">
                  <td className="py-2.5 px-3 font-medium">{role}</td>
                  {perms.map(perm => {
                    const v = matrix[role][perm];
                    return (
                      <td key={perm} className="py-2.5 px-2 text-center">
                        {v === "yes" ? <CheckCircle2 className="w-4 h-4 text-emerald-500 mx-auto" /> :
                         v === "partial" ? <div className="w-3 h-3 rounded-full bg-amber-400 mx-auto" /> :
                         <div className="w-3 h-0.5 bg-border mx-auto rounded" />}
                      </td>
                    );
                  })}
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      );
    },
  },
  {
    id: "approval-flow",
    name: "Approval Flow",
    category: "Governance",
    description: "Multi-step approval workflow with actor avatars, status indicators, and inline action buttons on the active step. Used for document sign-off and governance votes.",
    usage: [
      "Completed steps are immutable — link to the on-chain event.",
      "In-progress step shows the assigned approver's profile.",
      "Approve / Reject actions require a confirmation dialog.",
      "Notify the next approver automatically on step completion.",
    ],
    code: `<ApprovalFlow steps={[
  { label: "Submitted", actor: "Sarah Mitchell", role: "Submitter", date: "Jun 28", done: true },
  { label: "Legal Review", actor: "James Okonkwo", role: "Legal", date: "Jun 29", current: true },
  { label: "Compliance Sign-off", pending: true },
  { label: "Final Authorization", pending: true },
]} />`,
    preview: () => {
      const steps = [
        { label: "Submitted", actor: "SM", name: "Sarah Mitchell", role: "Submitter", date: "Jun 28", done: true },
        { label: "Legal Review", actor: "JO", name: "James Okonkwo", role: "Legal", date: "Jun 29", current: true },
        { label: "Compliance Sign-off", pending: true },
        { label: "Final Authorization", pending: true },
      ];
      return (
        <div className="w-[300px] space-y-0">
          {steps.map((s, i) => (
            <div key={i} className="flex gap-3">
              <div className="flex flex-col items-center pt-0.5">
                {s.done ? (
                  <div className="w-8 h-8 rounded-full bg-emerald-500 flex items-center justify-center shrink-0"><CheckCircle2 className="w-4 h-4 text-white" /></div>
                ) : s.current ? (
                  <Avatar className="w-8 h-8 shrink-0 border-2 border-primary"><AvatarFallback className="bg-primary/10 text-primary text-xs font-bold">{s.actor}</AvatarFallback></Avatar>
                ) : (
                  <div className="w-8 h-8 rounded-full border-2 border-dashed border-border flex items-center justify-center shrink-0"><span className="text-xs text-muted-foreground">{i+1}</span></div>
                )}
                {i < steps.length - 1 && <div className="w-px h-8 bg-border my-1" />}
              </div>
              <div className={`pb-5 flex-1 min-w-0 ${s.pending ? "opacity-40" : ""}`}>
                <div className="flex items-center justify-between">
                  <div>
                    <div className="text-sm font-medium">{s.label}</div>
                    {!s.pending && <div className="text-xs text-muted-foreground">{s.name} · {s.role} · {s.date}</div>}
                  </div>
                  {s.done && <span className="text-[10px] text-emerald-600 font-medium">Approved</span>}
                </div>
                {s.current && (
                  <div className="flex gap-2 mt-2">
                    <Button size="sm" className="h-7 text-xs px-3">Approve</Button>
                    <Button size="sm" variant="outline" className="h-7 text-xs px-3 text-red-600 border-red-200 hover:bg-red-50">Reject</Button>
                  </div>
                )}
              </div>
            </div>
          ))}
        </div>
      );
    },
  },
  {
    id: "org-hierarchy",
    name: "Organization Hierarchy",
    category: "Governance",
    description: "Visual org tree showing parent-subsidiary relationships on-chain. Used in network maps and governance structure views.",
    usage: [
      "Data sourced from on-chain organization registry.",
      "Collapsed nodes expand on click to show subsidiaries.",
      "Show member count and type for each node.",
      "Use in governance, org management, and network explorer screens.",
    ],
    code: `<OrgHierarchy root={{
  name: "FLEXBLOK Inc",
  type: "Parent",
  children: [
    { name: "Meridian Capital", children: [{ name: "Meridian EU" }, { name: "Meridian APAC" }] },
    { name: "TechVault DAO", children: [{ name: "Protocol Labs" }] },
  ]
}} />`,
    preview: () => (
      <div className="w-[320px] text-xs space-y-2">
        <div className="flex items-center gap-2 p-2.5 rounded-lg border border-primary/30 bg-primary/5">
          <Building2 className="w-4 h-4 text-primary shrink-0" />
          <span className="font-semibold text-primary">FLEXBLOK Inc</span>
          <Badge variant="outline" className="text-[9px] py-0 px-1 ml-auto">Parent</Badge>
        </div>
        <div className="ml-4 space-y-2">
          {[
            { name: "Meridian Capital", children: ["Meridian EU", "Meridian APAC"] },
            { name: "TechVault DAO", children: ["Protocol Labs"] },
          ].map(org => (
            <div key={org.name}>
              <div className="flex items-center gap-2 p-2.5 rounded-lg border border-border bg-muted/40 relative">
                <div className="absolute -left-4 top-1/2 w-4 h-px bg-border" />
                <Globe className="w-3.5 h-3.5 text-muted-foreground shrink-0" />
                <span className="font-medium">{org.name}</span>
                <Badge variant="outline" className="text-[9px] py-0 px-1 ml-auto">Subsidiary</Badge>
              </div>
              <div className="ml-4 mt-1.5 space-y-1.5">
                {org.children.map(child => (
                  <div key={child} className="flex items-center gap-2 p-2 rounded-lg border border-border bg-background relative">
                    <div className="absolute -left-4 top-1/2 w-4 h-px bg-border" />
                    <User className="w-3 h-3 text-muted-foreground shrink-0" />
                    <span>{child}</span>
                  </div>
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>
    ),
  },
  {
    id: "chain-health",
    name: "Chain Health",
    category: "Network",
    description: "Combined chain health and consensus status panel. Shows TPS, block time, finality, validator set, and current epoch. The network's vital signs at a glance.",
    usage: [
      "Refresh every 6 seconds — one block ahead of block time.",
      "Alert when TPS drops below 20% of baseline.",
      "Validator count shows active/total — alert on significant drops.",
      "Use in network operations centers and infrastructure dashboards.",
    ],
    code: `<ChainHealth
  tps={1247}
  blockTime={12.4}
  finality="~3 min"
  validators={{ active: 512, total: 512 }}
  consensus="Proof of Authority"
  epoch={1492}
  lastFinalized={19241800}
/>`,
    preview: () => (
      <div className="w-[340px] grid grid-cols-2 gap-3">
        <div className="col-span-2 p-4 rounded-xl border border-border bg-background">
          <div className="flex items-center justify-between mb-3">
            <span className="text-xs font-semibold text-muted-foreground uppercase tracking-wider">Chain Health</span>
            <div className="flex items-center gap-1.5"><div className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse" /><span className="text-xs text-emerald-600 font-medium">Healthy</span></div>
          </div>
          <div className="grid grid-cols-3 gap-3 text-center">
            {[{label:"TPS",value:"1,247"},{label:"Block Time",value:"12.4s"},{label:"Finality",value:"~3 min"}].map(m => (
              <div key={m.label}><div className="text-xl font-bold">{m.value}</div><div className="text-[10px] text-muted-foreground">{m.label}</div></div>
            ))}
          </div>
        </div>
        <div className="p-3 rounded-xl border border-border bg-background space-y-2">
          <div className="text-[10px] uppercase tracking-wider text-muted-foreground font-semibold">Validators</div>
          <div className="text-2xl font-bold">512<span className="text-sm text-muted-foreground font-normal">/512</span></div>
          <Progress value={100} className="h-1.5" />
          <div className="text-[10px] text-muted-foreground">Proof of Authority</div>
        </div>
        <div className="p-3 rounded-xl border border-border bg-background space-y-2">
          <div className="text-[10px] uppercase tracking-wider text-muted-foreground font-semibold">Consensus</div>
          <div className="text-sm font-semibold">Epoch #1,492</div>
          <div className="text-[10px] text-muted-foreground space-y-0.5">
            <div>Last finalized: #19,241,800</div>
            <div>Next validator: 0xab12...cd</div>
          </div>
        </div>
      </div>
    ),
  },
];

function Thumbnail({ component }: { component: ComponentDef }) {
  return (
    <div
      className="relative h-48 w-full overflow-hidden flex items-center justify-center pointer-events-none"
      style={{
        background: "hsl(var(--muted) / 0.35)",
        backgroundImage: "radial-gradient(circle, hsl(var(--border) / 0.4) 1px, transparent 1px)",
        backgroundSize: "18px 18px",
      }}
    >
      <div style={{ transform: "scale(0.52)", transformOrigin: "center center" }}>
        {component.preview()}
      </div>
    </div>
  );
}

function DetailView({ component, onBack }: { component: ComponentDef; onBack: () => void }) {
  return (
    <motion.div
      initial={{ opacity: 0, x: 16 }}
      animate={{ opacity: 1, x: 0 }}
      exit={{ opacity: 0 }}
      transition={{ duration: 0.25, ease: "easeOut" }}
      className="space-y-8"
    >
      <div className="flex items-center gap-3">
        <button
          onClick={onBack}
          className="flex items-center gap-1.5 text-[13px] text-muted-foreground hover:text-foreground transition-colors"
          data-testid="button-back"
        >
          <ChevronLeft className="w-4 h-4" /> All Components
        </button>
        <span className="text-border/60">·</span>
        <span
          className={`text-[10px] px-2 py-0.5 rounded-full border font-semibold tracking-wide ${CATEGORY_COLORS[component.category]}`}
        >
          {component.category}
        </span>
      </div>

      <div>
        <h1 className="text-[1.75rem] font-semibold tracking-[-0.025em] text-foreground">{component.name}</h1>
        <p className="text-[14px] text-muted-foreground mt-2 max-w-xl leading-[1.75]">{component.description}</p>
      </div>

      <Tabs defaultValue="preview">
        <TabsList className="mb-6">
          <TabsTrigger value="preview">Preview</TabsTrigger>
          <TabsTrigger value="code">Code</TabsTrigger>
          <TabsTrigger value="usage">Usage</TabsTrigger>
        </TabsList>
        <TabsContent value="preview">
          <div
            className="rounded-[14px] border border-border/60 flex items-center justify-center min-h-[320px] p-12"
            style={{
              background: "hsl(var(--muted) / 0.25)",
              backgroundImage: "radial-gradient(circle, hsl(var(--border) / 0.4) 1px, transparent 1px)",
              backgroundSize: "20px 20px",
            }}
          >
            {component.preview()}
          </div>
        </TabsContent>
        <TabsContent value="code">
          <div className="rounded-[14px] border border-border/60 bg-[hsl(228_10%_8%)] overflow-hidden shadow-card">
            <div className="flex items-center justify-between px-5 py-3 border-b border-white/[0.06]">
              <span className="text-[11px] font-mono text-white/40">{component.id}.tsx</span>
              <span className="text-[11px] font-mono text-white/30">TypeScript</span>
            </div>
            <pre className="text-[12px] font-mono text-white/70 p-5 overflow-auto leading-relaxed max-h-[400px]">
              {component.code}
            </pre>
          </div>
        </TabsContent>
        <TabsContent value="usage">
          <div className="rounded-[14px] border border-border/60 bg-card shadow-card p-6">
            <p className="text-[11px] font-semibold uppercase tracking-widest text-muted-foreground/50 mb-5">Usage Guidelines</p>
            <ul className="space-y-4">
              {component.usage.map((point, i) => (
                <li key={i} className="flex items-start gap-3 text-[13px]">
                  <span className="w-5 h-5 rounded-full bg-primary/8 border border-primary/15 text-primary flex items-center justify-center text-[10px] font-bold flex-shrink-0 mt-0.5">{i + 1}</span>
                  <span className="text-muted-foreground leading-[1.75]">{point}</span>
                </li>
              ))}
            </ul>
          </div>
        </TabsContent>
      </Tabs>
    </motion.div>
  );
}

function GridView({ onSelect }: { onSelect: (id: string) => void }) {
  const categories = Array.from(new Set(COMPONENTS.map(c => c.category)));
  return (
    <motion.div
      initial={{ opacity: 0, y: 10 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0 }}
      transition={{ duration: 0.25, ease: "easeOut" }}
      className="space-y-14"
    >
      <header>
        <p className="text-[11px] font-semibold tracking-widest uppercase text-muted-foreground/50 mb-4">Blockchain Components</p>
        <h1 className="text-[2rem] font-semibold tracking-[-0.025em] text-foreground mb-3">
          Enterprise Web3 UI primitives.
        </h1>
        <p className="text-[1.05rem] text-muted-foreground leading-[1.75] max-w-2xl">
          A library of production-grade blockchain interface components built for identity, documents, transactions, governance, and more.
        </p>
        <div className="flex flex-wrap gap-2 mt-6">
          {categories.map((cat) => (
            <span
              key={cat}
              className={`text-[11px] px-2.5 py-1 rounded-full border font-medium ${CATEGORY_COLORS[cat]}`}
            >
              <span
                className="inline-block w-1.5 h-1.5 rounded-full mr-1.5 align-middle"
                style={{ backgroundColor: CATEGORY_DOT[cat] }}
              />
              {cat} · {COMPONENTS.filter(c => c.category === cat).length}
            </span>
          ))}
        </div>
      </header>

      {categories.map(category => (
        <section key={category} className="space-y-5">
          <div className="flex items-center gap-3">
            <span
              className="w-2.5 h-2.5 rounded-full flex-shrink-0"
              style={{ backgroundColor: CATEGORY_DOT[category] }}
            />
            <p className="text-[12px] font-semibold tracking-widest uppercase text-foreground/60">{category}</p>
            <div className="flex-1 h-px bg-border/50" />
            <span className="text-[11px] text-muted-foreground/50">{COMPONENTS.filter(c => c.category === category).length} components</span>
          </div>
          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4">
            {COMPONENTS.filter(c => c.category === category).map((component, i) => (
              <motion.div
                key={component.id}
                data-testid={`card-${component.id}`}
                role="button"
                tabIndex={0}
                aria-label={`View ${component.name} component`}
                onClick={() => onSelect(component.id)}
                onKeyDown={(e) => (e.key === "Enter" || e.key === " ") && onSelect(component.id)}
                initial={{ opacity: 0, y: 8 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.2, delay: i * 0.04, ease: "easeOut" }}
                className="group cursor-pointer rounded-[14px] border border-border/60 bg-card overflow-hidden"
                style={{ boxShadow: "var(--shadow-card)", transition: "box-shadow 180ms ease, transform 180ms ease, border-color 180ms ease" }}
                onMouseEnter={(e) => {
                  const el = e.currentTarget as HTMLElement;
                  el.style.boxShadow = "var(--shadow-card-hover)";
                  el.style.transform = "translateY(-2px)";
                  el.style.borderColor = `${CATEGORY_DOT[category]}4D`;
                }}
                onMouseLeave={(e) => {
                  const el = e.currentTarget as HTMLElement;
                  el.style.boxShadow = "var(--shadow-card)";
                  el.style.transform = "translateY(0)";
                  el.style.borderColor = "";
                }}
              >
                <Thumbnail component={component} />
                <div className="p-4 border-t border-border/50">
                  <p className="text-[13px] font-semibold text-foreground group-hover:text-primary transition-colors">{component.name}</p>
                  <p className="text-[11px] text-muted-foreground/70 mt-0.5 line-clamp-1">{component.description.split(".")[0]}</p>
                </div>
              </motion.div>
            ))}
          </div>
        </section>
      ))}
    </motion.div>
  );
}

export function BlockchainComponents() {
  const [selectedId, setSelectedId] = useState<string | null>(null);
  const selected = COMPONENTS.find(c => c.id === selectedId) ?? null;
  const handleBack = useCallback(() => setSelectedId(null), []);

  return (
    <div className="px-10 py-14 md:px-16 md:py-20 max-w-6xl mx-auto">
      <AnimatePresence mode="wait">
        {selected ? (
          <DetailView key="detail" component={selected} onBack={handleBack} />
        ) : (
          <GridView key="grid" onSelect={setSelectedId} />
        )}
      </AnimatePresence>
    </div>
  );
}
