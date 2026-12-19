import { BookMarked, BookOpen, ClipboardCheck, Headphones, ListChecks, PenLine } from 'lucide-react';
import type { TestTypeId } from '../types';

const ICONS = {
  vocab: BookOpen,
  grammar: ListChecks,
  listening: Headphones,
  reading: BookMarked,
  writing: PenLine,
  mock: ClipboardCheck,
} as const;

interface TestTypeIconProps {
  type: TestTypeId;
  size?: number;
  className?: string;
}

export function TestTypeIcon({ type, size = 20, className }: TestTypeIconProps) {
  const Icon = ICONS[type];
  return <Icon size={size} className={className} aria-hidden="true" strokeWidth={1.9} />;
}
