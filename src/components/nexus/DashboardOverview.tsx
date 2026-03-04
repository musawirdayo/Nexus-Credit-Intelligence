import { useState, useEffect } from "react";
import { CheckCircle2, XCircle, DollarSign, Users, Activity } from "lucide-react";
import { AreaChart, Area, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, BarChart, Bar, Cell, PieChart, Pie } from "recharts";
import { RiskGauge } from "./RiskGauge";
import { MetricCard } from "./MetricCard";
import {
  applicants, todayApproved, todayDeclined, todayReferred,
  yesterdayApproved, yesterdayDeclined, avgAPR, avgRiskScore,
  riskDistribution, macroTrendData, decisionDistribution,
  todayApplicants, yesterdayApplicants,
} from "@/lib/mock-data";

const ChartTooltip = ({ active, payload, label }: any) => {
  if (!active || !payload?.length) return null;
  return (
    <div className="bg-card border border-border rounded-lg p-3 text-xs shadow-lg">
      <p className="font-semibold mb-1">{label}</p>
      {payload.map((p: any, i: number) => (
        <p key={i} style={{ color: p.color }} className="font-mono">
          {p.name}: {typeof p.value === "number" ? p.value.toFixed(2) : p.value}
        </p>
      ))}
    </div>
  );
};

export function DashboardOverview({ onNavigate }: { onNavigate?: (tab: string) => void }) {
  const [liveRisk, setLiveRisk] = useState(avgRiskScore);

  useEffect(() => {
    const t = setInterval(() => {
      setLiveRisk((p) => Math.max(15, Math.min(85, p + Math.floor(Math.random() * 7 - 3))));
    }, 4000);
    return () => clearInterval(t);
  }, []);

  const approvedPctChange = yesterdayApproved > 0
    ? +(((todayApproved - yesterdayApproved) / yesterdayApproved) * 100).toFixed(1) : 0;
  const declinedPctChange = yesterdayDeclined > 0
    ? +(((todayDeclined - yesterdayDeclined) / yesterdayDeclined) * 100).toFixed(1) : 0;

  return (
    <div className="space-y-6">
      {/* Page header */}
      <div>
        <h1 className="text-xl font-bold text-foreground">Dashboard Overview</h1>
        <p className="text-sm text-muted-foreground mt-0.5">
          Real-time intelligence across {applicants.length} applicants · {todayApplicants.length} today · {yesterdayApplicants.length} yesterday
        </p>
      </div>

      {/* KPI Tiles */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        <MetricCard title="Approved Today" value={todayApproved} subtitle={`vs ${yesterdayApproved} yesterday`} icon={CheckCircle2} trend={{ value: approvedPctChange, label: "vs yesterday" }} variant="positive" onClick={() => onNavigate?.("audit")} />
        <MetricCard title="Declined Today" value={todayDeclined} subtitle={`vs ${yesterdayDeclined} yesterday`} icon={XCircle} trend={{ value: declinedPctChange, label: "vs yesterday" }} variant="negative" onClick={() => onNavigate?.("audit")} />
        <MetricCard title="Avg. Recommended APR" value={`${avgAPR}%`} subtitle="Across all applicants" icon={DollarSign} variant="info" onClick={() => onNavigate?.("pricing")} />
        <MetricCard title="Total Applications" value={applicants.length} subtitle={`${todayReferred} referred for review`} icon={Users} variant="default" onClick={() => onNavigate?.("application")} />
      </div>

      {/* Main Row */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-4">
        {/* Risk Gauge */}
        <div className="fiori-section p-6 lg:col-span-4 flex flex-col items-center justify-center">
          <h3 className="text-xs font-semibold text-muted-foreground uppercase tracking-wider mb-4">Portfolio Risk Index</h3>
          <RiskGauge score={liveRisk} size={200} />
          <div className="mt-3 flex items-center gap-2 text-xs text-muted-foreground">
            <Activity className="h-3 w-3 text-[hsl(152,55%,41%)]" />
            <span>Live · Updates every 4s</span>
          </div>
        </div>

        {/* Macro Chart */}
        <div className="fiori-section p-6 lg:col-span-8">
          <div className="flex items-center gap-2 mb-4">
            <h3 className="text-xs font-semibold text-muted-foreground uppercase tracking-wider">Macro-Economic Trend — 30 Day</h3>
            <span className="text-[10px] text-muted-foreground bg-muted px-2 py-0.5 rounded" title="Simulated Fed Funds Rate and Unemployment Rate trends over the past 30 days. These macro indicators influence the risk-adjusted APR in the Pricing Engine.">ℹ Simulated</span>
          </div>
          <ResponsiveContainer width="100%" height={240}>
            <AreaChart data={macroTrendData}>
              <defs>
                <linearGradient id="gradFed" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="0%" stopColor="hsl(210, 100%, 40%)" stopOpacity={0.2} />
                  <stop offset="100%" stopColor="hsl(210, 100%, 40%)" stopOpacity={0} />
                </linearGradient>
                <linearGradient id="gradUnemp" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="0%" stopColor="hsl(33, 100%, 47%)" stopOpacity={0.15} />
                  <stop offset="100%" stopColor="hsl(33, 100%, 47%)" stopOpacity={0} />
                </linearGradient>
              </defs>
              <CartesianGrid strokeDasharray="3 3" stroke="hsl(var(--border))" />
              <XAxis dataKey="day" tick={{ fontSize: 10, fill: "hsl(var(--muted-foreground))" }} tickLine={false} axisLine={false} interval={4} />
              <YAxis tick={{ fontSize: 10, fill: "hsl(var(--muted-foreground))" }} tickLine={false} axisLine={false} domain={["auto", "auto"]} />
              <Tooltip content={<ChartTooltip />} />
              <Area type="monotone" dataKey="fedRate" stroke="hsl(210, 100%, 40%)" fill="url(#gradFed)" strokeWidth={2} name="Fed Rate %" dot={false} />
              <Area type="monotone" dataKey="unemployment" stroke="hsl(33, 100%, 47%)" fill="url(#gradUnemp)" strokeWidth={2} strokeDasharray="5 3" name="Unemployment %" dot={false} />
            </AreaChart>
          </ResponsiveContainer>
        </div>
      </div>

      {/* Bottom Row */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-4">
        {/* Risk Distribution */}
        <div className="fiori-section p-6 lg:col-span-5">
          <h3 className="text-xs font-semibold text-muted-foreground uppercase tracking-wider mb-4">Risk Score Distribution</h3>
          <ResponsiveContainer width="100%" height={200}>
            <BarChart data={riskDistribution} barSize={36}>
              <CartesianGrid strokeDasharray="3 3" stroke="hsl(var(--border))" vertical={false} />
              <XAxis dataKey="range" tick={{ fontSize: 10, fill: "hsl(var(--muted-foreground))" }} tickLine={false} axisLine={false} />
              <YAxis tick={{ fontSize: 10, fill: "hsl(var(--muted-foreground))" }} tickLine={false} axisLine={false} allowDecimals={false} />
              <Tooltip content={<ChartTooltip />} />
              <Bar dataKey="count" radius={[4, 4, 0, 0]} name="Applicants">
                {riskDistribution.map((d, i) => <Cell key={i} fill={d.fill} />)}
              </Bar>
            </BarChart>
          </ResponsiveContainer>
        </div>

        {/* Decision Split */}
        <div className="fiori-section p-6 lg:col-span-3 flex flex-col items-center">
          <h3 className="text-xs font-semibold text-muted-foreground uppercase tracking-wider mb-4">Decision Split</h3>
          <ResponsiveContainer width="100%" height={170}>
            <PieChart>
              <Pie data={decisionDistribution} dataKey="value" cx="50%" cy="50%" innerRadius={45} outerRadius={70} strokeWidth={2} stroke="hsl(var(--card))">
                {decisionDistribution.map((d, i) => <Cell key={i} fill={d.fill} />)}
              </Pie>
              <Tooltip content={<ChartTooltip />} />
            </PieChart>
          </ResponsiveContainer>
          <div className="flex gap-4 text-xs mt-2">
            {decisionDistribution.map((d) => (
              <div key={d.name} className="flex items-center gap-1.5">
                <span className="h-2 w-2 rounded-full" style={{ backgroundColor: d.fill }} />
                <span className="text-muted-foreground">{d.name} ({d.value})</span>
              </div>
            ))}
          </div>
        </div>

        {/* Applicant Risk Profile */}
        <div className="fiori-section p-6 lg:col-span-4">
          <h3 className="text-xs font-semibold text-muted-foreground uppercase tracking-wider mb-4">Applicant Risk Profiles</h3>
          <div className="space-y-1.5 max-h-[220px] overflow-y-auto pr-1">
            {applicants.map((a) => (
              <div key={a.id} className="flex items-center justify-between px-3 py-2 rounded-md hover:bg-muted/50 transition-colors">
                <div className="flex items-center gap-2.5">
                  <span className={`h-2 w-2 rounded-full ${a.decision === "Approved" ? "bg-[hsl(152,55%,41%)]" : a.decision === "Referred" ? "bg-[hsl(33,100%,47%)]" : "bg-destructive"}`} />
                  <div>
                    <p className="text-xs font-medium">{a.name}</p>
                    <p className="text-[10px] text-muted-foreground font-mono">{a.id}</p>
                  </div>
                </div>
                <div className="text-right">
                  <p className={`text-xs font-bold font-mono ${a.riskScore < 35 ? "text-[hsl(152,55%,41%)]" : a.riskScore < 60 ? "text-[hsl(33,100%,47%)]" : "text-destructive"}`}>{a.riskScore}</p>
                  <p className="text-[10px] text-muted-foreground">{a.apr}%</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
