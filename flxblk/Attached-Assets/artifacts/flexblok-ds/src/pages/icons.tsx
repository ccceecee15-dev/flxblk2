import { useState } from "react";
import { motion } from "framer-motion";
import {
  Home, ChevronRight, ChevronDown, ChevronLeft, ChevronUp,
  ArrowLeft, ArrowRight, ArrowUp, ArrowDown, Menu, X, Search,
  Filter, SortAsc, SortDesc, MoreHorizontal, MoreVertical, ExternalLink,
  Plus, Minus, Pencil, Trash2, Copy, Download, Upload, Share2,
  Send, Save, RefreshCw, RotateCcw, ZoomIn, ZoomOut,
  Check, CheckCircle, XCircle, AlertTriangle, AlertCircle, Info,
  Bell, BellOff, Clock, Timer,
  File, FileText, Folder, FolderOpen, FileCode, FilePlus, FileX,
  Database, Archive, Paperclip,
  Layout, Grid, List, Columns, Rows, Sidebar, Eye, EyeOff,
  Lock, Unlock, Key, Shield,
  BarChart2, LineChart, PieChart, TrendingUp, TrendingDown,
  Activity, Gauge, Table, Hash, Percent,
  User, Users, UserPlus, UserMinus, UserCheck, Globe,
  Building, Briefcase, Mail, Phone,
  Code, Terminal, Cpu, Server, Wifi, Cloud, CloudUpload,
  CloudDownload, Settings, Sliders, Wrench, Package,
  Layers, Link, Bookmark, Star, Heart, Flag, Tag,
  Calendar, MapPin, Navigation, Compass, Map,
  Image, Video, Music, Mic, Volume2, VolumeX,
  Sun, Moon, Zap, Award, Target, Crosshair,
  LogIn, LogOut, UserCircle, CreditCard, DollarSign,
  LayoutDashboard, PanelLeft, PanelRight, Maximize2, Minimize2,
} from "lucide-react";
import { Input } from "@/components/ui/input";
import { toast } from "sonner";

type IconEntry = { name: string; Icon: React.ElementType };
type Category = { label: string; icons: IconEntry[] };

const CATEGORIES: Category[] = [
  {
    label: "Navigation",
    icons: [
      { name: "Home", Icon: Home }, { name: "ChevronRight", Icon: ChevronRight },
      { name: "ChevronDown", Icon: ChevronDown }, { name: "ChevronLeft", Icon: ChevronLeft },
      { name: "ChevronUp", Icon: ChevronUp }, { name: "ArrowLeft", Icon: ArrowLeft },
      { name: "ArrowRight", Icon: ArrowRight }, { name: "ArrowUp", Icon: ArrowUp },
      { name: "ArrowDown", Icon: ArrowDown }, { name: "Menu", Icon: Menu },
      { name: "X", Icon: X }, { name: "Search", Icon: Search },
      { name: "Filter", Icon: Filter }, { name: "SortAsc", Icon: SortAsc },
      { name: "SortDesc", Icon: SortDesc }, { name: "MoreHorizontal", Icon: MoreHorizontal },
      { name: "MoreVertical", Icon: MoreVertical }, { name: "ExternalLink", Icon: ExternalLink },
    ],
  },
  {
    label: "Actions",
    icons: [
      { name: "Plus", Icon: Plus }, { name: "Minus", Icon: Minus },
      { name: "Pencil", Icon: Pencil }, { name: "Trash2", Icon: Trash2 },
      { name: "Copy", Icon: Copy }, { name: "Download", Icon: Download },
      { name: "Upload", Icon: Upload }, { name: "Share2", Icon: Share2 },
      { name: "Send", Icon: Send }, { name: "Save", Icon: Save },
      { name: "RefreshCw", Icon: RefreshCw }, { name: "RotateCcw", Icon: RotateCcw },
      { name: "ZoomIn", Icon: ZoomIn }, { name: "ZoomOut", Icon: ZoomOut },
      { name: "LogIn", Icon: LogIn }, { name: "LogOut", Icon: LogOut },
    ],
  },
  {
    label: "Status",
    icons: [
      { name: "Check", Icon: Check }, { name: "CheckCircle", Icon: CheckCircle },
      { name: "XCircle", Icon: XCircle }, { name: "AlertTriangle", Icon: AlertTriangle },
      { name: "AlertCircle", Icon: AlertCircle }, { name: "Info", Icon: Info },
      { name: "Bell", Icon: Bell }, { name: "BellOff", Icon: BellOff },
      { name: "Clock", Icon: Clock }, { name: "Timer", Icon: Timer },
      { name: "Zap", Icon: Zap }, { name: "Flag", Icon: Flag },
      { name: "Bookmark", Icon: Bookmark }, { name: "Star", Icon: Star },
      { name: "Target", Icon: Target }, { name: "Award", Icon: Award },
    ],
  },
  {
    label: "Files",
    icons: [
      { name: "File", Icon: File }, { name: "FileText", Icon: FileText },
      { name: "Folder", Icon: Folder }, { name: "FolderOpen", Icon: FolderOpen },
      { name: "FileCode", Icon: FileCode }, { name: "FilePlus", Icon: FilePlus },
      { name: "FileX", Icon: FileX }, { name: "Database", Icon: Database },
      { name: "Archive", Icon: Archive }, { name: "Paperclip", Icon: Paperclip },
      { name: "Image", Icon: Image }, { name: "Tag", Icon: Tag },
      { name: "Link", Icon: Link }, { name: "Layers", Icon: Layers },
    ],
  },
  {
    label: "UI",
    icons: [
      { name: "Layout", Icon: Layout }, { name: "Grid", Icon: Grid },
      { name: "List", Icon: List }, { name: "Columns", Icon: Columns },
      { name: "Rows", Icon: Rows }, { name: "Sidebar", Icon: Sidebar },
      { name: "Eye", Icon: Eye }, { name: "EyeOff", Icon: EyeOff },
      { name: "Lock", Icon: Lock }, { name: "Unlock", Icon: Unlock },
      { name: "Key", Icon: Key }, { name: "Shield", Icon: Shield },
      { name: "LayoutDashboard", Icon: LayoutDashboard }, { name: "PanelLeft", Icon: PanelLeft },
      { name: "PanelRight", Icon: PanelRight }, { name: "Maximize2", Icon: Maximize2 },
      { name: "Minimize2", Icon: Minimize2 }, { name: "Crosshair", Icon: Crosshair },
    ],
  },
  {
    label: "Data",
    icons: [
      { name: "BarChart2", Icon: BarChart2 }, { name: "LineChart", Icon: LineChart },
      { name: "PieChart", Icon: PieChart }, { name: "TrendingUp", Icon: TrendingUp },
      { name: "TrendingDown", Icon: TrendingDown }, { name: "Activity", Icon: Activity },
      { name: "Gauge", Icon: Gauge }, { name: "Table", Icon: Table },
      { name: "Hash", Icon: Hash }, { name: "Percent", Icon: Percent },
      { name: "DollarSign", Icon: DollarSign }, { name: "CreditCard", Icon: CreditCard },
      { name: "Sliders", Icon: Sliders },
    ],
  },
  {
    label: "People",
    icons: [
      { name: "User", Icon: User }, { name: "Users", Icon: Users },
      { name: "UserPlus", Icon: UserPlus }, { name: "UserMinus", Icon: UserMinus },
      { name: "UserCheck", Icon: UserCheck }, { name: "UserCircle", Icon: UserCircle },
      { name: "Globe", Icon: Globe }, { name: "Building", Icon: Building },
      { name: "Briefcase", Icon: Briefcase }, { name: "Mail", Icon: Mail },
      { name: "Phone", Icon: Phone }, { name: "MapPin", Icon: MapPin },
      { name: "Navigation", Icon: Navigation }, { name: "Compass", Icon: Compass },
      { name: "Map", Icon: Map },
    ],
  },
  {
    label: "Tech",
    icons: [
      { name: "Code", Icon: Code }, { name: "Terminal", Icon: Terminal },
      { name: "Cpu", Icon: Cpu }, { name: "Server", Icon: Server },
      { name: "Wifi", Icon: Wifi }, { name: "Cloud", Icon: Cloud },
      { name: "CloudUpload", Icon: CloudUpload }, { name: "CloudDownload", Icon: CloudDownload },
      { name: "Settings", Icon: Settings }, { name: "Wrench", Icon: Wrench },
      { name: "Package", Icon: Package }, { name: "Calendar", Icon: Calendar },
      { name: "Sun", Icon: Sun }, { name: "Moon", Icon: Moon },
      { name: "Video", Icon: Video }, { name: "Music", Icon: Music },
      { name: "Mic", Icon: Mic }, { name: "Volume2", Icon: Volume2 },
      { name: "VolumeX", Icon: VolumeX }, { name: "Heart", Icon: Heart },
    ],
  },
];

const ALL_ICONS: IconEntry[] = CATEGORIES.flatMap(c => c.icons);

const SIZES: { label: string; px: number; cls: string }[] = [
  { label: "SM", px: 16, cls: "w-4 h-4" },
  { label: "MD", px: 24, cls: "w-6 h-6" },
  { label: "LG", px: 32, cls: "w-8 h-8" },
];

const COLORS: { label: string; cls: string }[] = [
  { label: "Default", cls: "text-foreground" },
  { label: "Primary", cls: "text-primary" },
  { label: "Muted", cls: "text-muted-foreground" },
];

export function Icons() {
  const [search, setSearch] = useState("");
  const [activeCategory, setActiveCategory] = useState("All");
  const [sizeIndex, setSizeIndex] = useState(1);
  const [colorIndex, setColorIndex] = useState(0);

  const basePool = activeCategory === "All"
    ? ALL_ICONS
    : CATEGORIES.find(c => c.label === activeCategory)?.icons ?? [];

  const filtered = search.trim()
    ? ALL_ICONS.filter(e => e.name.toLowerCase().includes(search.toLowerCase()))
    : basePool;

  const iconCls = `${SIZES[sizeIndex].cls} ${COLORS[colorIndex].cls}`;

  const copy = (name: string) => {
    navigator.clipboard.writeText(`import { ${name} } from "lucide-react";`);
    toast.success(`Copied import for ${name}`);
  };

  return (
    <motion.div
      initial={{ opacity: 0, y: 10 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.4, ease: "easeOut" }}
      className="p-12 md:p-16 max-w-5xl mx-auto space-y-10"
    >
      <header className="space-y-3">
        <h1 className="text-4xl font-semibold tracking-tight">Icons</h1>
        <p className="text-lg text-muted-foreground max-w-2xl">
          The FLEXBLOK visual language in glyphs. Click any icon to copy its import.
        </p>
      </header>

      {/* Controls */}
      <div className="flex flex-col sm:flex-row gap-4 items-start sm:items-center">
        <Input
          data-testid="input-icon-search"
          placeholder="Search icons..."
          value={search}
          onChange={e => setSearch(e.target.value)}
          className="max-w-xs"
        />
        <div className="flex gap-1 ml-auto">
          {SIZES.map((s, i) => (
            <button
              key={s.label}
              data-testid={`button-size-${s.label}`}
              onClick={() => setSizeIndex(i)}
              className={`px-3 py-1.5 text-xs font-medium rounded-lg border transition-colors ${
                sizeIndex === i
                  ? "bg-primary text-primary-foreground border-primary"
                  : "bg-background text-muted-foreground border-border hover:border-primary/40"
              }`}
            >
              {s.label}
            </button>
          ))}
        </div>
        <div className="flex gap-1">
          {COLORS.map((c, i) => (
            <button
              key={c.label}
              data-testid={`button-color-${c.label}`}
              onClick={() => setColorIndex(i)}
              className={`px-3 py-1.5 text-xs font-medium rounded-lg border transition-colors ${
                colorIndex === i
                  ? "bg-primary text-primary-foreground border-primary"
                  : "bg-background text-muted-foreground border-border hover:border-primary/40"
              }`}
            >
              {c.label}
            </button>
          ))}
        </div>
      </div>

      {/* Category tabs */}
      {!search.trim() && (
        <div className="flex flex-wrap gap-2">
          {["All", ...CATEGORIES.map(c => c.label)].map(cat => (
            <button
              key={cat}
              data-testid={`tab-category-${cat}`}
              onClick={() => setActiveCategory(cat)}
              className={`px-3 py-1.5 text-xs font-medium rounded-lg border transition-colors ${
                activeCategory === cat
                  ? "bg-primary text-primary-foreground border-primary"
                  : "bg-background text-muted-foreground border-border hover:border-primary/40"
              }`}
            >
              {cat}
            </button>
          ))}
        </div>
      )}

      {/* Grid */}
      <div className="grid grid-cols-4 sm:grid-cols-6 md:grid-cols-8 lg:grid-cols-10 gap-2">
        {filtered.map(({ name, Icon }) => (
          <button
            key={name}
            data-testid={`icon-${name}`}
            onClick={() => copy(name)}
            title={name}
            className="group p-3 flex flex-col items-center gap-2 rounded-xl border border-border bg-card hover:border-primary/50 hover:bg-accent transition-all"
          >
            <Icon className={iconCls} />
            <span className="text-[9px] text-muted-foreground truncate w-full text-center leading-tight group-hover:text-foreground transition-colors">
              {name}
            </span>
          </button>
        ))}
      </div>

      {filtered.length === 0 && (
        <div className="py-20 text-center text-muted-foreground text-sm">
          No icons matching &ldquo;{search}&rdquo;
        </div>
      )}

      <p className="text-xs text-muted-foreground">
        {filtered.length} icon{filtered.length !== 1 ? "s" : ""} — powered by lucide-react
      </p>
    </motion.div>
  );
}
