import {Suspense, lazy, useEffect, useState} from 'react';
import {AmbientMusicControl} from './components/AmbientMusicControl';
import {FloatingWhatsApp} from './components/FloatingWhatsApp';
import {Footer} from './components/Footer';
import {Header} from './components/Header';
import {SeoHead} from './components/SeoHead';
import {getInstrumentByPath} from './data/instruments';
import {Link, RouterProvider, useRouter} from './lib/router';
import {HomePage} from './pages/HomePage';

const AboutPage = lazy(() =>
  import('./pages/AboutPage').then((m) => ({default: m.AboutPage}))
);
const ContactPage = lazy(() =>
  import('./pages/ContactPage').then((m) => ({default: m.ContactPage}))
);
const InstrumentDetailPage = lazy(() =>
  import('./pages/InstrumentDetailPage').then((m) => ({default: m.InstrumentDetailPage}))
);
const InstrumentsCatalogPage = lazy(() =>
  import('./pages/InstrumentsCatalogPage').then((m) => ({default: m.InstrumentsCatalogPage}))
);
const MaterialsPage = lazy(() =>
  import('./pages/MaterialsPage').then((m) => ({default: m.MaterialsPage}))
);
const MethodologyPage = lazy(() =>
  import('./pages/MethodologyPage').then((m) => ({default: m.MethodologyPage}))
);
const ModalitiesPage = lazy(() =>
  import('./pages/ModalitiesPage').then((m) => ({default: m.ModalitiesPage}))
);

function AppShell() {
  const {pathname} = useRouter();
  const [quotaExceeded, setQuotaExceeded] = useState(false);

  useEffect(() => {
    const handleQuotaExceeded = () => setQuotaExceeded(true);
    window.addEventListener('gmp-quota-exceeded', handleQuotaExceeded);
    return () => {
      window.removeEventListener('gmp-quota-exceeded', handleQuotaExceeded);
    };
  }, []);

  const renderPage = () => {
    if (pathname === '/') {
      return <HomePage quotaExceeded={quotaExceeded} />;
    }
    if (pathname === '/instrumentos') {
      return <InstrumentsCatalogPage />;
    }
    if (pathname === '/metodologia') {
      return <MethodologyPage />;
    }
    if (pathname === '/modalidades') {
      return <ModalitiesPage />;
    }
    if (pathname === '/sobre') {
      return <AboutPage />;
    }
    if (pathname === '/contato') {
      return <ContactPage quotaExceeded={quotaExceeded} />;
    }
    if (pathname === '/materiais-musicais') {
      return <MaterialsPage />;
    }

    const instrument = getInstrumentByPath(pathname);
    if (instrument) {
      return <InstrumentDetailPage instrument={instrument} />;
    }

    return (
      <section className="bg-white py-24">
        <div className="mx-auto max-w-2xl px-4 text-center sm:px-6">
          <p className="text-sm font-medium text-[#64748B]">Página não encontrada</p>
          <h1 className="mt-2 font-display text-3xl font-semibold text-[#0A192F] sm:text-4xl">
            Este endereço não existe no site.
          </h1>
          <p className="mt-4 text-base text-[#475569]">
            Você pode voltar para a página inicial ou conhecer os 10 cursos de instrumentos da
            Escola Professor Douglas.
          </p>
          <div className="mt-8 flex flex-wrap justify-center gap-3">
            <Link
              to="/"
              className="inline-flex min-h-[44px] items-center rounded-md bg-[#0A192F] px-5 py-2.5 text-sm font-medium text-white hover:bg-[#112647]"
            >
              Ir para o início
            </Link>
            <Link
              to="/instrumentos"
              className="inline-flex min-h-[44px] items-center rounded-md border border-slate-300 px-5 py-2.5 text-sm font-medium text-[#0A192F] hover:bg-[#F7F8FA]"
            >
              Ver instrumentos
            </Link>
          </div>
        </div>
      </section>
    );
  };

  return (
    <div className="flex min-h-screen flex-col bg-white text-[#1E293B]">
      <SeoHead pathname={pathname} />

      {quotaExceeded && (
        <div className="sticky top-0 z-50 border-b border-amber-200 bg-amber-50 px-4 py-2.5 text-center text-xs text-amber-900 shadow-sm md:text-sm">
          <span>
            Google Maps Platform quota reached. If you are the app owner, visit{' '}
            <a
              href="https://developers.google.com/maps/ai/ai-studio?utm_campaign=gmp_mcp_codeassist_v1_aistudio#quota_exceeded_errors"
              target="_blank"
              rel="noopener noreferrer"
              className="font-semibold text-amber-950 underline hover:text-amber-800"
            >
              maps developer site
            </a>{' '}
            for instructions to update your account.
          </span>
        </div>
      )}

      <Header />
      <main className="flex-1">
        <Suspense
          fallback={
            <div className="mx-auto max-w-6xl px-4 py-24 text-sm text-[#64748B] sm:px-6 lg:px-8">
              Carregando conteúdo...
            </div>
          }
        >
          {renderPage()}
        </Suspense>
      </main>
      <Footer />
      <AmbientMusicControl />
      <FloatingWhatsApp />
    </div>
  );
}

export default function App() {
  return (
    <RouterProvider>
      <AppShell />
    </RouterProvider>
  );
}
