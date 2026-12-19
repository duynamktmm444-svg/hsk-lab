interface ScoreRingProps {
  value: number | null;
  size?: number;
  stroke?: number;
  label?: string;
  sublabel?: string;
  color?: string;
  /** Show the numeric value (without /100) inside the ring. */
  showValue?: boolean;
  trackColor?: string;
  textColor?: string;
}

export function ScoreRing({
  value,
  size = 120,
  stroke = 10,
  label,
  sublabel,
  color = 'var(--vermilion)',
  showValue = true,
  trackColor,
  textColor,
}: ScoreRingProps) {
  const radius = (size - stroke) / 2;
  const circumference = 2 * Math.PI * radius;
  const clamped = value === null ? 0 : Math.max(0, Math.min(100, value));
  const dash = (clamped / 100) * circumference;
  const displayValue = value === null ? '–' : Math.round(value);

  return (
    <div
      className="score-ring"
      style={{ width: size, height: size, color: textColor }}
      role="img"
      aria-label={value === null ? (label ? `${label}: chưa có kết quả` : 'Chưa có kết quả') : `${label ?? 'Điểm'}: ${displayValue} trên 100`}
    >
      <svg width={size} height={size} viewBox={`0 0 ${size} ${size}`} aria-hidden="true">
        <circle
          cx={size / 2}
          cy={size / 2}
          r={radius}
          fill="none"
          stroke={trackColor ?? 'var(--border-soft, #ebe3d6)'}
          strokeWidth={stroke}
        />
        {value !== null && (
          <circle
            cx={size / 2}
            cy={size / 2}
            r={radius}
            fill="none"
            stroke={color}
            strokeWidth={stroke}
            strokeLinecap="round"
            strokeDasharray={`${dash} ${circumference - dash}`}
            transform={`rotate(-90 ${size / 2} ${size / 2})`}
            className="score-ring-progress"
          />
        )}
      </svg>
      <div className="score-ring-center">
        {showValue && (
          <span className="score-ring-value" style={{ fontSize: size * 0.27 }}>
            {displayValue}
            {value !== null && <small>/100</small>}
          </span>
        )}
        {label && <span className="score-ring-label">{label}</span>}
        {sublabel && <span className="score-ring-sublabel">{sublabel}</span>}
      </div>
    </div>
  );
}
