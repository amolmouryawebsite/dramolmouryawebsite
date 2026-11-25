import { BrowserRouter, Routes, Route, useLocation, Outlet, Navigate } from "react-router-dom";
import { useEffect, Suspense, lazy } from "react";
import { initAttributionTracking } from "./utils/attribution";
import { prefetchAllRoutes } from "./utils/prefetch";
import { HelmetProvider } from "react-helmet-async";

import Navbar from './components/Navbar'
import Footer from './components/Footer'
import FloatingWhatsApp from './components/FloatingWhatsApp'
import Home from './pages/Home'

// Network resilience: retry lazy import once if a slow mobile connection momentarily drops
const lazyRetry = (importFn) =>
  lazy(async () => {
    try {
      return await importFn();
    } catch {
      // Automatic retry after 1s for slow mobile networks
      await new Promise((resolve) => setTimeout(resolve, 1000));
      return await importFn();
    }
  });

const About = lazyRetry(() => import("./pages/About"));
const Programs = lazyRetry(() => import("./pages/Programs"));
const Reviews = lazyRetry(() => import("./pages/Reviews"));
const Contact = lazyRetry(() => import("./pages/Contact"));
const Workshop = lazyRetry(() => import("./pages/Workshop"));

function ScrollToAnchor() {
  const { hash, pathname } = useLocation();

  useEffect(() => {
    if (hash) {
      const id = hash.replace('#', '');
      const element = document.getElementById(id);
      if (element) {
        element.scrollIntoView({ behavior: 'smooth' });
      }
    } else {
      window.scrollTo(0, 0);
    }

    // Google Analytics 4: Client-side route transition tracking
    if (typeof window !== 'undefined' && typeof window.gtag === 'function') {
      window.gtag('config', 'G-1PQEMSKQYW', {
        page_path: pathname + (hash || ''),
      });
    }
  }, [hash, pathname]);

  return null;
}

function PublicLayout() {
  return (
    <>
      <Navbar />
      <Outlet />
      <Footer />
      <FloatingWhatsApp />
    </>
  );
}

const LoadingFallback = () => (
  <div className="fixed inset-x-0 top-0 z-[9999] h-1 overflow-hidden bg-transparent pointer-events-none" aria-hidden="true">
    <div className="h-full w-full bg-linear-to-r from-gold/0 via-gold to-gold/0 animate-pulse" />
  </div>
);

function App() {
  useEffect(() => {
    initAttributionTracking();

    // Warm up and prefetch all secondary route chunks during browser idle time
    if (typeof window !== "undefined") {
      const runPrefetch = () => {
        prefetchAllRoutes();
      };
      if ("requestIdleCallback" in window) {
        window.requestIdleCallback(runPrefetch, { timeout: 1500 });
      } else {
        setTimeout(runPrefetch, 800);
      }
    }
  }, []);

  return (
    <HelmetProvider>
      <BrowserRouter>
        <ScrollToAnchor />
        <div className="min-h-screen w-full overflow-x-hidden bg-background text-foreground">
          <Suspense fallback={<LoadingFallback />}>
            <Routes>
              <Route element={<PublicLayout />}>
                <Route path="/" element={<Home />} />
                <Route path="/about/*" element={<About />} />
                <Route path="/programs/*" element={<Programs />} />
                <Route path="/services/*" element={<Navigate to="/programs" replace />} />
                <Route path="/courses/*" element={<Navigate to="/programs" replace />} />
                <Route path="/contact-us/*" element={<Navigate to="/contact" replace />} />
                <Route path="/contact us/*" element={<Navigate to="/contact" replace />} />
                <Route path="/contact%20us/*" element={<Navigate to="/contact" replace />} />
                <Route path="/contact-details/*" element={<Navigate to="/contact" replace />} />
                <Route path="/contact details/*" element={<Navigate to="/contact" replace />} />
                <Route path="/contact%20details/*" element={<Navigate to="/contact" replace />} />
                <Route path="/about-us/*" element={<Navigate to="/about" replace />} />
                <Route path="/about us/*" element={<Navigate to="/about" replace />} />
                <Route path="/reviews/*" element={<Reviews />} />
                <Route path="/contact/*" element={<Contact />} />
                <Route path="/workshop" element={<Workshop />} />
                <Route path="*" element={<Navigate to="/" replace />} />
              </Route>
            </Routes>
          </Suspense>
        </div>
      </BrowserRouter>
    </HelmetProvider>
  );
}

export default App;