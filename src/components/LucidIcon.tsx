import {
  Atom,
  ShieldCheck,
  Boxes,
  Sparkles,
  Palette,
  Server,
  Cpu,
  Database,
  Zap,
  Activity,
  Briefcase,
  PenTool,
  GitBranch,
  Wrench,
  Layers,
  Gauge,
  HelpCircle,
  FileText,
  Mail,
  User,
  GitBranchIcon,
  ChevronRight,
  ChevronLeft,
  X,
  Plus,
  Trash2,
  Edit,
  Save,
  Check,
  Archive,
  RefreshCw,
  Eye,
  Settings,
  List,
  FolderKanban,
  FileCode2,
  LineChart,
  LogOut,
  Sliders,
  ExternalLink,
} from "lucide-react";

const iconMap = {
  Atom,
  ShieldCheck,
  Boxes,
  Sparkles,
  Palette,
  Server,
  Cpu,
  Database,
  Zap,
  Activity,
  Briefcase,
  PenTool,
  GitBranch,
  Wrench,
  Layers,
  Gauge,
  FileText,
  Mail,
  User,
  GitBranchIcon,
  ChevronRight,
  ChevronLeft,
  X,
  Plus,
  Trash2,
  Edit,
  Save,
  Check,
  Archive,
  RefreshCw,
  Eye,
  Settings,
  List,
  FolderKanban,
  FileCode2,
  LineChart,
  LogOut,
  Sliders,
  ExternalLink,
};

export type IconName = keyof typeof iconMap;

interface LucideIconProps {
  name: string;
  className?: string;
  size?: number;
}

export default function LucideIcon({
  name,
  className = "",
  size = 20,
}: LucideIconProps) {
  const IconComponent = iconMap[name as IconName] ?? HelpCircle;

  return (
    <IconComponent className={className} size={size} id={`icon-${name}`} />
  );
}
