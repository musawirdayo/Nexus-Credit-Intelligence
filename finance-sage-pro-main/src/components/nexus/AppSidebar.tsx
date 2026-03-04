import { LayoutDashboard, FileText, Calculator, History, ShieldCheck, LogOut, User, BookOpen } from "lucide-react";
import {
  Sidebar, SidebarContent, SidebarGroup, SidebarGroupContent,
  SidebarMenu, SidebarMenuButton, SidebarMenuItem, SidebarHeader, SidebarFooter, useSidebar,
} from "@/components/ui/sidebar";

const items = [
  { title: "Dashboard", value: "dashboard", icon: LayoutDashboard },
  { title: "Loan Application", value: "application", icon: FileText },
  { title: "Pricing Engine", value: "pricing", icon: Calculator },
  { title: "Audit Trail", value: "audit", icon: History },
  { title: "Profile", value: "profile", icon: User },
  { title: "About / Help", value: "about", icon: BookOpen },
];

interface AppSidebarProps {
  activeTab: string;
  onTabChange: (tab: string) => void;
  onLogout?: () => void;
}

export function AppSidebar({ activeTab, onTabChange, onLogout }: AppSidebarProps) {
  const { state } = useSidebar();
  const collapsed = state === "collapsed";

  return (
    <Sidebar collapsible="icon" className="border-r-0">
      <SidebarHeader className="p-4 border-b border-sidebar-border">
        <div className="flex items-center gap-3">
          <div className="h-8 w-8 rounded bg-sidebar-primary/20 flex items-center justify-center shrink-0">
            <ShieldCheck className="h-4.5 w-4.5 text-sidebar-primary" />
          </div>
          {!collapsed && (
            <div className="overflow-hidden">
              <p className="font-bold text-sm text-sidebar-foreground leading-none">NEXUS</p>
              <p className="text-[10px] text-sidebar-foreground/50 tracking-wider uppercase mt-0.5">Credit Intelligence</p>
            </div>
          )}
        </div>
      </SidebarHeader>

      <SidebarContent className="px-3 py-3">
        <SidebarGroup>
          <SidebarGroupContent>
            <SidebarMenu className="space-y-0.5">
              {items.map((item) => (
                <SidebarMenuItem key={item.value}>
                  <SidebarMenuButton
                    onClick={() => onTabChange(item.value)}
                    isActive={activeTab === item.value}
                    tooltip={item.title}
                    className="h-9 rounded-md font-medium text-sm"
                  >
                    <item.icon className="h-4 w-4" />
                    <span>{item.title}</span>
                  </SidebarMenuButton>
                </SidebarMenuItem>
              ))}
            </SidebarMenu>
          </SidebarGroupContent>
        </SidebarGroup>
      </SidebarContent>

      <SidebarFooter className="p-3 border-t border-sidebar-border">
        {!collapsed && (
          <div className="space-y-2">
            <div className="flex items-center gap-2 px-2 py-1.5 rounded-md text-sidebar-foreground/60 text-xs">
              <span className="h-2 w-2 rounded-full bg-green-400" />
              <span>System Online</span>
            </div>
            {onLogout && (
              <button
                onClick={onLogout}
                className="flex items-center gap-2 w-full px-2 py-1.5 rounded-md text-sidebar-foreground/60 hover:text-sidebar-foreground hover:bg-sidebar-accent text-xs transition-colors"
              >
                <LogOut className="h-3.5 w-3.5" />
                <span>Sign Out</span>
              </button>
            )}
          </div>
        )}
      </SidebarFooter>
    </Sidebar>
  );
}
