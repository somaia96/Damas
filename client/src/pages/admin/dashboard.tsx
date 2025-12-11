import { useQuery } from "@tanstack/react-query";
import { useLocation, Link, Route, Switch } from "wouter";
import { Building2, Newspaper, Calendar, Briefcase, FileCheck, MessageSquare, LogOut } from "lucide-react";
import { Button } from "@/components/ui/button";
import { 
  Sidebar,
  SidebarContent,
  SidebarGroup,
  SidebarGroupContent,
  SidebarGroupLabel,
  SidebarMenu,
  SidebarMenuButton,
  SidebarMenuItem,
  SidebarProvider,
  SidebarTrigger,
  SidebarHeader,
  SidebarFooter,
} from "@/components/ui/sidebar";
import { apiRequest, queryClient, getQueryFn } from "@/lib/queryClient";
import AdminNews from "./sections/news";
import AdminEvents from "./sections/events";
import AdminServices from "./sections/services";
import AdminDecisions from "./sections/decisions";
import AdminComplaints from "./sections/complaints";
import type { User } from "@shared/schema";

const menuItems = [
  { title: "News", url: "/admin/dashboard/news", icon: Newspaper },
  { title: "Events", url: "/admin/dashboard/events", icon: Calendar },
  { title: "Services", url: "/admin/dashboard/services", icon: Briefcase },
  { title: "Decisions", url: "/admin/dashboard/decisions", icon: FileCheck },
  { title: "Complaints", url: "/admin/dashboard/complaints", icon: MessageSquare },
];

function DashboardHome() {
  return (
    <div className="text-center py-16">
      <h2 className="text-2xl font-bold text-foreground mb-4">
        Welcome to the Admin Dashboard
      </h2>
      <p className="text-muted-foreground mb-8">
        Select a section from the sidebar to manage your content.
      </p>
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4 max-w-3xl mx-auto">
        {menuItems.map((item) => (
          <Link key={item.url} href={item.url}>
            <Button variant="outline" className="w-full h-24 flex-col gap-2" data-testid={`button-nav-${item.title.toLowerCase()}`}>
              <item.icon className="h-6 w-6" />
              <span>Manage {item.title}</span>
            </Button>
          </Link>
        ))}
      </div>
    </div>
  );
}

export default function AdminDashboard() {
  const [location, setLocation] = useLocation();

  const { data: user, isLoading } = useQuery<User | null>({
    queryKey: ["/api/auth/me"],
    queryFn: getQueryFn({ on401: "returnNull" }),
  });

  const handleLogout = async () => {
    try {
      await apiRequest("POST", "/api/auth/logout");
      queryClient.invalidateQueries({ queryKey: ["/api/auth/me"] });
      setLocation("/admin");
    } catch (error) {
      console.error("Logout failed:", error);
    }
  };

  if (isLoading) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-background">
        <div className="animate-pulse text-muted-foreground">Loading...</div>
      </div>
    );
  }

  if (!user) {
    setLocation("/admin");
    return null;
  }

  const style = {
    "--sidebar-width": "16rem",
    "--sidebar-width-icon": "3rem",
  };

  return (
    <SidebarProvider style={style as React.CSSProperties}>
      <div className="flex h-screen w-full bg-background">
        <Sidebar>
          <SidebarHeader className="p-4 border-b border-sidebar-border">
            <Link href="/admin/dashboard" className="flex items-center gap-2">
              <Building2 className="h-7 w-7 text-primary" />
              <span className="font-semibold text-lg">Civic Admin</span>
            </Link>
          </SidebarHeader>
          <SidebarContent>
            <SidebarGroup>
              <SidebarGroupLabel>Content Management</SidebarGroupLabel>
              <SidebarGroupContent>
                <SidebarMenu>
                  {menuItems.map((item) => (
                    <SidebarMenuItem key={item.title}>
                      <SidebarMenuButton 
                        asChild 
                        isActive={location.startsWith(item.url)}
                      >
                        <Link href={item.url} data-testid={`link-sidebar-${item.title.toLowerCase()}`}>
                          <item.icon className="h-4 w-4" />
                          <span>{item.title}</span>
                        </Link>
                      </SidebarMenuButton>
                    </SidebarMenuItem>
                  ))}
                </SidebarMenu>
              </SidebarGroupContent>
            </SidebarGroup>
          </SidebarContent>
          <SidebarFooter className="p-4 border-t border-sidebar-border">
            <div className="flex items-center justify-between">
              <span className="text-sm text-muted-foreground truncate">
                {user.username}
              </span>
              <Button 
                variant="ghost" 
                size="icon" 
                onClick={handleLogout}
                data-testid="button-logout"
              >
                <LogOut className="h-4 w-4" />
              </Button>
            </div>
          </SidebarFooter>
        </Sidebar>

        <div className="flex-1 flex flex-col overflow-hidden">
          <header className="h-14 border-b border-border flex items-center px-4 gap-4 bg-background shrink-0">
            <SidebarTrigger data-testid="button-sidebar-toggle" />
            <h1 className="font-semibold text-foreground">Admin Dashboard</h1>
          </header>
          
          <main className="flex-1 overflow-auto p-6">
            <Switch>
              <Route path="/admin/dashboard/news" component={AdminNews} />
              <Route path="/admin/dashboard/events" component={AdminEvents} />
              <Route path="/admin/dashboard/services" component={AdminServices} />
              <Route path="/admin/dashboard/decisions" component={AdminDecisions} />
              <Route path="/admin/dashboard/complaints" component={AdminComplaints} />
              <Route component={DashboardHome} />
            </Switch>
          </main>
        </div>
      </div>
    </SidebarProvider>
  );
}
