import { Toaster } from "@/components/ui/toaster";
import { Toaster as Sonner } from "@/components/ui/sonner";
import { TooltipProvider } from "@/components/ui/tooltip";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { BrowserRouter, Routes, Route } from "react-router-dom";
import { Layout } from "./components/Layout";
import Dashboard from "./pages/Dashboard";
import Customers from "./pages/Customers";
import Vehicles from "./pages/Vehicles";
import JobCards from "./pages/JobCards";
import Mechanics from "./pages/Mechanics";
import SpareParts from "./pages/SpareParts";
import Purchasing from "./pages/Purchasing";
import Billing from "./pages/Billing";
import Warranty from "./pages/Warranty";
import NotFound from "./pages/NotFound";
import NewJobCard from "./pages/NewJobCard";
import Settings from "./pages/Settings";
import { SettingsProvider } from "./context/SettingsContext";

const queryClient = new QueryClient();

const App = () => (
  <QueryClientProvider client={queryClient}>
    <TooltipProvider>
      <SettingsProvider>
        <Toaster />
        <Sonner />
        <BrowserRouter>
          <Layout>
            <Routes>
              <Route path="/" element={<Dashboard />} />
              <Route path="/customers" element={<Customers />} />
              <Route path="/vehicles" element={<Vehicles />} />
              <Route path="/job-cards" element={<JobCards />} />
              <Route path="/job-card/new" element={<NewJobCard />} />
              <Route path="/mechanics" element={<Mechanics />} />
              <Route path="/spare-parts" element={<SpareParts />} />
              <Route path="/purchasing" element={<Purchasing />} />
              <Route path="/billing" element={<Billing />} />
              <Route path="/warranty" element={<Warranty />} />
              <Route path="/settings" element={<Settings />} />
              {/* ADD ALL CUSTOM ROUTES ABOVE THE CATCH-ALL "*" ROUTE */}
              <Route path="*" element={<NotFound />} />
            </Routes>
          </Layout>
        </BrowserRouter>
      </SettingsProvider>
    </TooltipProvider>
  </QueryClientProvider>
);

export default App;
