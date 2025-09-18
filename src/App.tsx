import { Toaster } from "@/components/ui/toaster";
import { Toaster as Sonner } from "@/components/ui/sonner";
import { TooltipProvider } from "@/components/ui/tooltip";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { BrowserRouter, Routes, Route } from "react-router-dom";
import { EditProvider } from "@/contexts/EditContext";
import Index from "./pages/Index";
import Create from "./pages/Create";
import Chat from "./pages/Chat";
import Assets from "./pages/Assets";
import MascotInfo from "./pages/MascotInfo";
import MyMascots from "./pages/MyMascots";
import Edit from "./pages/Edit";
import MascotGenerator from "./pages/MascotGenerator";
import OrganizationType from "./pages/OrganizationType";
import BrandInfo from "./pages/BrandInfo";
import IndustrySelection from "./pages/IndustrySelection";
import UserTypeSelection from "./pages/UserTypeSelection";
import MascotStyleSelection from "./pages/MascotStyleSelection";
import ColorSelection from "./pages/ColorSelection";
import MascotTypeSelection from "./pages/MascotTypeSelection";
import MascotOptionsSelection from "./pages/MascotOptionsSelection";
import GenerationResults from "./pages/GenerationResults";
import NotFound from "./pages/NotFound";

const queryClient = new QueryClient();

const App = () => (
  <QueryClientProvider client={queryClient}>
    <EditProvider>
      <TooltipProvider>
        <Toaster />
        <Sonner />
        <BrowserRouter>
          <Routes>
            <Route path="/" element={<Index />} />
            <Route path="/create" element={<Create />} />
            <Route path="/assets" element={<Assets />} />
            <Route path="/info" element={<MascotInfo />} />
            <Route path="/my-mascots" element={<MyMascots />} />
            <Route path="/edit" element={<Edit />} />
            <Route path="/mascot-generator" element={<MascotGenerator />} />
            <Route path="/organization-type" element={<OrganizationType />} />
            <Route path="/brand-info" element={<BrandInfo />} />
            <Route path="/industry-selection" element={<IndustrySelection />} />
            <Route path="/user-type-selection" element={<UserTypeSelection />} />
            <Route path="/mascot-style-selection" element={<MascotStyleSelection />} />
            <Route path="/color-selection" element={<ColorSelection />} />
            <Route path="/mascot-type-selection" element={<MascotTypeSelection />} />
            <Route path="/mascot-options-selection" element={<MascotOptionsSelection />} />
            <Route path="/generation-results" element={<GenerationResults />} />
            {/* ADD ALL CUSTOM ROUTES ABOVE THE CATCH-ALL "*" ROUTE */}
            <Route path="*" element={<NotFound />} />
          </Routes>
        </BrowserRouter>
      </TooltipProvider>
    </EditProvider>
  </QueryClientProvider>
);

export default App;
