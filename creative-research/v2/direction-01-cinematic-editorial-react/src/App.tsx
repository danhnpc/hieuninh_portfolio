import { Suspense } from 'react';
import { RouterProvider, useRoute } from './router/Router';
import { ProjectPage, StoryboardPage } from './router/routes';
import { Header } from './components/Header';
import { Footer } from './components/Footer';
import { HomePage } from './pages/HomePage';
import { ArchivePage } from './pages/ArchivePage';
import { NotFoundPage } from './pages/NotFoundPage';

function RouteView() {
  const { route } = useRoute();
  switch (route.name) {
    case 'home': return <HomePage />;
    case 'work': return <ArchivePage />;
    case 'project': return <ProjectPage key={route.slug} slug={route.slug} />;
    case 'storyboard': return <StoryboardPage />;
    default: return <NotFoundPage />;
  }
}

export default function App() {
  return (
    <RouterProvider>
      <a className="skip-link" href="#main" onClick={(e) => { e.preventDefault(); const m = document.getElementById('main'); m?.focus(); m?.scrollIntoView(); }}>Skip to main content</a>
      <div className="shell">
        <Header />
        <main id="main" tabIndex={-1}>
          <Suspense fallback={<div className="route-fallback mono muted" role="status">Loading…</div>}>
            <RouteView />
          </Suspense>
        </main>
        <Footer />
      </div>
    </RouterProvider>
  );
}
