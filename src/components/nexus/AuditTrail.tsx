import { useState, useMemo } from "react";
import { Input } from "@/components/ui/input";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import { applicants, Applicant } from "@/lib/mock-data";
import { Search, ArrowUpDown, FileText, ChevronDown, ChevronUp } from "lucide-react";

type SortKey = "id" | "name" | "income" | "creditScore" | "loanAmount" | "riskScore" | "apr" | "decision" | "timestamp";

export function AuditTrail() {
  const [search, setSearch] = useState("");
  const [decisionFilter, setDecisionFilter] = useState("all");
  const [sortKey, setSortKey] = useState<SortKey>("timestamp");
  const [sortAsc, setSortAsc] = useState(false);

  const filtered = useMemo(() => {
    let data = [...applicants];
    if (search) {
      const s = search.toLowerCase();
      data = data.filter(r => r.id.toLowerCase().includes(s) || r.name.toLowerCase().includes(s) || String(r.income).includes(s) || String(r.creditScore).includes(s));
    }
    if (decisionFilter !== "all") data = data.filter(r => r.decision === decisionFilter);
    data.sort((a, b) => {
      const av = a[sortKey] as any, bv = b[sortKey] as any;
      if (typeof av === "number" && typeof bv === "number") return sortAsc ? av - bv : bv - av;
      return sortAsc ? String(av).localeCompare(String(bv)) : String(bv).localeCompare(String(av));
    });
    return data;
  }, [search, decisionFilter, sortKey, sortAsc]);

  const toggleSort = (key: SortKey) => {
    if (sortKey === key) setSortAsc(!sortAsc);
    else { setSortKey(key); setSortAsc(true); }
  };

  const decisionBadge = (d: Applicant["decision"]) => {
    const cls = d === "Approved" ? "fiori-status-positive" : d === "Referred" ? "fiori-status-critical" : "fiori-status-negative";
    return <span className={cls}>{d}</span>;
  };

  const SortIcon = ({ k }: { k: SortKey }) => {
    if (sortKey !== k) return <ArrowUpDown className="h-3 w-3 opacity-30" />;
    return sortAsc ? <ChevronUp className="h-3 w-3 text-primary" /> : <ChevronDown className="h-3 w-3 text-primary" />;
  };

  const SortHeader = ({ label, k }: { label: string; k: SortKey }) => (
    <TableHead className="cursor-pointer select-none hover:text-foreground transition-colors whitespace-nowrap" onClick={() => toggleSort(k)}>
      <span className="flex items-center gap-1.5 text-xs font-semibold">
        {label}<SortIcon k={k} />
      </span>
    </TableHead>
  );

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-xl font-bold">Audit Trail</h1>
        <p className="text-sm text-muted-foreground mt-0.5">
          Complete decision history across all {applicants.length} applicants
        </p>
      </div>

      <div className="flex flex-col sm:flex-row gap-3">
        <div className="relative flex-1">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
          <Input placeholder="Search by name, ID, income..." value={search} onChange={e => setSearch(e.target.value)}
            className="pl-10 font-mono h-10" />
        </div>
        <Select value={decisionFilter} onValueChange={setDecisionFilter}>
          <SelectTrigger className="w-[200px] h-10"><SelectValue /></SelectTrigger>
          <SelectContent>
            <SelectItem value="all">All Decisions</SelectItem>
            <SelectItem value="Approved">Approved Only</SelectItem>
            <SelectItem value="Referred">Referred Only</SelectItem>
            <SelectItem value="Declined">Declined Only</SelectItem>
          </SelectContent>
        </Select>
      </div>

      <div className="fiori-section overflow-hidden">
        <div className="overflow-x-auto">
          <Table>
            <TableHeader>
              <TableRow className="hover:bg-transparent border-b border-border">
                <SortHeader label="ID" k="id" />
                <SortHeader label="Applicant" k="name" />
                <SortHeader label="Income" k="income" />
                <SortHeader label="Credit" k="creditScore" />
                <SortHeader label="Loan Amt" k="loanAmount" />
                <SortHeader label="Risk" k="riskScore" />
                <SortHeader label="APR" k="apr" />
                <SortHeader label="Decision" k="decision" />
                <SortHeader label="Date" k="timestamp" />
              </TableRow>
            </TableHeader>
            <TableBody>
              {filtered.map((r) => (
                <TableRow key={r.id} className="border-b border-border/50 hover:bg-muted/30 transition-colors">
                  <TableCell className="font-mono font-medium text-primary text-xs">{r.id}</TableCell>
                  <TableCell>
                    <div>
                      <p className="text-sm font-medium">{r.name}</p>
                      <p className="text-[10px] text-muted-foreground">{r.loanPurpose}</p>
                    </div>
                  </TableCell>
                  <TableCell className="font-mono text-sm">₹{r.income.toLocaleString('en-IN')}</TableCell>
                  <TableCell className="font-mono text-sm font-medium">{r.creditScore}</TableCell>
                  <TableCell className="font-mono text-sm">₹{r.loanAmount.toLocaleString('en-IN')}</TableCell>
                  <TableCell>
                    <span className={`font-mono font-bold text-sm ${r.riskScore < 35 ? "text-[hsl(152,55%,41%)]" : r.riskScore < 60 ? "text-[hsl(33,100%,47%)]" : "text-destructive"}`}>
                      {r.riskScore}
                    </span>
                  </TableCell>
                  <TableCell className="font-mono text-sm">{r.apr}%</TableCell>
                  <TableCell>{decisionBadge(r.decision)}</TableCell>
                  <TableCell className="text-xs text-muted-foreground font-mono whitespace-nowrap">
                    {new Date(r.timestamp).toLocaleDateString("en-US", { month: "short", day: "numeric" })} {new Date(r.timestamp).toLocaleTimeString([], { hour: "2-digit", minute: "2-digit" })}
                  </TableCell>
                </TableRow>
              ))}
            </TableBody>
          </Table>
        </div>
        <div className="p-4 border-t border-border flex items-center justify-between text-xs text-muted-foreground">
          <div className="flex items-center gap-2">
            <FileText className="h-3.5 w-3.5" />
            <span className="font-medium">{filtered.length} records</span>
          </div>
          <span className="font-mono">Real-time audit log</span>
        </div>
      </div>
    </div>
  );
}
