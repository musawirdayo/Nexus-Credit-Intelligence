import { useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Slider } from "@/components/ui/slider";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Loader2, CheckCircle2, AlertTriangle, XCircle, Brain, Sparkles } from "lucide-react";
import { simulateRiskAssessment } from "@/lib/mock-data";

interface AssessmentResult {
  riskScore: number;
  decision: "Approved" | "Referred" | "Declined";
  apr: number;
  reasons: string[];
  pd: number;
}

export function LoanApplication() {
  const [income, setIncome] = useState("");
  const [creditScore, setCreditScore] = useState([700]);
  const [loanAmount, setLoanAmount] = useState("");
  const [dti, setDti] = useState("");
  const [employment, setEmployment] = useState("");
  const [loading, setLoading] = useState(false);
  const [result, setResult] = useState<AssessmentResult | null>(null);

  const handleSubmit = () => {
    if (!income || !loanAmount || !dti || !employment) return;
    setLoading(true);
    setResult(null);
    setTimeout(() => {
      const res = simulateRiskAssessment({
        income: Number(income),
        creditScore: creditScore[0],
        loanAmount: Number(loanAmount),
        dti: Number(dti),
        employmentLength: employment,
      });
      setResult({ ...res, pd: res.riskScore / 100 });
      setLoading(false);
    }, 2000);
  };

  const cfg = {
    Approved: { border: "border-[hsl(152,55%,41%)]/50", bg: "bg-[hsl(152,55%,41%)]/5", text: "text-[hsl(152,55%,41%)]", icon: CheckCircle2, label: "LOAN APPROVED", status: "fiori-status-positive" },
    Referred: { border: "border-[hsl(33,100%,47%)]/50", bg: "bg-[hsl(33,100%,47%)]/5", text: "text-[hsl(33,100%,47%)]", icon: AlertTriangle, label: "REFERRED FOR REVIEW", status: "fiori-status-critical" },
    Declined: { border: "border-destructive/50", bg: "bg-destructive/5", text: "text-destructive", icon: XCircle, label: "LOAN DECLINED", status: "fiori-status-negative" },
  };

  const creditLabel = creditScore[0] >= 760 ? "Excellent" : creditScore[0] >= 700 ? "Good" : creditScore[0] >= 660 ? "Fair" : creditScore[0] >= 580 ? "Below Avg" : "Poor";

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-xl font-bold">Loan Application</h1>
        <p className="text-sm text-muted-foreground mt-0.5">AI-powered risk assessment with XGBoost + SHAP explainability</p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-5 gap-6">
        {/* Form */}
        <div className="fiori-section p-6 lg:col-span-3 space-y-5">
          <h3 className="text-sm font-semibold border-b border-border pb-3">Applicant Information</h3>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div className="space-y-1.5">
              <Label className="text-xs font-medium text-muted-foreground">Annual Income</Label>
              <div className="relative">
                <span className="absolute left-3 top-1/2 -translate-y-1/2 text-muted-foreground text-sm font-mono">₹</span>
                <Input type="number" placeholder="85,000" value={income} onChange={e => setIncome(e.target.value)} className="pl-7 font-mono h-10" />
              </div>
            </div>
            <div className="space-y-1.5">
              <Label className="text-xs font-medium text-muted-foreground">Loan Amount</Label>
              <div className="relative">
                <span className="absolute left-3 top-1/2 -translate-y-1/2 text-muted-foreground text-sm font-mono">₹</span>
                <Input type="number" placeholder="250,000" value={loanAmount} onChange={e => setLoanAmount(e.target.value)} className="pl-7 font-mono h-10" />
              </div>
            </div>
          </div>

          <div className="space-y-2">
            <div className="flex items-center justify-between">
              <Label className="text-xs font-medium text-muted-foreground">Credit Score</Label>
              <span className="font-mono text-sm font-semibold text-primary">{creditScore[0]} · <span className="text-xs text-muted-foreground">{creditLabel}</span></span>
            </div>
            <Slider min={300} max={850} step={1} value={creditScore} onValueChange={setCreditScore} />
            <div className="flex justify-between text-[10px] text-muted-foreground font-mono">
              <span>300</span><span>500</span><span>620</span><span>700</span><span>760</span><span>850</span>
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div className="space-y-1.5">
              <Label className="text-xs font-medium text-muted-foreground">Debt-to-Income Ratio</Label>
              <div className="relative">
                <Input type="number" placeholder="35" value={dti} onChange={e => setDti(e.target.value)} className="font-mono h-10 pr-8" />
                <span className="absolute right-3 top-1/2 -translate-y-1/2 text-muted-foreground text-sm font-mono">%</span>
              </div>
            </div>
            <div className="space-y-1.5">
              <Label className="text-xs font-medium text-muted-foreground">Employment Tenure</Label>
              <Select value={employment} onValueChange={setEmployment}>
                <SelectTrigger className="h-10"><SelectValue placeholder="Select tenure..." /></SelectTrigger>
                <SelectContent>
                  <SelectItem value="<1 year">Less than 1 year</SelectItem>
                  <SelectItem value="1-3 years">1 – 3 years</SelectItem>
                  <SelectItem value="3-5 years">3 – 5 years</SelectItem>
                  <SelectItem value=">5 years">More than 5 years</SelectItem>
                </SelectContent>
              </Select>
            </div>
          </div>

          <Button onClick={handleSubmit} disabled={loading || !income || !loanAmount || !dti || !employment}
            className="w-full h-10 font-semibold">
            {loading
              ? <><Loader2 className="mr-2 h-4 w-4 animate-spin" />Running Risk Model...</>
              : <><Sparkles className="mr-2 h-4 w-4" />Analyze Loan Risk</>
            }
          </Button>
        </div>

        {/* Result */}
        <div className="lg:col-span-2 space-y-4">
          <AnimatePresence mode="wait">
            {loading && (
              <motion.div key="loading" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}
                className="fiori-section p-10 flex flex-col items-center justify-center gap-4">
                <div className="relative w-16 h-16">
                  <div className="absolute inset-0 rounded-full border-4 border-muted" />
                  <div className="absolute inset-0 rounded-full border-4 border-transparent border-t-primary animate-spin" />
                  <Brain className="absolute inset-0 m-auto h-6 w-6 text-primary animate-pulse" />
                </div>
                <div className="text-center">
                  <p className="font-semibold text-sm">Analyzing Risk Profile</p>
                  <p className="text-xs text-muted-foreground mt-1 font-mono">XGBoost inference + SHAP</p>
                </div>
              </motion.div>
            )}

            {result && !loading && (() => {
              const c = cfg[result.decision];
              const DIcon = c.icon;
              return (
                <motion.div key="result" initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} className="space-y-4">
                  <div className={`fiori-section p-6 border-l-4 ${c.border}`}>
                    <div className="flex items-center gap-3 mb-4">
                      <DIcon className={`h-6 w-6 ${c.text}`} />
                      <div>
                        <p className="text-[10px] font-semibold uppercase tracking-wider text-muted-foreground">{c.label}</p>
                        <p className={`text-2xl font-bold ${c.text}`}>{result.decision}</p>
                      </div>
                    </div>
                    <div className="grid grid-cols-3 gap-3">
                      {[
                        { label: "Risk Score", val: `${result.riskScore}/100` },
                        { label: "Default Prob.", val: `${(result.pd * 100).toFixed(1)}%` },
                        { label: "Rec. APR", val: `${result.apr}%` },
                      ].map((m) => (
                        <div key={m.label} className="p-3 rounded-md bg-muted/50 text-center">
                          <p className="text-[10px] text-muted-foreground">{m.label}</p>
                          <p className="text-base font-bold font-mono mt-0.5">{m.val}</p>
                        </div>
                      ))}
                    </div>
                  </div>

                  <div className="fiori-section p-5">
                    <h4 className="text-xs font-semibold text-muted-foreground uppercase tracking-wider mb-3 flex items-center gap-2">
                      <Brain className="h-3.5 w-3.5 text-primary" /> AI Reason Codes
                    </h4>
                    <ul className="space-y-2">
                      {result.reasons.map((r, i) => (
                        <li key={i} className="flex items-start gap-2 text-sm leading-relaxed">
                          <span className="mt-1.5 h-1.5 w-1.5 rounded-full bg-primary shrink-0" />
                          <span>{r}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                </motion.div>
              );
            })()}
          </AnimatePresence>

          {!loading && !result && (
            <div className="fiori-section p-10 flex flex-col items-center justify-center text-center min-h-[350px]">
              <Brain className="h-12 w-12 text-muted-foreground/30 mb-4" />
              <p className="font-semibold">No Assessment Yet</p>
              <p className="text-xs text-muted-foreground mt-1 max-w-[220px]">
                Complete the form and click "Analyze Loan Risk" to get an AI-powered credit decision.
              </p>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
