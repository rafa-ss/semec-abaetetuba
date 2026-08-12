import type { LucideIcon } from 'lucide-react'
import {
  Accessibility,
  Baby,
  CalendarDays,
  ClipboardPen,
  FileText,
  Files,
  GraduationCap,
  MessageSquareWarning,
  Scale,
  School,
  Ship,
  Sun,
  Users,
  UtensilsCrossed,
} from 'lucide-react'

const icons = {
  Accessibility,
  Baby,
  CalendarDays,
  ClipboardPen,
  FileText,
  Files,
  GraduationCap,
  MessageSquareWarning,
  Scale,
  School,
  Ship,
  Sun,
  Users,
  UtensilsCrossed,
} satisfies Record<string, LucideIcon>

export type IconName = keyof typeof icons

export function getIcon(name: string): LucideIcon {
  if (name in icons) return icons[name as IconName]
  return FileText
}
