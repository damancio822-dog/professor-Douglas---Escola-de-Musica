import {SCHOOL_INFO, buildGoogleMapsDirectionsUrl, buildWhatsAppUrl} from '../config/siteConfig';
import {INSTRUMENTS} from '../data/instruments';
import {Link} from '../lib/router';
import {SchoolLogo} from './SchoolLogo';

export function Footer() {
  const whatsappUrl = buildWhatsAppUrl(
    'Olá, Douglas! Conheci seu site e gostaria de informações sobre as aulas de música.'
  );

  return (
    <footer className="border-t border-slate-200 bg-[#0A192F] text-white">
      <div className="mx-auto max-w-6xl px-4 py-14 sm:px-6 lg:px-8 lg:py-16">
        <div className="grid grid-cols-1 gap-10 md:grid-cols-2 lg:grid-cols-12">
          {/* Identidade Institucional */}
          <div className="lg:col-span-4">
            <Link to="/" className="inline-flex transition-opacity hover:opacity-90">
              <SchoolLogo variant="dark" />
            </Link>
            <p className="mt-4 max-w-sm text-sm leading-relaxed text-slate-300">
              Ensino musical prático e personalizado com {SCHOOL_INFO.experienceYearsText.toLowerCase()}.
              Aulas presenciais em Itapevi e atendimento online para alunos de outras cidades.
            </p>
            <div className="mt-6 space-y-1.5 text-sm text-slate-300">
              <p>{SCHOOL_INFO.address.fullFormatted}</p>
              <p className="text-slate-400">Referência: {SCHOOL_INFO.address.reference}</p>
              <p className="pt-1">
                WhatsApp:{' '}
                <a
                  href={whatsappUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="font-medium text-white underline decoration-slate-500 underline-offset-4 transition-colors hover:decoration-white"
                >
                  {SCHOOL_INFO.contact.phoneDisplay}
                </a>
              </p>
            </div>
          </div>

          {/* Navegação Institucional */}
          <div className="lg:col-span-3">
            <h2 className="font-sans text-sm font-semibold tracking-wide text-white">
              Escola
            </h2>
            <ul className="mt-4 space-y-2.5 text-sm text-slate-300">
              <li>
                <Link to="/" className="transition-colors hover:text-white">
                  Início
                </Link>
              </li>
              <li>
                <Link to="/instrumentos" className="transition-colors hover:text-white">
                  Todos os instrumentos
                </Link>
              </li>
              <li>
                <Link to="/metodologia" className="transition-colors hover:text-white">
                  Metodologia de ensino
                </Link>
              </li>
              <li>
                <Link to="/modalidades" className="transition-colors hover:text-white">
                  Aulas presenciais e online
                </Link>
              </li>
              <li>
                <Link to="/sobre" className="transition-colors hover:text-white">
                  Sobre o professor
                </Link>
              </li>
              <li>
                <Link to="/contato" className="transition-colors hover:text-white">
                  Localização e contato
                </Link>
              </li>
              <li>
                <Link to="/materiais-musicais" className="transition-colors hover:text-white">
                  Materiais Musicais
                </Link>
              </li>
            </ul>
          </div>

          {/* Cursos por Instrumento (Links internos SEO) */}
          <div className="lg:col-span-5">
            <h2 className="font-sans text-sm font-semibold tracking-wide text-white">
              Instrumentos em Itapevi e Online
            </h2>
            <ul className="mt-4 grid grid-cols-2 gap-x-6 gap-y-2.5 text-sm text-slate-300">
              {INSTRUMENTS.map((instrument) => (
                <li key={instrument.slug}>
                  <Link
                    to={instrument.path}
                    className="transition-colors hover:text-white"
                  >
                    Aula de {instrument.name}
                  </Link>
                </li>
              ))}
            </ul>
            <div className="mt-6 flex flex-wrap gap-4 border-t border-white/10 pt-5 text-sm">
              <a
                href={whatsappUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="font-medium text-white underline decoration-slate-500 underline-offset-4 hover:decoration-white"
              >
                Falar no WhatsApp
              </a>
              <a
                href={buildGoogleMapsDirectionsUrl()}
                target="_blank"
                rel="noopener noreferrer"
                className="font-medium text-slate-300 underline decoration-slate-600 underline-offset-4 hover:text-white hover:decoration-white"
              >
                Como chegar
              </a>
            </div>
          </div>
        </div>

        <div className="mt-12 flex flex-col gap-3 border-t border-white/10 pt-6 text-xs text-slate-400 sm:flex-row sm:items-center sm:justify-between">
          <p>
            {SCHOOL_INFO.name} · Parceiro:{' '}
            <a
              href="https://mensalflow.com"
              target="_blank"
              rel="noopener noreferrer"
              title="MensalFlow — Controle inteligente de cobranças e mensalidades"
              className="text-slate-300 underline decoration-slate-600 underline-offset-4 transition-colors hover:text-white hover:decoration-white"
            >
              MensalFlow (controle de cobranças)
            </a>
          </p>
          <p>
            {SCHOOL_INFO.address.shortFormatted} · WhatsApp {SCHOOL_INFO.contact.phoneDisplay}
          </p>
        </div>
      </div>
    </footer>
  );
}
