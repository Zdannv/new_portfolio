import {
  Play,
  RefreshCcw,
  Map,
  Gem,
  Keyboard,
  Trophy,
  Command,
  Music2,
  Star,
  Save,
  Crown,
  type LucideIcon,
} from "lucide-react";

const ICONS: Record<string, LucideIcon> = {
  start: Play,
  flip: RefreshCcw,
  explorer: Map,
  level: Gem,
  keys: Keyboard,
  trophy: Trophy,
  palette: Command,
  sound: Music2,
  konami: Star,
  save: Save,
  complete: Crown,
};

export function AchievementIcon({ id, className }: { id: string; className?: string }) {
  const Icon = ICONS[id] ?? Star;
  return <Icon className={className} strokeWidth={2.4} />;
}
