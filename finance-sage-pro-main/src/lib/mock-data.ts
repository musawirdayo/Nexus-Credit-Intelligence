// ============================================================
// Nexus Credit Intelligence — Central Data Layer
// All metrics, charts, and tables derive from these 22 applicants
// ============================================================

export interface Applicant {
  id: string;
  name: string;
  income: number;
  creditScore: number;
  loanAmount: number;
  dti: number;
  employmentLength: string;
  loanPurpose: string;
  riskScore: number;
  pd: number;
  apr: number;
  decision: "Approved" | "Referred" | "Declined";
  reasons: string[];
  timestamp: string;
  isToday: boolean;
}

function calcRisk(cs: number, dti: number, lti: number, emp: string): { riskScore: number; pd: number } {
  let s = 50;
  if (cs >= 760) s -= 28;
  else if (cs >= 700) s -= 18;
  else if (cs >= 660) s -= 8;
  else if (cs < 580) s += 22;
  else s += 8;
  if (dti > 43) s += 18;
  else if (dti > 36) s += 9;
  else if (dti < 20) s -= 12;
  if (lti > 5) s += 14;
  else if (lti > 3) s += 6;
  else s -= 6;
  const empAdj: Record<string, number> = { "<1 year": 10, "1-3 years": 3, "3-5 years": -4, ">5 years": -12 };
  s += empAdj[emp] ?? 0;
  s = Math.max(3, Math.min(97, s));
  return { riskScore: s, pd: +(s / 100).toFixed(3) };
}

function getDecision(rs: number): Applicant["decision"] {
  if (rs < 35) return "Approved";
  if (rs < 60) return "Referred";
  return "Declined";
}

function getReasons(a: { creditScore: number; dti: number; loanAmount: number; income: number; employmentLength: string }): string[] {
  const r: string[] = [];
  const lti = a.loanAmount / a.income;
  if (a.dti > 43) r.push("High DTI ratio (>" + a.dti + "%) exceeds 43% underwriting threshold — primary risk driver");
  else if (a.dti < 20) r.push("Exceptionally low DTI (" + a.dti + "%) signals strong repayment capacity");
  if (a.creditScore < 620) r.push("Sub-prime credit score (" + a.creditScore + ") indicates elevated default probability");
  else if (a.creditScore >= 760) r.push("Excellent credit history (" + a.creditScore + ") — top-tier borrower profile");
  else if (a.creditScore >= 700) r.push("Good credit score (" + a.creditScore + ") supports favorable terms");
  if (lti > 5) r.push("Loan-to-Income ratio of " + lti.toFixed(1) + "x exceeds risk tolerance — overleveraged");
  else if (lti < 2) r.push("Conservative LTI ratio (" + lti.toFixed(1) + "x) indicates manageable debt load");
  if (a.employmentLength === "<1 year") r.push("Employment tenure <1 year increases income stability uncertainty");
  else if (a.employmentLength === ">5 years") r.push("Long employment tenure (>5yr) contributes to borrower stability");
  if (r.length === 0) r.push("Moderate risk profile — standard underwriting applies");
  return r;
}

export const BASE_RATE = 4.75;
export const RISK_MULT = 13.5;
export const MACRO_ADJ = 0.42;

function calcAPR(pd: number): number {
  return +(BASE_RATE + pd * RISK_MULT + MACRO_ADJ).toFixed(2);
}

const raw: Omit<Applicant, "riskScore" | "pd" | "apr" | "decision" | "reasons">[] = [
  // Today's applicants (12)
  { id: "NCI-24001", name: "Sarah Chen", income: 142000, creditScore: 782, loanAmount: 285000, dti: 18, employmentLength: ">5 years", loanPurpose: "Home Purchase", timestamp: "2026-03-02T09:14:00Z", isToday: true },
  { id: "NCI-24002", name: "James Rodriguez", income: 67000, creditScore: 651, loanAmount: 180000, dti: 41, employmentLength: "1-3 years", loanPurpose: "Auto Loan", timestamp: "2026-03-02T10:32:00Z", isToday: true },
  { id: "NCI-24003", name: "Aisha Patel", income: 95000, creditScore: 724, loanAmount: 150000, dti: 28, employmentLength: "3-5 years", loanPurpose: "Home Refinance", timestamp: "2026-03-02T11:05:00Z", isToday: true },
  { id: "NCI-24004", name: "Michael O'Brien", income: 38000, creditScore: 548, loanAmount: 220000, dti: 52, employmentLength: "<1 year", loanPurpose: "Personal Loan", timestamp: "2026-03-02T11:48:00Z", isToday: true },
  { id: "NCI-24005", name: "Elena Kowalski", income: 118000, creditScore: 771, loanAmount: 320000, dti: 22, employmentLength: ">5 years", loanPurpose: "Home Purchase", timestamp: "2026-03-02T13:20:00Z", isToday: true },
  { id: "NCI-24006", name: "David Kim", income: 54000, creditScore: 612, loanAmount: 95000, dti: 38, employmentLength: "1-3 years", loanPurpose: "Debt Consolidation", timestamp: "2026-03-02T14:02:00Z", isToday: true },
  { id: "NCI-24007", name: "Priya Sharma", income: 165000, creditScore: 801, loanAmount: 450000, dti: 15, employmentLength: ">5 years", loanPurpose: "Investment Property", timestamp: "2026-03-02T14:45:00Z", isToday: true },
  { id: "NCI-24008", name: "Thomas Mueller", income: 88000, creditScore: 710, loanAmount: 200000, dti: 30, employmentLength: "3-5 years", loanPurpose: "Home Purchase", timestamp: "2026-03-02T15:10:00Z", isToday: true },
  { id: "NCI-24009", name: "Yuki Tanaka", income: 105000, creditScore: 745, loanAmount: 175000, dti: 21, employmentLength: ">5 years", loanPurpose: "Auto Loan", timestamp: "2026-03-02T15:35:00Z", isToday: true },
  { id: "NCI-24010", name: "Amanda Foster", income: 42000, creditScore: 590, loanAmount: 150000, dti: 46, employmentLength: "<1 year", loanPurpose: "Personal Loan", timestamp: "2026-03-02T16:00:00Z", isToday: true },
  { id: "NCI-24011", name: "Raj Krishnamurthy", income: 135000, creditScore: 768, loanAmount: 350000, dti: 25, employmentLength: ">5 years", loanPurpose: "Home Purchase", timestamp: "2026-03-02T16:30:00Z", isToday: true },
  { id: "NCI-24012", name: "Sofia Martinez", income: 73000, creditScore: 665, loanAmount: 120000, dti: 35, employmentLength: "1-3 years", loanPurpose: "Debt Consolidation", timestamp: "2026-03-02T17:00:00Z", isToday: true },
  // Yesterday's applicants (10)
  { id: "NCI-24013", name: "Marcus Johnson", income: 72000, creditScore: 689, loanAmount: 175000, dti: 34, employmentLength: "3-5 years", loanPurpose: "Home Purchase", timestamp: "2026-03-01T09:30:00Z", isToday: false },
  { id: "NCI-24014", name: "Laura Fischer", income: 48000, creditScore: 571, loanAmount: 310000, dti: 47, employmentLength: "<1 year", loanPurpose: "Personal Loan", timestamp: "2026-03-01T10:15:00Z", isToday: false },
  { id: "NCI-24015", name: "Robert Tanaka", income: 130000, creditScore: 745, loanAmount: 265000, dti: 24, employmentLength: ">5 years", loanPurpose: "Home Refinance", timestamp: "2026-03-01T12:40:00Z", isToday: false },
  { id: "NCI-24016", name: "Fatima Al-Hassan", income: 82000, creditScore: 698, loanAmount: 140000, dti: 31, employmentLength: "3-5 years", loanPurpose: "Auto Loan", timestamp: "2026-03-01T14:10:00Z", isToday: false },
  { id: "NCI-24017", name: "Christopher Lee", income: 61000, creditScore: 633, loanAmount: 200000, dti: 44, employmentLength: "1-3 years", loanPurpose: "Debt Consolidation", timestamp: "2026-03-01T15:55:00Z", isToday: false },
  { id: "NCI-24018", name: "Natasha Volkov", income: 97000, creditScore: 731, loanAmount: 180000, dti: 27, employmentLength: "3-5 years", loanPurpose: "Home Refinance", timestamp: "2026-03-01T09:45:00Z", isToday: false },
  { id: "NCI-24019", name: "William Park", income: 155000, creditScore: 790, loanAmount: 400000, dti: 19, employmentLength: ">5 years", loanPurpose: "Investment Property", timestamp: "2026-03-01T11:20:00Z", isToday: false },
  { id: "NCI-24020", name: "Grace Okonkwo", income: 56000, creditScore: 605, loanAmount: 130000, dti: 42, employmentLength: "1-3 years", loanPurpose: "Auto Loan", timestamp: "2026-03-01T13:00:00Z", isToday: false },
  { id: "NCI-24021", name: "Daniel Nguyen", income: 110000, creditScore: 755, loanAmount: 290000, dti: 23, employmentLength: ">5 years", loanPurpose: "Home Purchase", timestamp: "2026-03-01T14:50:00Z", isToday: false },
  { id: "NCI-24022", name: "Hannah Bergström", income: 45000, creditScore: 560, loanAmount: 185000, dti: 50, employmentLength: "<1 year", loanPurpose: "Personal Loan", timestamp: "2026-03-01T16:30:00Z", isToday: false },
];

export const applicants: Applicant[] = raw.map((a) => {
  const lti = a.loanAmount / a.income;
  const { riskScore, pd } = calcRisk(a.creditScore, a.dti, lti, a.employmentLength);
  const apr = calcAPR(pd);
  const decision = getDecision(riskScore);
  const reasons = getReasons(a);
  return { ...a, riskScore, pd, apr, decision, reasons };
});

// ---- Derived analytics ----
export const todayApplicants = applicants.filter((a) => a.isToday);
export const yesterdayApplicants = applicants.filter((a) => !a.isToday);

export const todayApproved = todayApplicants.filter((a) => a.decision === "Approved").length;
export const todayDeclined = todayApplicants.filter((a) => a.decision === "Declined").length;
export const todayReferred = todayApplicants.filter((a) => a.decision === "Referred").length;
export const yesterdayApproved = yesterdayApplicants.filter((a) => a.decision === "Approved").length;
export const yesterdayDeclined = yesterdayApplicants.filter((a) => a.decision === "Declined").length;

export const avgAPR = +(applicants.reduce((s, a) => s + a.apr, 0) / applicants.length).toFixed(2);
export const avgRiskScore = Math.round(applicants.reduce((s, a) => s + a.riskScore, 0) / applicants.length);

export const riskDistribution = [
  { range: "0–20", count: applicants.filter((a) => a.riskScore <= 20).length, fill: "hsl(152, 55%, 41%)" },
  { range: "21–40", count: applicants.filter((a) => a.riskScore > 20 && a.riskScore <= 40).length, fill: "hsl(152, 55%, 51%)" },
  { range: "41–60", count: applicants.filter((a) => a.riskScore > 40 && a.riskScore <= 60).length, fill: "hsl(33, 100%, 47%)" },
  { range: "61–80", count: applicants.filter((a) => a.riskScore > 60 && a.riskScore <= 80).length, fill: "hsl(0, 72%, 55%)" },
  { range: "81–100", count: applicants.filter((a) => a.riskScore > 80).length, fill: "hsl(0, 72%, 45%)" },
];

export const creditVsRisk = applicants.map((a) => ({
  name: a.name.split(" ")[0],
  creditScore: a.creditScore,
  riskScore: a.riskScore,
  decision: a.decision,
}));

export const macroTrendData = Array.from({ length: 30 }, (_, i) => {
  const date = new Date();
  date.setDate(date.getDate() - (29 - i));
  const label = `${date.getDate()}/${date.getMonth() + 1}`;
  return {
    day: label,
    fedRate: +(5.25 + Math.sin(i * 0.25) * 0.15).toFixed(2),
    unemployment: +(3.9 + Math.cos(i * 0.18) * 0.2).toFixed(1),
  };
});

export function generateAPRCurve(baseRate: number, riskMult: number, macroAdj: number) {
  return Array.from({ length: 21 }, (_, i) => {
    const pd = i * 5;
    return { pd, apr: +(baseRate + (pd / 100) * riskMult + macroAdj).toFixed(2) };
  });
}

export const decisionDistribution = [
  { name: "Approved", value: applicants.filter((a) => a.decision === "Approved").length, fill: "hsl(152, 55%, 41%)" },
  { name: "Referred", value: applicants.filter((a) => a.decision === "Referred").length, fill: "hsl(33, 100%, 47%)" },
  { name: "Declined", value: applicants.filter((a) => a.decision === "Declined").length, fill: "hsl(0, 72%, 51%)" },
];

export function simulateRiskAssessment(data: {
  income: number;
  creditScore: number;
  loanAmount: number;
  dti: number;
  employmentLength: string;
}) {
  const lti = data.loanAmount / data.income;
  const { riskScore, pd } = calcRisk(data.creditScore, data.dti, lti, data.employmentLength);
  const apr = calcAPR(pd);
  const decision = getDecision(riskScore);
  const reasons = getReasons(data);
  return { riskScore, pd, apr, decision, reasons };
}
