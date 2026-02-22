import { cn } from '@/lib/utils';
import type { DealGrade } from '@/types';

const gradeConfig: Record<DealGrade, { className: string }> = {
  A: { className: 'bg-grade-a/15 text-grade-a border-grade-a/30' },
  B: { className: 'bg-grade-b/15 text-grade-b border-grade-b/30' },
  C: { className: 'bg-grade-c/15 text-grade-c border-grade-c/30' },
  D: { className: 'bg-grade-d/15 text-grade-d border-grade-d/30' },
  F: { className: 'bg-grade-f/15 text-grade-f border-grade-f/30' },
};

export default function DealGradeBadge({ grade, className }: { grade: DealGrade; className?: string }) {
  const config = gradeConfig[grade];
  return (
    <span className={cn('inline-flex items-center justify-center w-8 h-8 rounded-lg text-sm font-bold border', config.className, className)}>
      {grade}
    </span>
  );
}
