
import { Toaster } from "@/components/ui/toaster";
import { Toaster as Sonner } from "@/components/ui/sonner";
import { TooltipProvider } from "@/components/ui/tooltip";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { BrowserRouter, Routes, Route } from "react-router-dom";
import { PlaybackProvider } from "@/contexts/PlaybackContext";
import { PlayerBar } from "@/components/PlayerBar";
import { MiniAppProvider } from "@/components/MiniAppProvider";
import { isMiniAppContext, optimizeForMiniApp } from "@/utils/miniAppConfig";
import { useEffect } from "react";
import Index from "./pages/Index";
import Song from "./pages/Song";
import Profile from "./pages/Profile";
import NotFound from "./pages/NotFound";
import "@/styles/miniapp.css";

const queryClient = new QueryClient({
  defaultOptions: {
    queries: {
      retry: 3,
      staleTime: 5 * 60 * 1000, // 5 minutes
    },
  },
});

const App = () => {
  console.log('🎵 App component rendering...')
  
  useEffect(() => {
    // Initialize mini-app optimizations
    optimizeForMiniApp();
    
    // Add meta tags for PWA/mini-app support
    const viewport = document.querySelector('meta[name="viewport"]');
    if (viewport) {
      viewport.setAttribute('content', 'width=device-width, initial-scale=1, maximum-scale=1, user-scalable=no, viewport-fit=cover');
    }
    
    // Add manifest link if it doesn't exist
    if (!document.querySelector('link[rel="manifest"]')) {
      const manifestLink = document.createElement('link');
      manifestLink.rel = 'manifest';
      manifestLink.href = '/manifest.json';
      document.head.appendChild(manifestLink);
    }
    
    // Add theme color for mobile browsers
    if (!document.querySelector('meta[name="theme-color"]')) {
      const themeColor = document.createElement('meta');
      themeColor.name = 'theme-color';
      themeColor.content = '#8b5cf6';
      document.head.appendChild(themeColor);
    }
  }, []);
  
  const isMiniApp = isMiniAppContext();
  
  return (
    <QueryClientProvider client={queryClient}>
      <TooltipProvider>
        <MiniAppProvider>
          <PlaybackProvider>
            <div className={`app-container ${isMiniApp ? 'miniapp-context miniapp-compact' : ''}`}>
              <BrowserRouter>
                <Routes>
                  <Route path="/" element={<Index />} />
                  <Route path="/song/:id" element={<Song />} />
                  <Route path="/profile/:address" element={<Profile />} />
                  <Route path="*" element={<NotFound />} />
                </Routes>
                {!isMiniApp && <PlayerBar />}
              </BrowserRouter>
            </div>
          </PlaybackProvider>
        </MiniAppProvider>
        <Toaster />
        <Sonner />
      </TooltipProvider>
    </QueryClientProvider>
  );
};

export default App;
