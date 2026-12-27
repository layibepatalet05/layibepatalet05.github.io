import { useEffect } from 'react';
import { AnimatePresence, MotionConfig, motion, useReducedMotion } from 'motion/react';
import { LangProvider, useLang } from './i18n';
import { RouterProvider, useRoute } from './lib/router';
import { Navbar } from './components/Navbar';
import { Footer } from './components/Footer';
import { Home } from './pages/Home';
import { InnerPage } from './pages/InnerPage';
import { ScrollProgress } from './components/ui/ScrollProgress';
import { BackToTop } from './components/ui/BackToTop';
import { EntryGate } from './components/EntryGate';
import { CursorFollower } from './components/CursorFollower';
import { useGlobalMagnetic } from './hooks/useMagnetic';

/** Full-screen curtain that sweeps away when a new page arrives, showing its name. */
function PageCurtain({ label }: { label: string }) {
  return (
    <motion.div
      aria-hidden
      className="pointer-events-none fixed inset-0 z-[70] grid place-items-center bg-night"
      initial={{ y: '0%' }}
      animate={{ y: '-100%' }}
      transition={{ duration: 0.75, delay: 0.25, ease: [0.76, 0, 0.24, 1] }}
    >
      <motion.span
        className="font-editorial text-6xl text-white italic sm:text-8xl"
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: [0, 1, 1], y: [20, 0, 0] }}
        transition={{ duration: 0.5, times: [0, 0.6, 1] }}
      >
        {label}
      </motion.span>
    </motion.div>
  );
}

function Shell() {
  const { t, lang } = useLang();
  const route = useRoute();
  const reduce = useReducedMotion();
  useGlobalMagnetic();

  const label = route.page === 'home' ? t.navGroups.home : t.pages[route.page].title;

  // Per-page document title (also refreshed when the language changes).
  useEffect(() => {
    document.title = route.page === 'home' ? t.meta.title : `${label} — ${t.meta.title}`;
  }, [route.page, label, t]);

  return (
    <>
      <a
        href="#main"
        className="sr-only focus:not-sr-only focus:fixed focus:top-3 focus:left-3 focus:z-[100] focus:rounded-lg focus:bg-accent focus:px-4 focus:py-2 focus:text-white"
      >
        {t.common.skipToContent}
      </a>
      <ScrollProgress />
      <Navbar />
      <AnimatePresence mode="wait" initial={false}>
        <motion.main
          key={route.page}
          id="main"
          tabIndex={-1}
          className="outline-none"
          initial={reduce ? { opacity: 0 } : { opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          exit={reduce ? { opacity: 0 } : { opacity: 0, y: -20 }}
          transition={{ duration: reduce ? 0.15 : 0.45, ease: [0.22, 1, 0.36, 1] }}
        >
          {route.page === 'home' ? <Home /> : <InnerPage page={route.page} />}
        </motion.main>
      </AnimatePresence>
      {!reduce && <PageCurtain key={`curtain-${route.page}`} label={label} />}
      <Footer />
      <BackToTop />
      <CursorFollower viewLabel={lang === 'fr' ? 'Voir' : 'View'} />
      <EntryGate />
    </>
  );
}

export default function App() {
  return (
    <MotionConfig reducedMotion="user">
      <LangProvider>
        <RouterProvider>
          <Shell />
        </RouterProvider>
      </LangProvider>
    </MotionConfig>
  );
}
