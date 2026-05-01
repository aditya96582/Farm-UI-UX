import { Toaster } from "@/components/ui/toaster";
import { Toaster as Sonner } from "@/components/ui/sonner";
import { TooltipProvider } from "@/components/ui/tooltip";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { BrowserRouter, Routes, Route } from "react-router-dom";
import { AuthProvider } from "@/contexts/AuthContext";
import { LanguageProvider } from "@/contexts/LanguageContext";
import Index from "./pages/Index";
import Auth from "./pages/Auth";
import AgriMindAI from "./pages/services/AgriMindAI";
import HydroSmart from "./pages/services/HydroSmart";
import MandiPulse from "./pages/services/MandiPulse";
import KrishiFin from "./pages/services/KrishiFin";
import TerraSense from "./pages/services/TerraSense";
import NotFound from "./pages/NotFound";

const queryClient = new QueryClient();

const App = () => (
  <QueryClientProvider client={queryClient}>
    <LanguageProvider>
      <AuthProvider>
        <TooltipProvider>
          <Toaster />
          <Sonner />
          <BrowserRouter>
            <Routes>
              <Route path="/" element={<Index />} />
              <Route path="/auth" element={<Auth />} />
              <Route path="/services/agrimind" element={<AgriMindAI />} />
              <Route path="/services/hydrosmart" element={<HydroSmart />} />
              <Route path="/services/mandipulse" element={<MandiPulse />} />
              <Route path="/services/krishifin" element={<KrishiFin />} />
              <Route path="/services/terrasense" element={<TerraSense />} />
              {/* ADD ALL CUSTOM ROUTES ABOVE THE CATCH-ALL "*" ROUTE */}
              <Route path="*" element={<NotFound />} />
            </Routes>
          </BrowserRouter>
        </TooltipProvider>
      </AuthProvider>
    </LanguageProvider>
  </QueryClientProvider>
);

export default App;
