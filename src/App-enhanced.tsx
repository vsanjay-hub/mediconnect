import { Toaster } from "@/components/ui/toaster";
import { Toaster as Sonner } from "@/components/ui/sonner";
import { TooltipProvider } from "@/components/ui/tooltip";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { BrowserRouter, Routes, Route } from "react-router-dom";
import { AuthProvider } from "@/hooks/useAuth-enhanced";
import { ProtectedRoute } from "@/components/ProtectedRoute";
import { FloatingChatBot } from "@/components/ui/floating-chatbot";
import Index from "./pages/Index";
import Auth from "./pages/Auth-enhanced";
import Appointments from "./pages/Appointments";
import MedicalReport from "./pages/MedicalReport";
import MedicineReminder from "./pages/MedicineReminder";
import HealthTracker from "./pages/HealthTracker";
import FamilyAccess from "./pages/FamilyAccess";
import DietPlans from "./pages/DietPlans";
import HealthPlans from "./pages/HealthPlans";
import Insurance from "./pages/Insurance";
import Billing from "./pages/Billing";
import PrescriptionRefilling from "./pages/PrescriptionRefilling";
import EmergencyContacts from "./pages/EmergencyContacts";
import HospitalInfo from "./pages/HospitalInfo";
import Admin from "./pages/Admin";
import NotFound from "./pages/NotFound";

const queryClient = new QueryClient();

const App = () => (
  <QueryClientProvider client={queryClient}>
    <AuthProvider>
      <TooltipProvider>
        <Toaster />
        <Sonner />
        <BrowserRouter>
          <Routes>
            <Route path="/" element={<Index />} />
            <Route path="/auth" element={<Auth />} />
            <Route path="/appointments" element={
              <ProtectedRoute><Appointments /></ProtectedRoute>
            } />
            <Route path="/medical-report" element={
              <ProtectedRoute><MedicalReport /></ProtectedRoute>
            } />
            <Route path="/medicine-reminder" element={
              <ProtectedRoute><MedicineReminder /></ProtectedRoute>
            } />
            <Route path="/health-tracker" element={
              <ProtectedRoute><HealthTracker /></ProtectedRoute>
            } />
            <Route path="/family-access" element={
              <ProtectedRoute><FamilyAccess /></ProtectedRoute>
            } />
            <Route path="/diet-plans" element={
              <ProtectedRoute><DietPlans /></ProtectedRoute>
            } />
            <Route path="/health-plans" element={
              <ProtectedRoute><HealthPlans /></ProtectedRoute>
            } />
            <Route path="/insurance" element={
              <ProtectedRoute><Insurance /></ProtectedRoute>
            } />
            <Route path="/billing" element={
              <ProtectedRoute><Billing /></ProtectedRoute>
            } />
            <Route path="/prescription-refilling" element={
              <ProtectedRoute><PrescriptionRefilling /></ProtectedRoute>
            } />
            <Route path="/emergency-contacts" element={
              <ProtectedRoute><EmergencyContacts /></ProtectedRoute>
            } />
            <Route path="/hospital-info" element={
              <ProtectedRoute><HospitalInfo /></ProtectedRoute>
            } />
            <Route path="/admin" element={
              <ProtectedRoute><Admin /></ProtectedRoute>
            } />
            {/* ADD ALL CUSTOM ROUTES ABOVE THE CATCH-ALL "*" ROUTE */}
            <Route path="*" element={<NotFound />} />
          </Routes>
          <FloatingChatBot />
        </BrowserRouter>
      </TooltipProvider>
    </AuthProvider>
  </QueryClientProvider>
);

export default App;
