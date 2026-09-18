import {
  BarChart3,
  Clock3,
  MessageSquareText,
  Share2,
  ShieldCheck,
  UsersRound,
  type LucideIcon,
} from 'lucide-react';

const iconMap: Record<string, LucideIcon> = {
  BarChart3,
  Clock3,
  MessageSquareText,
  Share2,
  ShieldCheck,
  UsersRound,
};

export function Icon({ name, size = 24, className }: { name: string | null; size?: number; className?: string }) {
  const Component = name ? iconMap[name] : undefined;
  if (!Component) return null;
  return <Component size={size} className={className} />;
}