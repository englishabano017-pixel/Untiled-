import { useEffect, useRef, useState } from 'react';
import { onAuthStateChanged, type User } from 'firebase/auth';
import { auth } from './lib/firebase.ts';
import {
  fetchPublishedSiteOnce,
  subscribePublishedSite,
} from './lib/siteService.ts';
import { applySiteThemeToDocument } from './lib/theme.ts';
import { createDefaultSiteDocument, type SiteDocument } from './types/site.ts';
import { ErrorBoundary } from './components/ErrorBoundary.tsx';
import { PublicWebsite } from './components/PublicWebsite.tsx';
import { AdminLogin } from './components/AdminLogin.tsx';
import { AdminDashboard } from './components/admin/AdminDashboard.tsx';

function getInitialRoute(): 'public' | 'admin' {
  if (typeof window === 'undefined') return 'public';
  return window.location.pathname.startsWith('/admin') ? 'admin' : 'public';
}

export default function App() {
  const [route, setRoute] = useState<'public' | 'admin'>(getInitialRoute);
  const [user, setUser] = useState<User | null>(null);
  const [adminSessionToken, setAdminSessionToken] = useState<string | null>(null);
  const [siteDoc, setSiteDoc] = useState<SiteDocument>(() => createDefaultSiteDocument());
  const [activePageId, setActivePageId] = useState('home');
  const [liveBannerVersion, setLiveBannerVersion] = useState<number | null>(null);
  const initialVersionRef = useRef<number | null>(null);

  // Listen to URL back/forward navigation
  useEffect(() => {
    const onPopState = () => {
      setRoute(window.location.pathname.startsWith('/admin') ? 'admin' : 'public');
    };
    window.addEventListener('popstate', onPopState);
    return () => window.removeEventListener('popstate', onPopState);
  }, []);

  // Track Firebase Auth readiness
  useEffect(() => {
    const unsubscribe = onAuthStateChanged(auth, (firebaseUser) => {
      setUser(firebaseUser);
      if (!firebaseUser) {
        setAdminSessionToken(null);
      }
    });
    return unsubscribe;
  }, []);

  // Live global Firestore subscription (single compact doc read + real-time push)
  useEffect(() => {
    const unsubscribe = subscribePublishedSite((docData) => {
      setSiteDoc(docData);
      if (initialVersionRef.current === null) {
        initialVersionRef.current = docData.version;
      } else if (docData.version > initialVersionRef.current) {
        initialVersionRef.current = docData.version;
        setLiveBannerVersion(docData.version);
      }
    });
    return unsubscribe;
  }, []);

  // Additive Server-Sent Events live publish notification stream (zero polling)
  useEffect(() => {
    let source: EventSource | null = null;
    try {
      source = new EventSource('/api/live-stream');
      source.addEventListener('site_published', (event) => {
        try {
          const data = JSON.parse((event as MessageEvent<string>).data) as { version?: number };
          if (typeof data.version === 'number') {
            void fetchPublishedSiteOnce().then(({ data: latest, existsInCloud }) => {
              if (existsInCloud) {
                setSiteDoc(latest);
                if (
                  initialVersionRef.current === null ||
                  latest.version > initialVersionRef.current
                ) {
                  initialVersionRef.current = latest.version;
                  setLiveBannerVersion(latest.version);
                }
              }
            });
          }
        } catch {
          // Ignore malformed event payloads
        }
      });
    } catch {
      // Firestore onSnapshot remains active as primary live channel
    }
    return () => {
      source?.close();
    };
  }, []);

  // Keep global CSS variables, document title, meta description, and favicon synced
  useEffect(() => {
    applySiteThemeToDocument(siteDoc.siteSettings);
  }, [siteDoc.siteSettings]);

  function navigateTo(next: 'public' | 'admin') {
    const targetPath = next === 'admin' ? '/admin' : '/';
    if (window.location.pathname !== targetPath) {
      window.history.pushState({}, '', targetPath);
    }
    setRoute(next);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }

  return (
    <ErrorBoundary>
      {route === 'admin' ? (
        user && adminSessionToken ? (
          <AdminDashboard
            adminSessionToken={adminSessionToken}
            onExitAdmin={() => navigateTo('public')}
            onLoggedOut={() => {
              setAdminSessionToken(null);
              navigateTo('public');
            }}
            onPublishedLocally={(publishedDoc) => {
              initialVersionRef.current = publishedDoc.version;
              setSiteDoc(publishedDoc);
            }}
          />
        ) : (
          <AdminLogin
            user={user}
            logoUrl={siteDoc.siteSettings.logoUrl}
            siteTitle={siteDoc.siteSettings.title}
            onAuthenticated={(token) => setAdminSessionToken(token)}
            onBackToSite={() => navigateTo('public')}
          />
        )
      ) : (
        <PublicWebsite
          siteDoc={siteDoc}
          activePageId={activePageId}
          onSelectPage={setActivePageId}
          onOpenAdmin={() => navigateTo('admin')}
          liveBannerVersion={liveBannerVersion}
          onDismissLiveBanner={() => setLiveBannerVersion(null)}
        />
      )}
    </ErrorBoundary>
  );
}
