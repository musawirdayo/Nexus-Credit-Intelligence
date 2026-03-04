import { useState, useEffect, useCallback } from "react";
import { SidebarProvider, SidebarTrigger } from "@/components/ui/sidebar";
import { AppSidebar } from "@/components/nexus/AppSidebar";
import { DashboardOverview } from "@/components/nexus/DashboardOverview";
import { LoanApplication } from "@/components/nexus/LoanApplication";
import { PricingEngine } from "@/components/nexus/PricingEngine";
import { AuditTrail } from "@/components/nexus/AuditTrail";
import { ProfilePage } from "@/components/nexus/ProfilePage";
import { AboutPage } from "@/components/nexus/AboutPage";
import { NotificationsPopover } from "@/components/nexus/NotificationsPopover";
import { Search } from "lucide-react";
import { useAuth } from "@/hooks/useAuth";
import {
  CommandDialog,
  CommandEmpty,
  CommandGroup,
  CommandInput,
  CommandItem,
  CommandList,
} from "@/components/ui/command";
import { LayoutDashboard, FileText, Calculator, History, User, BookOpen } from "lucide-react";

const tabLabels: Record<string, string> = {
  dashboard: "Dashboard Overview",
  application: "Loan Application",
  pricing: "Pricing Engine",
  audit: "Audit Trail",
  profile: "User Profile",
  about: "About / Help",
};

const searchItems = [
  { value: "dashboard", label: "Dashboard Overview", icon: LayoutDashboard },
  { value: "application", label: "Loan Application", icon: FileText },
  { value: "pricing", label: "Pricing Engine", icon: Calculator },
  { value: "audit", label: "Audit Trail", icon: History },
  { value: "profile", label: "User Profile", icon: User },
  { value: "about", label: "About / Help", icon: BookOpen },
];

const Index = () => {
  const [activeTab, setActiveTab] = useState("dashboard");
  const [searchOpen, setSearchOpen] = useState(false);
  const { signOut } = useAuth();

  const handleLogout = async () => {
    await signOut();
  };

  // ⌘K / Ctrl+K shortcut
  useEffect(() => {
    const down = (e: KeyboardEvent) => {
      if (e.key === "k" && (e.metaKey || e.ctrlKey)) {
        e.preventDefault();
        setSearchOpen((o) => !o);
      }
    };
    document.addEventListener("keydown", down);
    return () => document.removeEventListener("keydown", down);
  }, []);

  const navigateTo = useCallback((tab: string) => {
    setActiveTab(tab);
    setSearchOpen(false);
  }, []);

  const renderContent = () => {
    switch (activeTab) {
      case "dashboard": return <DashboardOverview onNavigate={navigateTo} />;
      case "application": return <LoanApplication />;
      case "pricing": return <PricingEngine />;
      case "audit": return <AuditTrail />;
      case "profile": return <ProfilePage />;
      case "about": return <AboutPage />;
      default: return <DashboardOverview onNavigate={navigateTo} />;
    }
  };

  return (
    <SidebarProvider>
      <div className="min-h-screen flex w-full bg-background">
        <AppSidebar activeTab={activeTab} onTabChange={setActiveTab} onLogout={handleLogout} />
        <div className="flex-1 flex flex-col min-w-0">
          <header className="fiori-shell-bar h-12 flex items-center justify-between px-4 shrink-0 sticky top-0 z-10">
            <div className="flex items-center gap-3">
              <SidebarTrigger className="text-white/80 hover:text-white" />
              <div className="h-4 w-px bg-white/20" />
              <span className="text-sm font-medium text-white">{tabLabels[activeTab]}</span>
            </div>
            <div className="flex items-center gap-3">
              <button
                onClick={() => setSearchOpen(true)}
                className="hidden md:flex items-center gap-2 px-3 py-1 rounded bg-white/10 text-white/70 hover:bg-white/20 transition-colors cursor-pointer"
              >
                <Search className="h-3.5 w-3.5" />
                <span className="text-xs">Search...</span>
                <kbd className="text-[9px] font-mono bg-white/10 px-1.5 py-0.5 rounded ml-4">⌘K</kbd>
              </button>
              <NotificationsPopover />
              <div className="h-4 w-px bg-white/20" />
              <div className="flex items-center gap-2">
                <span className="h-2 w-2 rounded-full bg-[hsl(var(--fiori-positive))]" />
                <span className="text-[10px] font-medium text-white/60 font-mono uppercase tracking-wider">API Connected</span>
              </div>
            </div>
          </header>
          <main className="flex-1 overflow-auto p-6 bg-background">
            {renderContent()}
          </main>
        </div>
      </div>

      {/* Command palette search */}
      <CommandDialog open={searchOpen} onOpenChange={setSearchOpen}>
        <CommandInput placeholder="Search pages..." />
        <CommandList>
          <CommandEmpty>No results found.</CommandEmpty>
          <CommandGroup heading="Pages">
            {searchItems.map((item) => (
              <CommandItem key={item.value} onSelect={() => navigateTo(item.value)} className="cursor-pointer">
                <item.icon className="mr-2 h-4 w-4" />
                <span>{item.label}</span>
              </CommandItem>
            ))}
          </CommandGroup>
        </CommandList>
      </CommandDialog>
    </SidebarProvider>
  );
};

export default Index;
