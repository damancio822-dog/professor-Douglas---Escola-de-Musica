import {useState} from 'react';

const TEACHER_PHOTO_URL =
  '/assets/aistudio/WhatsApp_Image_2026-12-06_at_16.02.44_fab25924.jpeg';

export function TeacherPortraitSlot() {
  const [imgFailed, setImgFailed] = useState(false);

  if (imgFailed) {
    return (
      <div className="relative aspect-[4/5] w-full overflow-hidden rounded-lg border border-slate-200 bg-[#F7F8FA]">
        <div className="flex h-full w-full flex-col items-center justify-between p-8 text-center">
          <div className="w-full border-b border-slate-200 pb-4 text-left">
            <p className="text-xs font-medium tracking-wide text-[#64748B]">
              Professor Douglas — Escola de Música
            </p>
          </div>
          <div className="flex flex-col items-center">
            <div className="flex h-24 w-24 items-center justify-center rounded-full border border-slate-300 bg-white">
              <span className="font-display text-3xl font-semibold text-[#0A192F]">PD</span>
            </div>
            <p className="mt-6 font-display text-xl font-medium text-[#0A192F]">
              Professor Douglas
            </p>
          </div>
          <div className="w-full border-t border-slate-200 pt-4 text-left">
            <p className="text-xs text-[#64748B]">
              Mais de 15 anos de experiência no ensino musical · Itapevi, SP
            </p>
          </div>
        </div>
      </div>
    );
  }

  return (
    <figure className="relative aspect-[4/5] w-full overflow-hidden rounded-lg border border-slate-200 bg-[#0A192F]">
      <img
        src={TEACHER_PHOTO_URL}
        alt="Professor Douglas com violão no estúdio da escola de música em Itapevi"
        referrerPolicy="no-referrer"
        loading="lazy"
        decoding="async"
        onError={() => setImgFailed(true)}
        className="h-full w-full object-cover object-top"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 bottom-0 h-32 bg-gradient-to-t from-[#06101F]/90 via-[#06101F]/45 to-transparent"
      />
      <figcaption className="absolute inset-x-0 bottom-0 p-6 text-white">
        <p className="font-display text-lg font-medium leading-snug">Professor Douglas</p>
        <p className="mt-1 text-xs text-slate-200">
          Mais de 15 anos de ensino musical · Itapevi, SP
        </p>
      </figcaption>
    </figure>
  );
}
