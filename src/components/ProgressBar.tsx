'use client';

export default function ProgressBar({ value, max = 100, color = 'terracotta', height = 'h-2', label }: {
  value: number;
  max?: number;
  color?: string;
  height?: string;
  label?: string;
}) {
  const pct = Math.min(100, Math.round((value / max) * 100));
  const colorMap: Record<string, string> = {
    terracotta: 'bg-terracotta',
    olive: 'bg-olive',
    navy: 'bg-navy',
    sage: 'bg-sage',
  };

  return (
    <div className="w-full">
      {label && (
        <div className="flex justify-between text-xs mb-1">
          <span className="text-gray-600 dark:text-dark-muted">{label}</span>
          <span className="font-medium text-navy dark:text-dark-text">{pct}%</span>
        </div>
      )}
      <div className={`w-full ${height} bg-cream-dark dark:bg-dark-card rounded-full overflow-hidden`}>
        <div
          className={`${height} ${colorMap[color] || 'bg-terracotta'} rounded-full transition-all duration-500 ease-out`}
          style={{ width: `${pct}%` }}
        />
      </div>
    </div>
  );
}
