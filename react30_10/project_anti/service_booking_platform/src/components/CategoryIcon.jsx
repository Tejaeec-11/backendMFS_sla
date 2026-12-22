import {
  Briefcase,
  Hammer,
  Paintbrush,
  Settings,
  Sparkles,
  Wind,
  Wrench,
  Zap,
} from 'lucide-react';

const ICON_MAP = {
  Zap,
  Wrench,
  Wind,
  Sparkles,
  Paintbrush,
  Hammer,
  Settings,
  Briefcase,
};

export function CategoryIcon({ name, className = 'h-4 w-4 text-[#171717]' }) {
  const Icon = ICON_MAP[name] || Briefcase;
  return <Icon className={className} strokeWidth={1.75} />;
}
