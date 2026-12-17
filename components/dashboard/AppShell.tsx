'use client';

import { useEffect, useState } from 'react';
import { usePathname } from 'next/navigation';
import { Lock } from 'lucide-react';
import { logoutUser } from '@/lib/api';
import { clearAuth, getUser, type Role, type SessionUser } from '@/lib/auth';
import { getCachedFeatures, getFeatures, isPathEnabled, type FeatureMap } from '@/lib/features';
import Sidebar from './Sidebar';
import Topbar from './Topbar';
import { PageTitleProvider } from './PageTitleContext';

const COLLAPSE_STORAGE_KEY = 'sqr.sidebarCollapsed';

interface AppShellProps {
  role: Role;
  children: React.ReactNode;
}

export default function AppShell({ role, children }: AppShellProps) {
  const [user, setUser] = useState<SessionUser | null>(null);
  const [sidebarOpen, setSidebarOpen] = useState(false);
  const [collapsed, setCollapsed] = useState(false);
  const [features, setFeatures] = useState<FeatureMap>({});
  const pathname = usePathname();

  useEffect(() => {
    setUser(getUser());
    setCollapsed(localStorage.getItem(COLLAPSE_STORAGE_KEY) === '1');
    setFeatures(getCachedFeatures());
    getFeatures()
      .then(setFeatures)
      .catch(() => {});
  }, []);

  const toggleCollapsed = () => {
    setCollapsed((prev) => {
      const next = !prev;
      localStorage.setItem(COLLAPSE_STORAGE_KEY, next ? '1' : '0');
      return next;
    });
  };

  const handleLogout = async () => {
    try {
      await logoutUser();
    } catch {
      // Even if the backend call fails, clear the local session so the user
      // isn't stuck signed in on a dead token.
    } finally {
      clearAuth();
      // Hard navigation (not router.replace) — guarantees a clean reload of
      // the public shell instead of racing the 401 interceptor's own
      // window.location redirect or leaving stale client-side state behind.
      window.location.href = '/';
    }
  };

  return (
    // Fixed-height, non-scrolling shell: sidebar and topbar stay put, only
    // <main> scrolls. (Previously the whole document scrolled, which
    // carried the sidebar/topbar away with the page on any tall panel.)
    <PageTitleProvider>
      <div className="flex h-screen overflow-hidden bg-canvas">
        <Sidebar
          role={role}
          features={features}
          open={sidebarOpen}
          collapsed={collapsed}
          onToggleCollapsed={toggleCollapsed}
          onClose={() => setSidebarOpen(false)}
          onLogout={handleLogout}
        />

        <div className="flex h-screen flex-1 flex-col overflow-hidden">
          <Topbar user={user} onOpenSidebar={() => setSidebarOpen(true)} onLogout={handleLogout} />
          <main className="scrollbar-thin flex-1 overflow-y-auto p-4 sm:p-6">
            {isPathEnabled(pathname, features) ? (
              children
            ) : (
              <div className="card-premium flex flex-col items-center gap-2 px-4 py-16 text-center">
                <Lock size={24} className="text-slate-400" />
                <p className="text-sm font-semibold text-slate-900">This feature is not included in your school&apos;s plan</p>
                <p className="text-xs text-slate-500">Please contact your software provider to add it.</p>
              </div>
            )}
          </main>
        </div>
      </div>
    </PageTitleProvider>
  );
}
