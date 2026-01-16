import { Toaster } from "@/components/ui/toaster";
import { Toaster as Sonner } from "@/components/ui/sonner";
import { TooltipProvider } from "@/components/ui/tooltip";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { BrowserRouter, Routes, Route } from "react-router-dom";
import { UrlProvider } from "@/context/UrlContext";

import AppLayout from "@/layouts/AppLayout";
import RequireAuth from "@/components/RequireAuth";

import Landing from "@/pages/Landing";
import Features from "@/pages/Features";
import Auth from "@/pages/Auth";
import Dashboard from "@/pages/Dashboard";
import MyUrls from "@/pages/MyUrls";
import Analytics from "@/pages/Analytics";
import Link from "@/pages/Link";
import RedirectLink from "@/pages/RedirectLink";
import NotFound from "@/pages/NotFound";

const queryClient = new QueryClient();

const App = () => (
  <QueryClientProvider client={queryClient}>
    <BrowserRouter>
      <UrlProvider>
        <TooltipProvider>
          <Toaster />
          <Sonner />
          <Routes>
            <Route element={<AppLayout />}>
              <Route path="/" element={<Landing />} />
              <Route path="/features" element={<Features />} />
              <Route path="/auth" element={<Auth />} />
              <Route
                path="/dashboard"
                element={
                  <RequireAuth>
                    <Dashboard />
                  </RequireAuth>
                }
              />
              <Route
                path="/my-urls"
                element={
                  <RequireAuth>
                    <MyUrls />
                  </RequireAuth>
                }
              />
              <Route
                path="/analytics"
                element={
                  <RequireAuth>
                    <Analytics />
                  </RequireAuth>
                }
              />
              <Route
                path="/link/:id"
                element={
                  <RequireAuth>
                    <Link />
                  </RequireAuth>
                }
              />
            </Route>
            <Route path="/:id" element={<RedirectLink />} />
            <Route path="*" element={<NotFound />} />
          </Routes>
        </TooltipProvider>
      </UrlProvider>
    </BrowserRouter>
  </QueryClientProvider>
);

export default App;