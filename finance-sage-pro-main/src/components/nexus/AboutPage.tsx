import { BookOpen, LayoutDashboard, FileText, Calculator, History, ShieldCheck, HelpCircle } from "lucide-react";

const sections = [
  {
    icon: LayoutDashboard,
    title: "Dashboard Overview",
    description: "View real-time metrics including today's application volume, approval rates, average risk scores, and decision distribution. The dashboard gives you a bird's-eye view of all credit operations.",
  },
  {
    icon: FileText,
    title: "Loan Application",
    description: "Submit and review loan applications. Enter borrower details such as income, credit score, loan amount, and employment history. The system runs a real-time risk assessment and returns an instant decision with reasoning.",
  },
  {
    icon: Calculator,
    title: "Pricing Engine",
    description: "Configure the APR pricing model by adjusting the base rate, risk multiplier, and macro adjustment parameters. Visualize how these changes affect the APR curve across different probability-of-default levels.",
  },
  {
    icon: History,
    title: "Audit Trail",
    description: "Browse the full log of all processed applications with filters by decision status. Each entry shows the applicant details, risk score, APR, and the AI-generated underwriting reasons.",
  },
];

export function AboutPage() {
  return (
    <div className="max-w-3xl mx-auto space-y-8">
      <div className="flex items-center gap-3">
        <div className="h-10 w-10 rounded-lg bg-primary/10 flex items-center justify-center">
          <BookOpen className="h-5 w-5 text-primary" />
        </div>
        <div>
          <h2 className="text-lg font-semibold text-foreground">About Nexus Credit Intelligence</h2>
          <p className="text-sm text-muted-foreground">Platform guide and usage instructions</p>
        </div>
      </div>

      <div className="fiori-section p-6 space-y-4">
        <div className="flex items-start gap-3">
          <ShieldCheck className="h-5 w-5 text-primary mt-0.5 shrink-0" />
          <div>
            <h3 className="text-sm font-semibold text-foreground">What is Nexus?</h3>
            <p className="text-sm text-muted-foreground mt-1 leading-relaxed">
              Nexus Credit Intelligence is an enterprise risk platform for credit underwriting. It combines real-time risk scoring, automated decision-making, and transparent audit trails to help lending teams process loan applications faster and more accurately.
            </p>
          </div>
        </div>
      </div>

      <div>
        <h3 className="text-sm font-semibold text-foreground mb-4 flex items-center gap-2">
          <HelpCircle className="h-4 w-4 text-primary" />
          How to Use Each Section
        </h3>
        <div className="grid gap-4">
          {sections.map((s) => (
            <div key={s.title} className="fiori-tile p-5 flex gap-4">
              <div className="h-9 w-9 rounded-md bg-primary/10 flex items-center justify-center shrink-0">
                <s.icon className="h-4.5 w-4.5 text-primary" />
              </div>
              <div>
                <h4 className="text-sm font-semibold text-foreground">{s.title}</h4>
                <p className="text-xs text-muted-foreground mt-1 leading-relaxed">{s.description}</p>
              </div>
            </div>
          ))}
        </div>
      </div>

      <div className="fiori-section p-6 space-y-3">
        <h3 className="text-sm font-semibold text-foreground">Quick Tips</h3>
        <ul className="space-y-2 text-xs text-muted-foreground">
          <li className="flex items-start gap-2"><span className="text-primary font-bold">•</span>Use the sidebar to navigate between sections.</li>
          <li className="flex items-start gap-2"><span className="text-primary font-bold">•</span>Click the bell icon in the top bar to view notifications.</li>
          <li className="flex items-start gap-2"><span className="text-primary font-bold">•</span>Your profile can be updated from the Profile section in the sidebar.</li>
          <li className="flex items-start gap-2"><span className="text-primary font-bold">•</span>Risk scores below 35 are auto-approved, 35–60 are referred, and above 60 are declined.</li>
          <li className="flex items-start gap-2"><span className="text-primary font-bold">•</span>All application decisions are logged in the Audit Trail for compliance.</li>
        </ul>
      </div>

      <p className="text-[10px] text-muted-foreground/60 text-center font-mono">
        NEXUS CREDIT INTELLIGENCE v1.0 — Enterprise Risk Platform
      </p>
    </div>
  );
}
