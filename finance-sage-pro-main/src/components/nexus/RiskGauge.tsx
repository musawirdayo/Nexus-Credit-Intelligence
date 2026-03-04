interface RiskGaugeProps {
  score: number;
  size?: number;
}

export function RiskGauge({ score, size = 200 }: RiskGaugeProps) {
  const r = (size - 24) / 2;
  const circ = Math.PI * r;
  const progress = (score / 100) * circ;

  const getColor = (s: number) => {
    if (s < 35) return "hsl(152,55%,41%)";
    if (s < 60) return "hsl(33,100%,47%)";
    return "hsl(0,72%,51%)";
  };

  const getLabel = (s: number) => s < 35 ? "LOW RISK" : s < 60 ? "MODERATE" : "HIGH RISK";

  return (
    <div className="flex flex-col items-center">
      <svg width={size} height={size / 2 + 30} viewBox={`0 0 ${size} ${size / 2 + 30}`}>
        <path
          d={`M 12 ${size / 2 + 12} A ${r} ${r} 0 0 1 ${size - 12} ${size / 2 + 12}`}
          fill="none" stroke="hsl(var(--border))" strokeWidth="8" strokeLinecap="round"
        />
        <path
          d={`M 12 ${size / 2 + 12} A ${r} ${r} 0 0 1 ${size - 12} ${size / 2 + 12}`}
          fill="none" stroke={getColor(score)} strokeWidth="8" strokeLinecap="round"
          strokeDasharray={circ}
          strokeDashoffset={circ - progress}
          style={{ transition: "stroke-dashoffset 1s ease" }}
        />
        <text x={size / 2} y={size / 2 - 6} textAnchor="middle"
          className="fill-foreground" style={{ fontFamily: "'JetBrains Mono', monospace", fontSize: "36px", fontWeight: 700 }}>
          {score}
        </text>
        <text x={size / 2} y={size / 2 + 14} textAnchor="middle"
          style={{ fill: getColor(score), fontSize: "10px", fontWeight: 600, letterSpacing: "2px" }}>
          {getLabel(score)}
        </text>
      </svg>
    </div>
  );
}
