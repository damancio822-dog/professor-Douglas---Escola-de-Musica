import {ArrowRight, MessageCircle} from 'lucide-react';
import {buildWhatsAppUrl} from '../config/siteConfig';
import {TEACHER_BIO} from '../data/methodology';
import {Link} from '../lib/router';
import {TeacherPortraitSlot} from '../components/TeacherPortraitSlot';

export function AboutPage() {
  const whatsappUrl = buildWhatsAppUrl(
    'Olá, Douglas! Conheci sua trajetória pelo site e gostaria de conversar sobre as aulas de música.'
  );

  return (
    <section className="bg-white pt-12 pb-20 lg:pt-16 lg:pb-24">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 items-start gap-12 lg:grid-cols-12">
          <div className="lg:col-span-5">
            <TeacherPortraitSlot />
          </div>

          <div className="lg:col-span-7">
            <p className="text-sm font-medium text-[#475569]">Sobre o professor</p>
            <h1 className="mt-3 font-display text-[clamp(2.1rem,4vw,3.3rem)] font-semibold leading-[1.12] tracking-tight text-[#0A192F] text-balance">
              {TEACHER_BIO.title}
            </h1>

            <div className="mt-6 space-y-5 text-base leading-relaxed text-[#475569] sm:text-lg">
              {TEACHER_BIO.paragraphs.map((para, index) => (
                <p key={index}>{para}</p>
              ))}
            </div>

            <div className="mt-10 grid grid-cols-1 gap-6 border-t border-slate-200 pt-8 sm:grid-cols-2">
              <div>
                <h2 className="text-base font-semibold text-[#0A192F]">
                  Mais de 15 anos de ensino
                </h2>
                <p className="mt-2 text-sm leading-relaxed text-[#475569]">
                  Experiência construída no atendimento próximo a cada aluno, adaptando explicações,
                  exercícios e repertório à realidade de quem está aprendendo.
                </p>
              </div>
              <div>
                <h2 className="text-base font-semibold text-[#0A192F]">
                  Atuação presencial e online
                </h2>
                <p className="mt-2 text-sm leading-relaxed text-[#475569]">
                  Aulas presenciais em Itapevi, no Jardim São Luís, e aulas online estruturadas para
                  quem estuda de outras cidades.
                </p>
              </div>
            </div>

            <div className="mt-10 flex flex-wrap gap-3">
              <a
                href={whatsappUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex min-h-[44px] items-center gap-2 rounded-md bg-[#0A192F] px-6 py-3 text-sm font-medium text-white transition-colors hover:bg-[#112647]"
              >
                <MessageCircle className="h-4 w-4" aria-hidden="true" />
                <span>Falar com o Professor Douglas</span>
              </a>
              <Link
                to="/metodologia"
                className="inline-flex min-h-[44px] items-center gap-2 rounded-md border border-slate-300 bg-white px-5 py-3 text-sm font-medium text-[#0A192F] transition-colors hover:bg-[#F7F8FA]"
              >
                <span>Conhecer a metodologia</span>
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </Link>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
