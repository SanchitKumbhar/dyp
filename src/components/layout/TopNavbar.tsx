import { Bell, Search, ChevronDown } from "lucide-react";
import { SidebarTrigger } from "@/components/ui/sidebar";

export function TopNavbar() {
  return (
    <header className="h-14 border-b border-border/50 glass flex items-center justify-between px-4 gap-4">
      <div className="flex items-center gap-3">
        <SidebarTrigger className="text-muted-foreground hover:text-foreground transition-colors" />
        <div className="hidden sm:flex items-center gap-2 bg-secondary/50 rounded-xl px-3 py-1.5 w-64">
          <Search className="h-3.5 w-3.5 text-muted-foreground" />
          <input
            type="text"
            placeholder="Search anything..."
            className="bg-transparent text-sm outline-none w-full text-foreground placeholder:text-muted-foreground"
          />
        </div>
      </div>

      <div className="flex items-center gap-3">
        <button className="relative p-2 rounded-xl hover:bg-secondary/50 transition-colors">
          <Bell className="h-4 w-4 text-muted-foreground" />
          <span className="absolute top-1.5 right-1.5 h-2 w-2 bg-primary rounded-full" />
        </button>

        <div className="flex items-center gap-2 cursor-pointer hover:bg-secondary/50 rounded-xl px-2 py-1.5 transition-colors">
          <div className="h-7 w-7 rounded-lg bg-gradient-to-br from-primary to-accent flex items-center justify-center">
            <span className="text-xs font-semibold text-primary-foreground">A</span>
          </div>
          <span className="hidden sm:block text-sm font-medium text-foreground">Alex</span>
          <ChevronDown className="h-3 w-3 text-muted-foreground hidden sm:block" />
        </div>
      </div>
    </header>
  );
}
