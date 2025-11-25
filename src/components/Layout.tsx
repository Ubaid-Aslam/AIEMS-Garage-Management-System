import { SidebarProvider, SidebarTrigger } from "@/components/ui/sidebar";
import { AppSidebar } from "@/components/AppSidebar";
import { ReactNode } from "react";

interface LayoutProps {
  children: ReactNode;
}

export const Layout = ({ children }: LayoutProps) => {
  return (
    <SidebarProvider>
      <div className="min-h-screen flex w-full bg-background">
        <AppSidebar />
        <div className="flex-1 flex flex-col">
          <header className="h-20 border-b bg-card flex items-center px-6 shadow-sm">
            <div className="flex items-center gap-4">
              <SidebarTrigger className="mr-2" />
              <img
                src="/aiems-logo.png"
                alt="AIEMS logo"
                className="h-12 w-12 rounded-xl border bg-background object-contain p-1 shadow-sm"
              />
              <div>
                <p className="text-xs uppercase tracking-[0.3em] text-muted-foreground">AIEMS</p>
                <h1 className="text-xl font-semibold text-foreground">Garage Management System</h1>
              </div>
            </div>
          </header>
          <main className="flex-1 p-6 overflow-auto">
            {children}
          </main>
        </div>
      </div>
    </SidebarProvider>
  );
};
