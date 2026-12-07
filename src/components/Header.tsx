import {useEffect, useState} from 'react';
import {Menu, MessageCircle, X} from 'lucide-react';
import {buildWhatsAppUrl} from '../config/siteConfig';
import {Link, useRouter} from '../lib/router';
import {SchoolLogo} from './SchoolLogo';

const DESKTOP_NAV_ITEMS = [
  {label: 'Instrumentos', path: '/instrumentos'},
  {label: 'Metodologia', path: '/metodologia'},
  {label: 'Modalidades', path: '/modalidades'},
  {label: 'Sobre', path: '/sobre'},
  {label: 'Contato', path: '/contato'},
];

const MOBILE_NAV_ITEMS = [{label: 'Início', path: '/'}, ...DESKTOP_NAV_ITEMS];

export function Header() {
  const {pathname} = useRouter();
  const [mobileOpen, setMobileOpen] = useState(false);

  useEffect(() => {
    setMobileOpen(false);
  }, [pathname]);

  const ctaUrl = buildWhatsAppUrl(
    'Olá, Douglas! Conheci seu site e quero aprender música. Gostaria de informações sobre as aulas.'
  );

  return (
    <header className="sticky top-0 z-40 border-b border-slate-200/90 bg-white/95 backdrop-blur-md">
      <div className="mx-auto flex h-16 max-w-6xl items-center justify-between gap-8 px-4 sm:px-6 lg:h-[76px] lg:px-8">
        {/* Zona 1: Logotipo oficial em linha única */}
        <Link to="/" className="transition-opacity hover:opacity-85 whitespace-nowrap shrink-0">
          <SchoolLogo variant="light" />
        </Link>

        {/* Zona 2: Navegação limpa em linha única */}
        <nav aria-label="Navegação principal" className="hidden items-center gap-7 lg:flex">
          {DESKTOP_NAV_ITEMS.map((item) => {
            const isActive =
              pathname === item.path ||
              (item.path === '/instrumentos' && pathname.startsWith('/aula-de-'));
            return (
              <Link
                key={item.path}
                to={item.path}
                className={`relative py-1.5 text-sm font-medium transition-colors whitespace-nowrap shrink-0 ${
                  isActive ? 'text-[#0A192F]' : 'text-[#475569] hover:text-[#0A192F]'
                }`}
              >
                {item.label}
                <span
                  aria-hidden="true"
                  className={`absolute inset-x-0 bottom-0 h-[1.5px] origin-left bg-[#B8863B] transition-transform duration-200 ${
                    isActive ? 'scale-x-100' : 'scale-x-0'
                  }`}
                />
              </Link>
            );
          })}
        </nav>

        {/* Zona 3: Ação principal + botão de menu mobile */}
        <div className="flex items-center gap-3 shrink-0">
          <a
            href={ctaUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="hidden min-h-[42px] items-center gap-2 rounded-md bg-[#0A192F] px-4 py-2 text-sm font-medium text-white shadow-sm transition-colors hover:bg-[#13294B] whitespace-nowrap shrink-0 sm:inline-flex"
          >
            <MessageCircle className="h-4 w-4 text-[#DDB163]" aria-hidden="true" />
            <span>Quero aprender música</span>
          </a>

          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            aria-expanded={mobileOpen}
            aria-controls="mobile-navigation-drawer"
            aria-label={mobileOpen ? 'Fechar menu' : 'Abrir menu'}
            className="inline-flex h-11 w-11 items-center justify-center rounded-md border border-slate-200 text-[#0A192F] transition-colors hover:bg-[#F7F8FA] lg:hidden"
          >
            {mobileOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </div>
      </div>

      {/* Menu Mobile */}
      {mobileOpen && (
        <div
          id="mobile-navigation-drawer"
          className="border-t border-slate-200 bg-white px-4 pb-6 pt-4 lg:hidden"
        >
          <nav aria-label="Navegação mobile" className="flex flex-col space-y-1">
            {MOBILE_NAV_ITEMS.map((item) => {
              const isActive =
                item.path === '/'
                  ? pathname === '/'
                  : pathname === item.path ||
                    (item.path === '/instrumentos' && pathname.startsWith('/aula-de-'));
              return (
                <Link
                  key={item.path}
                  to={item.path}
                  onClick={() => setMobileOpen(false)}
                  className={`flex min-h-[44px] items-center rounded-md px-3 text-base font-medium transition-colors ${
                    isActive
                      ? 'bg-[#F7F8FA] text-[#0A192F]'
                      : 'text-[#475569] hover:bg-[#F7F8FA] hover:text-[#0A192F]'
                  }`}
                >
                  {item.label}
                </Link>
              );
            })}
            <Link
              to="/materiais-musicais"
              onClick={() => setMobileOpen(false)}
              className="flex min-h-[44px] items-center rounded-md px-3 text-base font-medium text-[#475569] transition-colors hover:bg-[#F7F8FA] hover:text-[#0A192F]"
            >
              Materiais Musicais
            </Link>
          </nav>

          <div className="mt-4 border-t border-slate-200 pt-4">
            <a
              href={ctaUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="flex min-h-[44px] w-full items-center justify-center gap-2 rounded-md bg-[#0A192F] px-4 py-2.5 text-sm font-medium text-white transition-colors hover:bg-[#13294B]"
            >
              <MessageCircle className="h-4 w-4 text-[#DDB163]" aria-hidden="true" />
              <span>Quero aprender música</span>
            </a>
          </div>
        </div>
      )}
    </header>
  );
}
