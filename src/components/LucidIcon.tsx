import {
  // Linguagens
  Braces,
  Code,
  FileCode2,
  Binary,
  Atom,

  // Frontend
  Component,
  Layout,
  PanelsTopLeft,
  AppWindow,

  // Backend
  Server,
  Network,
  Workflow,

  // Banco
  Database,
  HardDrive,

  // Mobile / Desktop
  Smartphone,
  TabletSmartphone,
  Monitor,
  Laptop,

  // Arquitetura
  Blocks,
  Boxes,
  Layers,
  GitBranch,

  // UI / Design
  Palette,
  Sparkles,
  PenTool,

  // Performance
  Gauge,
  Activity,
  Zap,

  // Analytics
  ChartColumn,
  ChartBar,
  PieChart,
  LineChart,

  // Ferramentas
  Cpu,
  Wrench,
  ShieldCheck,
  Settings,

  // Navegação
  ChevronRight,
  ChevronLeft,
  Route,

  // CRUD
  Plus,
  Trash2,
  Edit,
  Save,
  Check,
  Archive,
  RefreshCw,

  // Gerais
  Eye,
  List,
  FolderKanban,
  FileText,
  Mail,
  User,
  Briefcase,
  LogOut,
  Sliders,
  ExternalLink,
  X,
  Cloud,
  HelpCircle,
} from "lucide-react";

export const iconMap = {
  // Linguagens
  Braces,
  Code,
  FileCode2,
  Binary,
  Atom,

  // Frontend
  Component,
  Layout,
  PanelsTopLeft,
  AppWindow,

  // Backend
  Server,
  Network,
  Workflow,

  // Banco
  Database,
  HardDrive,

  // Mobile / Desktop
  Smartphone,
  TabletSmartphone,
  Monitor,
  Laptop,

  // Cloud
  Cloud,

  // Arquitetura
  Blocks,
  Boxes,
  Layers,
  GitBranch,

  // UI / Design
  Palette,
  Sparkles,
  PenTool,

  // Performance
  Gauge,
  Activity,
  Zap,

  // Analytics
  ChartColumn,
  ChartBar,
  PieChart,
  LineChart,

  // Ferramentas
  Cpu,
  Wrench,
  ShieldCheck,
  Settings,

  // Navegação
  ChevronRight,
  ChevronLeft,
  Route,

  // CRUD
  Plus,
  Trash2,
  Edit,
  Save,
  Check,
  Archive,
  RefreshCw,

  // Gerais
  Eye,
  List,
  FolderKanban,
  FileText,
  Mail,
  User,
  Briefcase,
  LogOut,
  Sliders,
  ExternalLink,
  X,
  HelpCircle,
} as const;

export type IconName = keyof typeof iconMap;

export const availableIcons = Object.keys(iconMap) as IconName[];

export function isIconName(name: string): name is IconName {
  return name in iconMap;
}

export function normalizeIconName(name: string | null | undefined): IconName {
  return name && isIconName(name) ? name : "HelpCircle";
}

interface LucideIconProps {
  name: IconName;
  className?: string;
  size?: number;
}

export default function LucideIcon({
  name,
  className = "",
  size = 20,
}: LucideIconProps) {
  const IconComponent = iconMap[name] ?? HelpCircle;

  return (
    <IconComponent
      className={className}
      size={size}
      aria-hidden="true"
      focusable={false}
    />
  );
}
