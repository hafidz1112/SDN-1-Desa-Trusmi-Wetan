'use client';

import React, { useState, useEffect, useCallback } from 'react';
import { usePathname, useRouter } from 'next/navigation';
import AdminSidebar from '@/components/AdminSidebar';
import AdminHeader from '@/components/AdminHeader';
import ScrollToTop from '@/components/ScrollToTop';
import AdminOnboardingTour, {
  ADMIN_TOUR_STEPS,
  OPEN_ADMIN_TOUR_EVENT,
  TOUR_HIDE_AUTO_KEY,
  TOUR_JUST_LOGGED_IN_KEY,
  TOUR_SEEN_KEY,
} from '@/components/AdminOnboardingTour';

export default function AdminLayout({ children }: { children: React.ReactNode }) {
  const pathname = usePathname();
  const router = useRouter();
  const [mobileSidebarOpen, setMobileSidebarOpen] = useState(false);
  const [adminUser, setAdminUser] = useState<{ nama: string; username: string } | null>(null);
  const [loading, setLoading] = useState(true);
  const [tourOpen, setTourOpen] = useState(false);
  const [tourStepIndex, setTourStepIndex] = useState(0);

  const isLoginPage = pathname === '/admin/login';

  const handleCloseTour = useCallback((dontShowAgain: boolean) => {
    setTourOpen(false);
    try {
      localStorage.setItem(TOUR_SEEN_KEY, '1');
      if (dontShowAgain) {
        localStorage.setItem(TOUR_HIDE_AUTO_KEY, '1');
      } else {
        localStorage.removeItem(TOUR_HIDE_AUTO_KEY);
      }
    } catch {
      // Ignore storage access errors
    }
  }, []);

  useEffect(() => {
    const handleOpenTour = () => {
      setTourStepIndex(0);
      setTourOpen(true);
    };
    window.addEventListener(OPEN_ADMIN_TOUR_EVENT, handleOpenTour);
    return () => window.removeEventListener(OPEN_ADMIN_TOUR_EVENT, handleOpenTour);
  }, []);

  useEffect(() => {
    if (isLoginPage) {
      return;
    }

    // Check authentication
    fetch('/api/auth/me')
      .then((res) => {
        if (!res.ok) {
          router.push('/admin/login');
          return null;
        }
        return res.json();
      })
      .then((data) => {
        if (data && data.authenticated) {
          setAdminUser(data.user);
          try {
            const justLoggedIn = sessionStorage.getItem(TOUR_JUST_LOGGED_IN_KEY) === '1';
            const hideAuto = localStorage.getItem(TOUR_HIDE_AUTO_KEY) === '1';
            const hasSeen = localStorage.getItem(TOUR_SEEN_KEY) === '1';

            if (justLoggedIn) {
              sessionStorage.removeItem(TOUR_JUST_LOGGED_IN_KEY);
              if (!hideAuto) {
                setTourStepIndex(0);
                setTourOpen(true);
              }
            } else if (!hasSeen && !hideAuto) {
              setTourStepIndex(0);
              setTourOpen(true);
            }
          } catch {
            // Ignore storage access errors
          }
        }
        setLoading(false);
      })
      .catch(() => {
        router.push('/admin/login');
      });
  }, [pathname, isLoginPage, router]);

  if (isLoginPage) {
    return <>{children}</>;
  }

  if (loading) {
    return (
      <div className="min-h-screen bg-slate-100 flex items-center justify-center">
        <div className="flex flex-col items-center gap-3">
          <div className="w-8 h-8 border-4 border-blue-600 border-t-transparent rounded-full animate-spin"></div>
          <p className="text-sm text-slate-500 font-medium">Memverifikasi sesi admin...</p>
        </div>
      </div>
    );
  }

  const activeTourStep = tourOpen ? ADMIN_TOUR_STEPS[tourStepIndex] : null;

  return (
    <div className="min-h-screen bg-slate-50 flex">
      {/* Desktop Sidebar */}
      <div className="hidden lg:block w-64 flex-shrink-0 print:hidden">
        <div className="fixed top-0 bottom-0 w-64 z-50">
          <AdminSidebar
            highlightGroup={activeTourStep?.highlightGroup}
            highlightHref={activeTourStep?.highlightHref}
          />
        </div>
      </div>

      {/* Mobile Drawer Sidebar */}
      {mobileSidebarOpen && (
        <div className="fixed inset-0 z-50 lg:hidden flex print:hidden">
          <div
            className="fixed inset-0 bg-slate-900/60 backdrop-blur-sm transition-opacity"
            onClick={() => setMobileSidebarOpen(false)}
          />
          <div className="relative flex-1 flex flex-col max-w-xs w-full bg-slate-900 z-50">
            <AdminSidebar
              onCloseMobile={() => setMobileSidebarOpen(false)}
              highlightGroup={activeTourStep?.highlightGroup}
              highlightHref={activeTourStep?.highlightHref}
            />
          </div>
        </div>
      )}

      {/* Main Content Area */}
      <div className="flex-1 flex flex-col min-w-0">
        <AdminHeader
          onToggleSidebar={() => setMobileSidebarOpen(!mobileSidebarOpen)}
          adminName={adminUser?.nama}
        />
        <main className="flex-1 p-4 sm:p-6 lg:p-8 max-w-7xl mx-auto w-full">
          {children}
        </main>
      </div>

      {/* Interactive Onboarding Tour Dialog */}
      {tourOpen && (
        <AdminOnboardingTour
          isOpen={tourOpen}
          stepIndex={tourStepIndex}
          adminName={adminUser?.nama}
          onStepChange={setTourStepIndex}
          onClose={handleCloseTour}
        />
      )}

      <ScrollToTop />
    </div>
  );
}
