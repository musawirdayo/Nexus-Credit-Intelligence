import { useState, useMemo } from "react";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Slider } from "@/components/ui/slider";
import { AreaChart, Area, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, ReferenceLine, ReferenceDot } from "recharts";
import { Calculator, TrendingUp } from "lucide-react";
import { generateAPRCurve, BASE_RATE, RISK_MULT, MACRO_ADJ } from "@/lib/mock-data";

const ChartTooltip = ({ active, payload, label }: any) => {
  if (!active || !payload?.length) return null;
  return (
    <div className="bg-card border border-border rounded-lg p-3 text-xs shadow-lg">
      <p className="font-semibold mb-1">PD: {label}%</p>
      {payload.map((p: any, i: number) => (
        <p key={i} className="font-mono" style={{ color: p.color }}>{p.name}: {p.value.toFixed(2)}%</p>
      ))}
    </div>
  );
};

export function PricingEngine() {
  const [pd, setPd] = useState([25]);
  const [baseRate, setBaseRate] = useState(String(BASE_RATE));
  const [riskMultiplier, setRiskMultiplier] = useState(String(RISK_MULT));
  const [macroAdj, setMacroAdj] = useState(String(MACRO_ADJ));

  const br = parseFloat(baseRate) || 0;
  const rm = parseFloat(riskMultiplier) || 0;
  const ma = parseFloat(macroAdj) || 0;
  const finalApr = +(br + (pd[0] / 100) * rm + ma).toFixed(2);
  const riskPremium = +((pd[0] / 100) * rm).toFixed(2);

  const chartData = useMemo(() => generateAPRCurve(br, rm, ma), [br, rm, ma]);

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-xl font-bold">Dynamic Pricing Engine</h1>
        <p className="text-sm text-muted-foreground mt-0.5">
          <span className="font-mono text-primary">APR = Base + (PD × Multiplier) + Macro</span>
        </p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
        {/* Controls */}
        <div className="fiori-section p-6 lg:col-span-4 space-y-5">
          <div className="flex items-center gap-2 pb-3 border-b border-border">
            <Calculator className="h-4 w-4 text-primary" />
            <h3 className="text-sm font-semibold">Pricing Parameters</h3>
          </div>

          <div className="space-y-3">
            <div className="flex items-center justify-between">
              <Label className="text-xs font-medium text-muted-foreground">Probability of Default</Label>
              <span className="font-mono text-base font-bold text-primary">{pd[0]}%</span>
            </div>
            <Slider min={0} max={100} step={1} value={pd} onValueChange={setPd} />
            <div className="flex justify-between text-[10px] text-muted-foreground font-mono">
              <span>0%</span><span>25%</span><span>50%</span><span>75%</span><span>100%</span>
            </div>
          </div>

          <div className="space-y-3">
            <div className="space-y-1.5">
              <Label className="text-xs font-medium text-muted-foreground">Base Rate (%)</Label>
              <Input type="number" step="0.1" value={baseRate} onChange={e => setBaseRate(e.target.value)} className="font-mono h-10" />
            </div>
            <div className="space-y-1.5">
              <Label className="text-xs font-medium text-muted-foreground">Risk Multiplier</Label>
              <Input type="number" step="0.5" value={riskMultiplier} onChange={e => setRiskMultiplier(e.target.value)} className="font-mono h-10" />
            </div>
            <div className="space-y-1.5">
              <Label className="text-xs font-medium text-muted-foreground">Macro Adjustment</Label>
              <Input type="number" step="0.05" value={macroAdj} onChange={e => setMacroAdj(e.target.value)} className="font-mono h-10" />
            </div>
          </div>
        </div>

        {/* Result + Chart */}
        <div className="lg:col-span-8 space-y-4">
          {/* APR Hero */}
          <div className="fiori-section p-6">
            <div className="flex items-center justify-between mb-5">
              <div>
                <p className="text-xs font-medium text-muted-foreground uppercase tracking-wider">Final Risk-Adjusted APR</p>
                <p className="text-5xl font-bold font-mono tracking-tight mt-1">
                  {finalApr}<span className="text-xl text-muted-foreground ml-1">%</span>
                </p>
              </div>
              <div className="p-4 rounded-xl bg-primary/10">
                <TrendingUp className="h-8 w-8 text-primary" />
              </div>
            </div>
            <div className="grid grid-cols-3 gap-3">
              {[
                { label: "Base Rate", val: `${br}%`, emoji: "🏛️" },
                { label: "Risk Premium", val: `${riskPremium}%`, emoji: "⚡" },
                { label: "Macro Adj.", val: `${ma}%`, emoji: "🌐" },
              ].map((m) => (
                <div key={m.label} className="p-3 rounded-md bg-muted/40 text-center">
                  <p className="text-sm mb-0.5">{m.emoji}</p>
                  <p className="text-[10px] text-muted-foreground">{m.label}</p>
                  <p className="text-lg font-bold font-mono">{m.val}</p>
                </div>
              ))}
            </div>
          </div>

          {/* Chart */}
          <div className="fiori-section p-6">
            <h3 className="text-xs font-semibold text-muted-foreground uppercase tracking-wider mb-4">APR Curve vs Default Probability</h3>
            <ResponsiveContainer width="100%" height={260}>
              <AreaChart data={chartData}>
                <defs>
                  <linearGradient id="aprCurve" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="0%" stopColor="hsl(210, 100%, 40%)" stopOpacity={0.2} />
                    <stop offset="100%" stopColor="hsl(210, 100%, 40%)" stopOpacity={0} />
                  </linearGradient>
                </defs>
                <CartesianGrid strokeDasharray="3 3" stroke="hsl(var(--border))" />
                <XAxis dataKey="pd" tick={{ fontSize: 10, fill: "hsl(var(--muted-foreground))" }} tickLine={false} axisLine={false}
                  label={{ value: "Probability of Default (%)", position: "insideBottom", offset: -5, fontSize: 10, fill: "hsl(var(--muted-foreground))" }} />
                <YAxis tick={{ fontSize: 10, fill: "hsl(var(--muted-foreground))" }} tickLine={false} axisLine={false}
                  label={{ value: "APR (%)", angle: -90, position: "insideLeft", fontSize: 10, fill: "hsl(var(--muted-foreground))" }} />
                <Tooltip content={<ChartTooltip />} />
                <Area type="monotone" dataKey="apr" stroke="hsl(210, 100%, 40%)" fill="url(#aprCurve)" strokeWidth={2} name="APR" dot={false} />
                <ReferenceLine x={pd[0]} stroke="hsl(var(--primary))" strokeDasharray="4 4" strokeWidth={1.5} />
                <ReferenceDot x={pd[0]} y={finalApr} r={5} fill="hsl(var(--primary))" stroke="hsl(var(--card))" strokeWidth={2} />
              </AreaChart>
            </ResponsiveContainer>
          </div>
        </div>
      </div>
    </div>
  );
}
