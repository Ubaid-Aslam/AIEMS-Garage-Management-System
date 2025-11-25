import { 
  LayoutDashboard, 
  FileText, 
  Users, 
  Car, 
  ClipboardList,
  Wrench,
  Package,
  ShoppingCart,
  Receipt,
  Shield,
  Settings as SettingsIcon
} from "lucide-react";
import { NavLink } from "@/components/NavLink";
import {
  Sidebar,
  SidebarContent,
  SidebarGroup,
  SidebarGroupContent,
  SidebarGroupLabel,
  SidebarMenu,
  SidebarMenuButton,
  SidebarMenuItem,
} from "@/components/ui/sidebar";

const menuItems = [
  { title: "Dashboard", url: "/", icon: LayoutDashboard },
  { title: "New Job Card", url: "/job-card/new", icon: FileText },
  { title: "Customers", url: "/customers", icon: Users },
  { title: "Vehicles", url: "/vehicles", icon: Car },
  { title: "Job Cards", url: "/job-cards", icon: ClipboardList },
  { title: "Mechanics", url: "/mechanics", icon: Wrench },
  { title: "Spare Parts", url: "/spare-parts", icon: Package },
  { title: "Purchasing", url: "/purchasing", icon: ShoppingCart },
  { title: "Billing", url: "/billing", icon: Receipt },
  { title: "Warranty", url: "/warranty", icon: Shield },
  { title: "Settings", url: "/settings", icon: SettingsIcon },
];

export function AppSidebar() {
  return (
    <Sidebar className="border-r">
      <SidebarContent>
        <div className="px-6 py-4 flex items-center gap-3">
          <img src="/aiems-logo.png" alt="AIEMS logo" className="h-10 w-10 rounded-lg border border-border bg-card object-contain p-1" />
          <div>
            <p className="text-xs uppercase tracking-[0.3em] text-muted-foreground">AIEMS</p>
            <h2 className="text-lg font-bold text-sidebar-foreground">Garage Flow Pro</h2>
          </div>
        </div>
        <SidebarGroup>
          <SidebarGroupLabel>Menu</SidebarGroupLabel>
          <SidebarGroupContent>
            <SidebarMenu>
              {menuItems.map((item) => (
                <SidebarMenuItem key={item.title}>
                  <SidebarMenuButton asChild>
                    <NavLink 
                      to={item.url}
                      end={item.url === "/"}
                      className="flex items-center gap-3 px-3 py-2 rounded-lg transition-colors"
                      activeClassName="bg-sidebar-accent text-sidebar-primary"
                    >
                      <item.icon className="h-5 w-5" />
                      <span>{item.title}</span>
                    </NavLink>
                  </SidebarMenuButton>
                </SidebarMenuItem>
              ))}
            </SidebarMenu>
          </SidebarGroupContent>
        </SidebarGroup>
      </SidebarContent>
    </Sidebar>
  );
}
