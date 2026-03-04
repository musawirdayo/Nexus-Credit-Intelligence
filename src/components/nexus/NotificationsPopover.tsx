import { useState } from "react";
import { Bell, CheckCircle2, AlertTriangle, Info, X } from "lucide-react";
import { Popover, PopoverContent, PopoverTrigger } from "@/components/ui/popover";
import { ScrollArea } from "@/components/ui/scroll-area";

interface Notification {
  id: string;
  title: string;
  description: string;
  time: string;
  type: "success" | "warning" | "info";
  read: boolean;
}

const initialNotifications: Notification[] = [
  { id: "1", title: "Loan NCI-24007 Approved", description: "Priya Sharma's investment property loan has been auto-approved.", time: "2 min ago", type: "success", read: false },
  { id: "2", title: "High Risk Alert", description: "Michael O'Brien (NCI-24004) flagged — DTI 52% exceeds threshold.", time: "15 min ago", type: "warning", read: false },
  { id: "3", title: "System Update", description: "Pricing engine macro adjustment updated to 0.42%.", time: "1 hr ago", type: "info", read: false },
  { id: "4", title: "Batch Processing Complete", description: "12 applications processed today with 58% approval rate.", time: "3 hr ago", type: "info", read: true },
  { id: "5", title: "Compliance Review Due", description: "Monthly audit trail export is due by end of day.", time: "5 hr ago", type: "warning", read: true },
];

const iconMap = {
  success: <CheckCircle2 className="h-4 w-4 text-[hsl(var(--fiori-positive))]" />, 
  warning: <AlertTriangle className="h-4 w-4 text-[hsl(var(--fiori-critical))]" />,
  info: <Info className="h-4 w-4 text-[hsl(var(--fiori-info))]" />,
};

export function NotificationsPopover() {
  const [notifications, setNotifications] = useState(initialNotifications);
  const unreadCount = notifications.filter((n) => !n.read).length;

  const markAllRead = () => setNotifications((prev) => prev.map((n) => ({ ...n, read: true })));
  const dismiss = (id: string) => setNotifications((prev) => prev.filter((n) => n.id !== id));

  return (
    <Popover>
      <PopoverTrigger asChild>
        <button className="relative p-1.5 rounded hover:bg-white/10 transition-colors">
          <Bell className="h-4 w-4 text-white/80" />
          {unreadCount > 0 && (
            <span className="absolute -top-0.5 -right-0.5 h-4 w-4 rounded-full bg-destructive text-destructive-foreground text-[9px] font-bold flex items-center justify-center">
              {unreadCount}
            </span>
          )}
        </button>
      </PopoverTrigger>
      <PopoverContent align="end" className="w-80 p-0">
        <div className="flex items-center justify-between px-4 py-3 border-b border-border">
          <h4 className="text-sm font-semibold text-foreground">Notifications</h4>
          {unreadCount > 0 && (
            <button onClick={markAllRead} className="text-[11px] text-primary hover:underline">
              Mark all read
            </button>
          )}
        </div>
        <ScrollArea className="max-h-72">
          {notifications.length === 0 ? (
            <p className="text-sm text-muted-foreground text-center py-8">No notifications</p>
          ) : (
            notifications.map((n) => (
              <div
                key={n.id}
                className={`flex gap-3 px-4 py-3 border-b border-border last:border-0 ${!n.read ? "bg-primary/5" : ""}`}
              >
                <div className="mt-0.5 shrink-0">{iconMap[n.type]}</div>
                <div className="flex-1 min-w-0">
                  <p className={`text-xs font-medium ${!n.read ? "text-foreground" : "text-muted-foreground"}`}>{n.title}</p>
                  <p className="text-[11px] text-muted-foreground mt-0.5 line-clamp-2">{n.description}</p>
                  <p className="text-[10px] text-muted-foreground/60 mt-1">{n.time}</p>
                </div>
                <button onClick={() => dismiss(n.id)} className="shrink-0 mt-0.5 text-muted-foreground/40 hover:text-muted-foreground">
                  <X className="h-3 w-3" />
                </button>
              </div>
            ))
          )}
        </ScrollArea>
      </PopoverContent>
    </Popover>
  );
}
