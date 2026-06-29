import React, { useState } from "react";
import { motion } from "framer-motion";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Avatar, AvatarFallback } from "@/components/ui/avatar";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import { Input } from "@/components/ui/input";
import { Progress } from "@/components/ui/progress";
import {
  FileText, Clock, Search, Download, Share,
  CheckCircle2, Filter,
  Bell, ChevronRight, Layers, Shield,
} from "lucide-react";
import { XAxis, YAxis, Tooltip, ResponsiveContainer, AreaChart, Area } from "recharts";
import { cn } from "@/lib/utils";

const activityData = [
  { day: "Mon", docs: 42, txns: 14 },
  { day: "Tue", docs: 68, txns: 31 },
  { day: "Wed", docs: 55, txns: 22 },
  { day: "Thu", docs: 91, txns: 47 },
  { day: "Fri", docs: 74, txns: 38 },
  { day: "Sat", docs: 38, txns: 19 },
  { day: "Sun", docs: 63, txns: 29 },
];

function Sparkline({ data, color = "hsl(220 20% 25%)" }: { data: number[]; color?: string }) {
  const max = Math.max(...data), min = Math.min(...data);
  const pts = data.map((v, i) => `${(i / (data.length - 1)) * 100},${40 - ((v - min) / (max - min || 1)) * 36}`).join(" ");
  return (
    <svg viewBox="0 0 100 40" className="w-16 h-6" preserveAspectRatio="none">
      <polyline points={pts} fill="none" stroke={color} strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}

function PatternFrame({ title, badge, children }: { title: string; badge?: string; children: React.ReactNode }) {
  return (
    <section className="space-y-4">
      <div className="flex items-center gap-3">
        <p className="text-[11px] font-semibold tracking-widest uppercase text-muted-foreground/50">{title}</p>
        {badge && <span className="text-[10px] px-2 py-0.5 rounded-full border border-border/60 text-muted-foreground/60 bg-muted/40">{badge}</span>}
      </div>
      <div className="rounded-2xl border border-border/60 bg-card overflow-hidden shadow-float">
        {children}
      </div>
    </section>
  );
}

/* ──────────────────────────────────────────────────────────── */
/* Pattern 1: Dashboard                                        */
/* ──────────────────────────────────────────────────────────── */
function DashboardPattern() {
  const stats = [
    { label: "Total Documents", value: "1,247", trend: +12, icon: FileText, spark: [38, 45, 42, 58, 61, 74, 80] },
    { label: "Pending Approvals", value: "23", trend: -5, icon: Clock, spark: [30, 34, 29, 24, 26, 23, 23] },
    { label: "Verified Identities", value: "891", trend: +8, icon: Shield, spark: [600, 660, 720, 740, 810, 855, 891] },
    { label: "Active Contracts", value: "14", trend: 0, icon: Layers, spark: [14, 13, 15, 14, 14, 13, 14] },
  ];

  return (
    <div>
      {/* App top bar */}
      <div className="h-11 border-b border-border/60 bg-background/80 backdrop-blur-sm flex items-center justify-between px-6">
        <div className="flex items-center gap-6">
          <div className="flex items-center gap-2">
            <div className="w-5 h-5 bg-primary rounded-[4px] flex items-center justify-center"><div className="w-1.5 h-1.5 bg-primary-foreground rounded-[1px]" /></div>
            <span className="text-[12px] font-semibold tracking-tight">FLEXBLOK</span>
          </div>
          <nav className="hidden md:flex items-center gap-4">
            {["Overview", "Documents", "Identities", "Transactions", "Settings"].map((item, i) => (
              <button key={item} className={cn("text-[12px] transition-colors", i === 0 ? "text-foreground font-medium" : "text-muted-foreground hover:text-foreground")}>{item}</button>
            ))}
          </nav>
        </div>
        <div className="flex items-center gap-2">
          <button className="w-7 h-7 flex items-center justify-center rounded-lg hover:bg-muted text-muted-foreground"><Bell className="w-3.5 h-3.5" /></button>
          <Avatar className="w-7 h-7 border border-border"><AvatarFallback className="bg-primary/10 text-primary text-[10px] font-semibold">SM</AvatarFallback></Avatar>
        </div>
      </div>

      {/* Main content */}
      <div className="p-7 space-y-7">
        {/* Greeting */}
        <div className="flex items-end justify-between">
          <div>
            <h2 className="text-[1.4rem] font-semibold tracking-tight text-foreground">Good morning, Sarah.</h2>
            <p className="text-[13px] text-muted-foreground mt-0.5">Here's your network overview for Monday, Jun 29.</p>
          </div>
          <Button size="sm" className="text-xs h-8">Generate Report</Button>
        </div>

        {/* Stat cards */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-3">
          {stats.map((s) => (
            <div key={s.label} className="p-4 rounded-[14px] border border-border/60 bg-card shadow-card space-y-3">
              <div className="flex items-center justify-between">
                <p className="text-[11px] font-medium text-muted-foreground">{s.label}</p>
                <s.icon className="w-3.5 h-3.5 text-muted-foreground/40" />
              </div>
              <div className="flex items-end justify-between">
                <div>
                  <p className="text-[1.4rem] font-semibold tracking-tight text-foreground">{s.value}</p>
                  <p className={cn("text-[11px] font-medium mt-0.5", s.trend > 0 ? "text-emerald-600" : s.trend < 0 ? "text-red-500" : "text-muted-foreground")}>
                    {s.trend > 0 ? "+" : ""}{s.trend}% <span className="text-muted-foreground font-normal">vs last week</span>
                  </p>
                </div>
                <Sparkline data={s.spark} color={s.trend >= 0 ? "hsl(142 71% 45%)" : "hsl(0 84% 60%)"} />
              </div>
            </div>
          ))}
        </div>

        {/* Chart */}
        <div className="p-5 rounded-[14px] border border-border/60 bg-card shadow-card">
          <div className="flex items-center justify-between mb-5">
            <div>
              <p className="text-[13px] font-semibold text-foreground">Document Activity</p>
              <p className="text-[11px] text-muted-foreground mt-0.5">Last 7 days</p>
            </div>
            <div className="flex items-center gap-4 text-[11px] text-muted-foreground">
              <span className="flex items-center gap-1.5"><span className="w-3 h-0.5 bg-primary rounded inline-block" />Documents</span>
              <span className="flex items-center gap-1.5"><span className="w-3 h-0.5 bg-emerald-500 rounded inline-block" />Transactions</span>
            </div>
          </div>
          <ResponsiveContainer width="100%" height={160}>
            <AreaChart data={activityData}>
              <defs>
                <linearGradient id="docsGrad" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="0%" stopColor="hsl(220 20% 25%)" stopOpacity={0.12} />
                  <stop offset="100%" stopColor="hsl(220 20% 25%)" stopOpacity={0} />
                </linearGradient>
                <linearGradient id="txnsGrad" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="0%" stopColor="hsl(142 71% 45%)" stopOpacity={0.10} />
                  <stop offset="100%" stopColor="hsl(142 71% 45%)" stopOpacity={0} />
                </linearGradient>
              </defs>
              <XAxis dataKey="day" tick={{ fontSize: 11, fill: "hsl(220 8% 48%)" }} axisLine={false} tickLine={false} />
              <YAxis tick={{ fontSize: 11, fill: "hsl(220 8% 48%)" }} axisLine={false} tickLine={false} width={28} />
              <Tooltip contentStyle={{ borderRadius: 10, border: "1px solid hsl(30 12% 88%)", fontSize: 12, boxShadow: "var(--shadow-float)" }} />
              <Area type="monotone" dataKey="docs" stroke="hsl(220 20% 25%)" strokeWidth={1.5} fill="url(#docsGrad)" dot={false} />
              <Area type="monotone" dataKey="txns" stroke="hsl(142 71% 45%)" strokeWidth={1.5} fill="url(#txnsGrad)" dot={false} />
            </AreaChart>
          </ResponsiveContainer>
        </div>

        {/* Recent activity */}
        <div>
          <p className="text-[12px] font-semibold text-foreground mb-3">Recent Activity</p>
          <div className="rounded-[12px] border border-border/60 overflow-hidden">
            <Table>
              <TableHeader>
                <TableRow className="bg-muted/20 hover:bg-muted/20">
                  <TableHead className="text-[11px] font-semibold text-muted-foreground h-9">Event</TableHead>
                  <TableHead className="text-[11px] font-semibold text-muted-foreground h-9">Actor</TableHead>
                  <TableHead className="text-[11px] font-semibold text-muted-foreground h-9">Time</TableHead>
                  <TableHead className="text-[11px] font-semibold text-muted-foreground h-9">Status</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {[
                  { event: "Document Uploaded", actor: "James Okonkwo", time: "2m ago", status: "Verified" },
                  { event: "Identity Verified", actor: "Sarah Mitchell", time: "14m ago", status: "Confirmed" },
                  { event: "Contract Deployed", actor: "System", time: "1h ago", status: "Pending" },
                  { event: "Approval Requested", actor: "Leila Nasser", time: "3h ago", status: "Awaiting" },
                ].map((row) => (
                  <TableRow key={row.event + row.time} className="hover:bg-muted/10">
                    <TableCell className="text-[12px] font-medium py-3">{row.event}</TableCell>
                    <TableCell className="text-[12px] text-muted-foreground py-3">{row.actor}</TableCell>
                    <TableCell className="text-[11px] text-muted-foreground font-mono py-3">{row.time}</TableCell>
                    <TableCell className="py-3">
                      <Badge variant="outline" className={cn("text-[10px] h-5",
                        row.status === "Verified" || row.status === "Confirmed" ? "text-emerald-600 border-emerald-200 bg-emerald-50" :
                        row.status === "Pending" ? "text-amber-600 border-amber-200 bg-amber-50" : "text-muted-foreground"
                      )}>
                        {row.status}
                      </Badge>
                    </TableCell>
                  </TableRow>
                ))}
              </TableBody>
            </Table>
          </div>
        </div>
      </div>
    </div>
  );
}

/* ──────────────────────────────────────────────────────────── */
/* Pattern 2: Transaction Management                          */
/* ──────────────────────────────────────────────────────────── */
function TransactionPattern() {
  const [filter, setFilter] = useState("All");
  const txns = [
    { hash: "0x1a2b...3c4d", from: "0x9876...ef01", to: "0x1234...abcd", amount: "1,500 USDC", status: "Confirmed", age: "5m ago", gas: "0.0008 ETH" },
    { hash: "0x5e6f...7a8b", from: "0x5555...6666", to: "0x7777...8888", amount: "0.45 ETH", status: "Pending", age: "12m ago", gas: "0.0012 ETH" },
    { hash: "0x9c0d...1e2f", from: "0xaaaa...bbbb", to: "0xcccc...dddd", amount: "12,000 USDC", status: "Failed", age: "1h ago", gas: "0.0003 ETH" },
    { hash: "0x3b4c...5d6e", from: "0x1111...2222", to: "0x3333...4444", amount: "2.1 ETH", status: "Confirmed", age: "2h ago", gas: "0.0009 ETH" },
  ];

  return (
    <div>
      <div className="h-11 border-b border-border/60 bg-background/80 backdrop-blur-sm flex items-center justify-between px-6">
        <div className="flex items-center gap-2">
          <div className="w-5 h-5 bg-primary rounded-[4px] flex items-center justify-center"><div className="w-1.5 h-1.5 bg-primary-foreground rounded-[1px]" /></div>
          <span className="text-[12px] font-semibold tracking-tight">FLEXBLOK</span>
          <ChevronRight className="w-3.5 h-3.5 text-muted-foreground/40 mx-1" />
          <span className="text-[12px] text-muted-foreground">Transactions</span>
        </div>
        <div className="flex items-center gap-2">
          <Button size="sm" variant="outline" className="h-7 text-xs gap-1.5"><Download className="w-3 h-3" />Export</Button>
          <Button size="sm" className="h-7 text-xs">New Transfer</Button>
        </div>
      </div>

      <div className="p-7 space-y-6">
        {/* Volume summary */}
        <div className="grid grid-cols-3 gap-3">
          {[
            { label: "Total Volume", value: "$284,930", sub: "Last 30 days" },
            { label: "Confirmed", value: "241", sub: "85.0% success rate" },
            { label: "Pending", value: "28", sub: "Estimated 4–12 min" },
          ].map((s) => (
            <div key={s.label} className="p-4 rounded-[12px] border border-border/60 bg-card shadow-card">
              <p className="text-[11px] text-muted-foreground mb-1">{s.label}</p>
              <p className="text-[1.2rem] font-semibold tracking-tight text-foreground">{s.value}</p>
              <p className="text-[11px] text-muted-foreground/60 mt-0.5">{s.sub}</p>
            </div>
          ))}
        </div>

        {/* Filters */}
        <div className="flex items-center gap-3 flex-wrap">
          <div className="relative flex-1 min-w-[180px] max-w-xs">
            <Search className="w-3.5 h-3.5 absolute left-3 top-1/2 -translate-y-1/2 text-muted-foreground/60" />
            <Input className="pl-9 h-8 text-xs" placeholder="Search by hash or address..." />
          </div>
          <div className="flex items-center gap-1 bg-muted/40 rounded-[8px] p-0.5 border border-border/40">
            {["All", "Confirmed", "Pending", "Failed"].map((f) => (
              <button key={f} onClick={() => setFilter(f)} className={cn("px-3 py-1 rounded-[6px] text-[11px] font-medium transition-all duration-150",
                filter === f ? "bg-card text-foreground shadow-card" : "text-muted-foreground hover:text-foreground"
              )}>{f}</button>
            ))}
          </div>
          <button className="h-8 px-3 flex items-center gap-1.5 text-[11px] text-muted-foreground border border-border/60 rounded-[8px] hover:bg-muted/40 transition-colors">
            <Filter className="w-3 h-3" />Filters
          </button>
        </div>

        {/* Table */}
        <div className="rounded-[12px] border border-border/60 overflow-hidden">
          <Table>
            <TableHeader>
              <TableRow className="bg-muted/20 hover:bg-muted/20">
                {["Tx Hash", "From", "To", "Amount", "Gas", "Status", "Age"].map((h) => (
                  <TableHead key={h} className="text-[11px] font-semibold text-muted-foreground h-9">{h}</TableHead>
                ))}
              </TableRow>
            </TableHeader>
            <TableBody>
              {txns.filter(tx => filter === "All" || tx.status === filter).map((tx) => (
                <TableRow key={tx.hash} className="hover:bg-muted/10 cursor-pointer">
                  <TableCell className="text-[11px] font-mono text-primary py-3">{tx.hash}</TableCell>
                  <TableCell className="text-[11px] font-mono text-muted-foreground py-3">{tx.from}</TableCell>
                  <TableCell className="text-[11px] font-mono text-muted-foreground py-3">{tx.to}</TableCell>
                  <TableCell className="text-[12px] font-semibold py-3">{tx.amount}</TableCell>
                  <TableCell className="text-[11px] font-mono text-muted-foreground/60 py-3">{tx.gas}</TableCell>
                  <TableCell className="py-3">
                    <Badge variant="outline" className={cn("text-[10px] h-5",
                      tx.status === "Confirmed" ? "text-emerald-600 border-emerald-200 bg-emerald-50" :
                      tx.status === "Pending" ? "text-amber-600 border-amber-200 bg-amber-50" :
                      "text-red-600 border-red-200 bg-red-50"
                    )}>{tx.status}</Badge>
                  </TableCell>
                  <TableCell className="text-[11px] text-muted-foreground/60 py-3">{tx.age}</TableCell>
                </TableRow>
              ))}
            </TableBody>
          </Table>
        </div>

        <div className="flex items-center justify-between text-[11px] text-muted-foreground">
          <span>Showing {txns.filter(tx => filter === "All" || tx.status === filter).length} of 284 transactions</span>
          <div className="flex gap-2">
            <Button variant="outline" size="sm" className="h-7 text-xs" disabled>Previous</Button>
            <Button variant="outline" size="sm" className="h-7 text-xs">Next</Button>
          </div>
        </div>
      </div>
    </div>
  );
}

/* ──────────────────────────────────────────────────────────── */
/* Pattern 3: Document Verification                           */
/* ──────────────────────────────────────────────────────────── */
function DocumentPattern() {
  const [selected, setSelected] = useState(0);
  const docs = [
    { name: "Q3 Audit Report 2024.pdf", date: "Jun 28, 2025", status: "Verified", size: "2.4 MB" },
    { name: "KYC Application — Mitchell.pdf", date: "Jun 25, 2025", status: "Verified", size: "1.1 MB" },
    { name: "Smart Contract Audit.pdf", date: "Jun 20, 2025", status: "Pending", size: "3.8 MB" },
    { name: "ESG Report Q2 2025.pdf", date: "Jun 15, 2025", status: "Verified", size: "5.2 MB" },
    { name: "Partnership Agreement.pdf", date: "Jun 10, 2025", status: "Pending", size: "0.9 MB" },
  ];

  return (
    <div className="flex h-[560px]">
      {/* Document list */}
      <div className="w-[42%] border-r border-border/60 flex flex-col">
        <div className="px-4 py-3 border-b border-border/40 flex items-center justify-between bg-muted/20">
          <p className="text-[12px] font-semibold text-foreground">Documents <span className="text-muted-foreground font-normal">({docs.length})</span></p>
          <div className="relative">
            <Search className="w-3 h-3 absolute left-2.5 top-1/2 -translate-y-1/2 text-muted-foreground/60" />
            <Input className="pl-7 h-7 text-[11px] w-32" placeholder="Filter..." />
          </div>
        </div>
        <div className="flex-1 overflow-y-auto divide-y divide-border/40">
          {docs.map((doc, i) => (
            <button
              key={doc.name}
              onClick={() => setSelected(i)}
              className={cn("w-full text-left p-4 flex gap-3 transition-colors duration-100", selected === i ? "bg-primary/5 border-l-2 border-l-primary" : "hover:bg-muted/30 border-l-2 border-l-transparent")}
            >
              <div className="w-9 h-9 rounded-[8px] bg-red-50 border border-red-100 flex items-center justify-center flex-shrink-0">
                <FileText className="w-4 h-4 text-red-500" />
              </div>
              <div className="flex-1 min-w-0">
                <p className="text-[12px] font-medium text-foreground truncate">{doc.name}</p>
                <div className="flex items-center gap-2 mt-1">
                  <span className="text-[10px] text-muted-foreground">{doc.date}</span>
                  <Badge variant="outline" className={cn("text-[9px] h-4 px-1.5",
                    doc.status === "Verified" ? "text-emerald-600 border-emerald-200 bg-emerald-50" : "text-amber-600 border-amber-200 bg-amber-50"
                  )}>{doc.status}</Badge>
                </div>
              </div>
            </button>
          ))}
        </div>
      </div>

      {/* Document detail */}
      <div className="flex-1 flex flex-col overflow-hidden">
        <div className="px-6 py-4 border-b border-border/40 bg-background/60">
          <div className="flex items-start justify-between gap-4">
            <div className="min-w-0">
              <p className="text-[14px] font-semibold text-foreground truncate">{docs[selected].name}</p>
              <p className="text-[11px] text-muted-foreground font-mono mt-0.5">{docs[selected].size} · SHA-256: 0x8f4b...9a12</p>
            </div>
            <div className="flex gap-2 flex-shrink-0">
              <Button variant="outline" size="sm" className="h-7 text-xs gap-1.5"><Download className="w-3 h-3" />Download</Button>
              <Button variant="outline" size="sm" className="h-7 text-xs gap-1.5"><Share className="w-3 h-3" />Share</Button>
            </div>
          </div>
        </div>

        <div className="flex-1 overflow-y-auto p-6">
          {/* Hash integrity panel */}
          <div className="p-4 rounded-[12px] bg-emerald-50 border border-emerald-200 flex items-center gap-3 mb-6">
            <CheckCircle2 className="w-5 h-5 text-emerald-600 flex-shrink-0" />
            <div>
              <p className="text-[12px] font-semibold text-emerald-800">Document integrity confirmed</p>
              <p className="text-[11px] text-emerald-700/70 font-mono mt-0.5">SHA-256 hash verified on Ethereum Mainnet · Block #19,241,882</p>
            </div>
          </div>

          {/* Verification timeline */}
          <p className="text-[11px] font-semibold uppercase tracking-widest text-muted-foreground/50 mb-5">Verification Timeline</p>
          <div className="space-y-0">
            {[
              { label: "Document uploaded", actor: "Sarah Mitchell", time: "Jun 28, 14:30", done: true },
              { label: "SHA-256 hash computed", actor: "System", time: "Jun 28, 14:30", done: true },
              { label: "Blockchain transaction broadcast", actor: "System", time: "Jun 28, 14:31", done: true },
              { label: "12/12 confirmations received", actor: "Ethereum Mainnet", time: "Jun 28, 14:35", done: true },
              { label: "Document certified as verified", actor: "FLEXBLOK Protocol", time: "Jun 28, 14:35", done: true },
            ].map((step, i, arr) => (
              <div key={i} className="flex gap-4">
                <div className="flex flex-col items-center">
                  <div className={cn("w-3 h-3 rounded-full mt-1 flex-shrink-0", step.done ? "bg-emerald-500 ring-4 ring-emerald-500/15" : "bg-border")} />
                  {i < arr.length - 1 && <div className="w-px flex-1 bg-border/60 my-1.5" />}
                </div>
                <div className={cn("pb-5 flex-1 min-w-0", !step.done && "opacity-40")}>
                  <p className="text-[12px] font-medium text-foreground">{step.label}</p>
                  <div className="flex items-center gap-2 mt-0.5">
                    <span className="text-[11px] text-muted-foreground">{step.actor}</span>
                    <span className="text-muted-foreground/40">·</span>
                    <span className="text-[11px] text-muted-foreground font-mono">{step.time}</span>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}

/* ──────────────────────────────────────────────────────────── */
/* Pattern 4: Settings                                        */
/* ──────────────────────────────────────────────────────────── */
function SettingsPattern() {
  return (
    <div className="flex h-[460px]">
      <div className="w-44 border-r border-border/60 bg-muted/20 py-4">
        {["General", "Security", "API Keys", "Team", "Billing", "Notifications"].map((item, i) => (
          <button key={item} className={cn("w-full text-left px-5 py-2 text-[12px] transition-colors", i === 1 ? "text-foreground font-semibold bg-background border-l-2 border-primary" : "text-muted-foreground hover:text-foreground border-l-2 border-transparent")}>{item}</button>
        ))}
      </div>
      <div className="flex-1 p-6 overflow-y-auto space-y-6">
        <div>
          <p className="text-[14px] font-semibold text-foreground mb-1">Security</p>
          <p className="text-[12px] text-muted-foreground">Manage authentication and access control for your organization.</p>
        </div>
        {[
          { label: "Two-factor authentication", desc: "Require 2FA for all team members", on: true },
          { label: "Session timeout", desc: "Automatically sign out after 8 hours of inactivity", on: true },
          { label: "API key rotation reminders", desc: "Send email reminders before keys expire", on: false },
          { label: "Audit log retention", desc: "Keep audit logs for 24 months (compliance mode)", on: true },
        ].map((s) => (
          <div key={s.label} className="flex items-center justify-between py-3 border-b border-border/40">
            <div>
              <p className="text-[12px] font-medium text-foreground">{s.label}</p>
              <p className="text-[11px] text-muted-foreground mt-0.5">{s.desc}</p>
            </div>
            <div className={cn("w-9 h-5 rounded-full transition-colors flex-shrink-0", s.on ? "bg-primary" : "bg-muted border border-border")}>
              <div className={cn("w-3.5 h-3.5 rounded-full bg-white shadow-sm mt-[3px] transition-transform", s.on ? "translate-x-4" : "translate-x-0.5")} />
            </div>
          </div>
        ))}
        <div className="pt-2 flex gap-2">
          <Button size="sm" className="text-xs h-8">Save changes</Button>
          <Button size="sm" variant="outline" className="text-xs h-8">Reset defaults</Button>
        </div>
      </div>
    </div>
  );
}

/* ──────────────────────────────────────────────────────────── */
/* Main export                                                 */
/* ──────────────────────────────────────────────────────────── */
export function Patterns() {
  return (
    <motion.div
      initial={{ opacity: 0, y: 10 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.35, ease: "easeOut" }}
      className="px-10 py-14 md:px-16 md:py-20 max-w-6xl mx-auto space-y-16"
    >
      <div className="mb-2">
        <p className="text-[11px] font-semibold tracking-widest uppercase text-muted-foreground/50 mb-4">Patterns</p>
        <h1 className="text-[2rem] font-semibold tracking-[-0.025em] text-foreground mb-3">Complete enterprise screen layouts.</h1>
        <p className="text-[1.05rem] text-muted-foreground leading-[1.75] max-w-xl">
          Art-directed compositions showing how components assemble into real product screens. Each pattern is a reference for a common FLEXBLOK use case.
        </p>
      </div>

      <PatternFrame title="Pattern 01" badge="Dashboard Overview">
        <DashboardPattern />
      </PatternFrame>

      <PatternFrame title="Pattern 02" badge="Transaction Management">
        <TransactionPattern />
      </PatternFrame>

      <PatternFrame title="Pattern 03" badge="Document Verification">
        <DocumentPattern />
      </PatternFrame>

      <PatternFrame title="Pattern 04" badge="Settings">
        <SettingsPattern />
      </PatternFrame>
    </motion.div>
  );
}
