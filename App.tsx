import { Toaster } from "@/components/ui/toaster";
import { Toaster as Sonner } from "@/components/ui/sonner";
import { TooltipProvider } from "@/components/ui/tooltip";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { BrowserRouter, Routes, Route } from "react-router-dom";
import { LanguageProvider } from "@/contexts/LanguageContext";
import { AdminAuthProvider } from "@/contexts/AdminAuthContext";
import ScrollToTop from "@/components/layout/ScrollToTop";
import AdminProtectedRoute from "@/components/admin/AdminProtectedRoute";

import Index from "./pages/Index";
import Presentation from "./pages/Presentation";
import Bureau from "./pages/Bureau";
import Commissions from "./pages/Commissions";
import Sessions from "./pages/Sessions";
import Textes from "./pages/Textes";
import Actualites from "./pages/Actualites";
import ArticleDetail from "./pages/ArticleDetail";
import Galerie from "./pages/Galerie";
import Contact from "./pages/Contact";
import NotFound from "./pages/NotFound";

// Admin pages
import AdminLogin from "./pages/admin/AdminLogin";
import AdminDashboard from "./pages/admin/AdminDashboard";
import AdminSlides from "./pages/admin/AdminSlides";
import AdminArticles from "./pages/admin/AdminArticles";
import AdminDocuments from "./pages/admin/AdminDocuments";
import AdminBureau from "./pages/admin/AdminBureau";
import AdminCouncilors from "./pages/admin/AdminCouncilors";
import AdminCommissions from "./pages/admin/AdminCommissions";

const queryClient = new QueryClient();

const App = () => (
  <QueryClientProvider client={queryClient}>
    <LanguageProvider>
      <AdminAuthProvider>
        <TooltipProvider>
          <Toaster />
          <Sonner />
          <BrowserRouter>
            <ScrollToTop />
            <Routes>
              <Route path="/" element={<Index />} />
              <Route path="/presentation" element={<Presentation />} />
              <Route path="/bureau" element={<Bureau />} />
              <Route path="/commissions" element={<Commissions />} />
              <Route path="/sessions" element={<Sessions />} />
              <Route path="/textes" element={<Textes />} />
              <Route path="/actualites" element={<Actualites />} />
              <Route path="/actualites/:id" element={<ArticleDetail />} />
              <Route path="/galerie" element={<Galerie />} />
              <Route path="/contact" element={<Contact />} />
              
              {/* Admin routes - hidden from main navigation */}
              <Route path="/admin-secure-login-2024" element={<AdminLogin />} />
              <Route path="/admin-secure-panel-2024" element={
                <AdminProtectedRoute>
                  <AdminDashboard />
                </AdminProtectedRoute>
              } />
              <Route path="/admin-secure-panel-2024/slides" element={
                <AdminProtectedRoute>
                  <AdminSlides />
                </AdminProtectedRoute>
              } />
              <Route path="/admin-secure-panel-2024/articles" element={
                <AdminProtectedRoute>
                  <AdminArticles />
                </AdminProtectedRoute>
              } />
              <Route path="/admin-secure-panel-2024/documents" element={
                <AdminProtectedRoute>
                  <AdminDocuments />
                </AdminProtectedRoute>
              } />
              <Route path="/admin-secure-panel-2024/bureau" element={
                <AdminProtectedRoute>
                  <AdminBureau />
                </AdminProtectedRoute>
              } />
              <Route path="/admin-secure-panel-2024/councilors" element={
                <AdminProtectedRoute>
                  <AdminCouncilors />
                </AdminProtectedRoute>
              } />
              <Route path="/admin-secure-panel-2024/commissions" element={
                <AdminProtectedRoute>
                  <AdminCommissions />
                </AdminProtectedRoute>
              } />
              
              {/* ADD ALL CUSTOM ROUTES ABOVE THE CATCH-ALL "*" ROUTE */}
              <Route path="*" element={<NotFound />} />
            </Routes>
          </BrowserRouter>
        </TooltipProvider>
      </AdminAuthProvider>
    </LanguageProvider>
  </QueryClientProvider>
);

export default App;
