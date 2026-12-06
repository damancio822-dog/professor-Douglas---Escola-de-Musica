import React, {useEffect, useRef, useState} from 'react';
import {motion, useReducedMotion} from 'motion/react';
import {ArrowRight, MessageCircle} from 'lucide-react';
import {SCHOOL_INFO} from '../config/siteConfig';
import {INSTRUMENTS} from '../data/instruments';
import {Link} from '../lib/router';
import {InstrumentVisual} from './InstrumentVisual';

interface SheetFolioConfig {
  id: string;
  tempo: string;
  meter: string;
  chords: [string, string, string];
  topPercent: string;
  widthClass: string;
  duration: number;
  delay: number;
  startY: number;
  midY: number;
  endY: number;
  rotateStart: number;
  rotateEnd: number;
  peakOpacity: number;
  variant: 'treble' | 'chord' | 'rhythm';
}

interface FlyingInstrumentConfig {
  slug: string;
  name: string;
  path: string;
  topPercent: string;
  duration: number;
  delay: number;
  startY: number;
  midY: number;
  endY: number;
  rotateStart: number;
  rotateEnd: number;
  scale: number;
  peakOpacity: number;
}

const SHEET_FOLIOS: SheetFolioConfig[] = [
  {
    id: 'folio-1',
    tempo: 'Andante',
    meter: '4/4',
    chords: ['Cmaj7', 'Am7', 'G7'],
    topPercent: '8%',
    widthClass: 'w-40 sm:w-48 lg:w-52',
    duration: 25,
    delay: -4,
    startY: 16,
    midY: -12,
    endY: -34,
    rotateStart: -8,
    rotateEnd: 5,
    peakOpacity: 0.88,
    variant: 'treble',
  },
  {
    id: 'folio-2',
    tempo: 'Moderato',
    meter: '3/4',
    chords: ['Gmaj7', 'Em7', 'D7'],
    topPercent: '44%',
    widthClass: 'w-36 sm:w-44 lg:w-48',
    duration: 21,
    delay: -11,
    startY: 22,
    midY: -8,
    endY: -26,
    rotateStart: 7,
    rotateEnd: -8,
    peakOpacity: 0.82,
    variant: 'chord',
  },
  {
    id: 'folio-3',
    tempo: 'Allegretto',
    meter: '4/4',
    chords: ['Fmaj7', 'Dm7', 'C'],
    topPercent: '20%',
    widthClass: 'w-32 sm:w-36 lg:w-40',
    duration: 29,
    delay: -17,
    startY: -8,
    midY: 14,
    endY: -20,
    rotateStart: -11,
    rotateEnd: 4,
    peakOpacity: 0.56,
    variant: 'rhythm',
  },
  {
    id: 'folio-4',
    tempo: 'Cantabile',
    meter: '6/8',
    chords: ['D', 'A/C#', 'Bm7'],
    topPercent: '56%',
    widthClass: 'w-32 sm:w-40 lg:w-44',
    duration: 27,
    delay: -7,
    startY: 10,
    midY: -16,
    endY: -32,
    rotateStart: 9,
    rotateEnd: -5,
    peakOpacity: 0.65,
    variant: 'treble',
  },
];

const FLYING_INSTRUMENTS: FlyingInstrumentConfig[] = [
  {
    slug: 'violao',
    name: 'Violão',
    path: '/aula-de-violao-itapevi',
    topPercent: '12%',
    duration: 23,
    delay: -1,
    startY: -10,
    midY: 14,
    endY: -18,
    rotateStart: -6,
    rotateEnd: 7,
    scale: 1,
    peakOpacity: 0.96,
  },
  {
    slug: 'teclado',
    name: 'Teclado',
    path: '/aula-de-teclado-itapevi',
    topPercent: '34%',
    duration: 26,
    delay: -8,
    startY: 18,
    midY: -14,
    endY: 8,
    rotateStart: 5,
    rotateEnd: -6,
    scale: 0.96,
    peakOpacity: 0.92,
  },
  {
    slug: 'guitarra',
    name: 'Guitarra',
    path: '/aula-de-guitarra-itapevi',
    topPercent: '56%',
    duration: 22,
    delay: -14,
    startY: 12,
    midY: -20,
    endY: 10,
    rotateStart: -8,
    rotateEnd: 6,
    scale: 0.95,
    peakOpacity: 0.92,
  },
  {
    slug: 'bateria',
    name: 'Bateria',
    path: '/aula-de-bateria-itapevi',
    topPercent: '24%',
    duration: 28,
    delay: -19,
    startY: 8,
    midY: -12,
    endY: -24,
    rotateStart: 4,
    rotateEnd: -5,
    scale: 0.92,
    peakOpacity: 0.88,
  },
  {
    slug: 'violino',
    name: 'Violino',
    path: '/aula-de-violino-itapevi',
    topPercent: '48%',
    duration: 24,
    delay: -4,
    startY: -14,
    midY: 12,
    endY: -16,
    rotateStart: 7,
    rotateEnd: -7,
    scale: 0.94,
    peakOpacity: 0.9,
  },
  {
    slug: 'contrabaixo',
    name: 'Contrabaixo',
    path: '/aula-de-contrabaixo-itapevi',
    topPercent: '66%',
    duration: 30,
    delay: -11,
    startY: 16,
    midY: -8,
    endY: -20,
    rotateStart: -5,
    rotateEnd: 8,
    scale: 0.88,
    peakOpacity: 0.84,
  },
  {
    slug: 'cavaquinho',
    name: 'Cavaquinho',
    path: '/aula-de-cavaquinho-itapevi',
    topPercent: '16%',
    duration: 31,
    delay: -23,
    startY: 14,
    midY: -10,
    endY: 6,
    rotateStart: 8,
    rotateEnd: -4,
    scale: 0.88,
    peakOpacity: 0.82,
  },
  {
    slug: 'ukulele',
    name: 'Ukulele',
    path: '/aula-de-ukulele-itapevi',
    topPercent: '62%',
    duration: 25,
    delay: -20,
    startY: -6,
    midY: 16,
    endY: -12,
    rotateStart: -7,
    rotateEnd: 5,
    scale: 0.88,
    peakOpacity: 0.84,
  },
  {
    slug: 'viola-caipira',
    name: 'Viola Caipira',
    path: '/aula-de-viola-caipira-itapevi',
    topPercent: '38%',
    duration: 33,
    delay: -27,
    startY: 10,
    midY: -14,
    endY: -22,
    rotateStart: 6,
    rotateEnd: -6,
    scale: 0.9,
    peakOpacity: 0.82,
  },
  {
    slug: 'gaita-diatonica',
    name: 'Gaita Diatônica',
    path: '/aula-de-gaita-diatonica-itapevi',
    topPercent: '72%',
    duration: 27,
    delay: -6,
    startY: 6,
    midY: -14,
    endY: 8,
    rotateStart: -4,
    rotateEnd: 6,
    scale: 0.88,
    peakOpacity: 0.84,
  },
];

function InstrumentVectorIcon({
  slug,
  className = 'h-12 w-12 text-white',
}: {
  slug: string;
  className?: string;
}) {
  switch (slug) {
    case 'violao':
    case 'viola-caipira':
      return (
        <svg viewBox="0 0 64 64" className={className} fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
          <rect x="28" y="6" width="8" height="7" rx="1.5" />
          <line x1="30" y1="13" x2="30" y2="27" />
          <line x1="34" y1="13" x2="34" y2="27" />
          <path d="M32 26 C39 26, 42 31, 40 36 C38 40, 44 43, 43 50 C42 56, 37 58, 32 58 C27 58, 22 56, 21 50 C20 43, 26 40, 24 36 C22 31, 25 26, 32 26 Z" />
          <circle cx="32" cy="38" r="3.5" />
          <line x1="27" y1="49" x2="37" y2="49" />
        </svg>
      );
    case 'teclado':
      return (
        <svg viewBox="0 0 64 64" className={className} fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
          <rect x="8" y="20" width="48" height="24" rx="2.5" />
          <line x1="16" y1="20" x2="16" y2="44" />
          <line x1="24" y1="20" x2="24" y2="44" />
          <line x1="32" y1="20" x2="32" y2="44" />
          <line x1="40" y1="20" x2="40" y2="44" />
          <line x1="48" y1="20" x2="48" y2="44" />
          <rect x="14" y="20" width="4" height="14" fill="currentColor" />
          <rect x="22" y="20" width="4" height="14" fill="currentColor" />
          <rect x="38" y="20" width="4" height="14" fill="currentColor" />
          <rect x="46" y="20" width="4" height="14" fill="currentColor" />
        </svg>
      );
    case 'bateria':
      return (
        <svg viewBox="0 0 64 64" className={className} fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
          <circle cx="32" cy="40" r="13" />
          <circle cx="32" cy="40" r="5" />
          <rect x="12" y="29" width="12" height="7" rx="1.5" />
          <rect x="40" y="29" width="12" height="7" rx="1.5" />
          <line x1="18" y1="36" x2="15" y2="54" />
          <line x1="46" y1="36" x2="49" y2="54" />
          <ellipse cx="16" cy="18" rx="9" ry="2.2" />
          <line x1="16" y1="20" x2="16" y2="29" />
          <ellipse cx="48" cy="18" rx="9" ry="2.2" />
          <line x1="48" y1="20" x2="48" y2="29" />
        </svg>
      );
    case 'guitarra':
      return (
        <svg viewBox="0 0 64 64" className={className} fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
          <path d="M30 6 L35 6 L34 14 L30 14 Z" />
          <line x1="30" y1="14" x2="30" y2="29" />
          <line x1="34" y1="14" x2="34" y2="29" />
          <path d="M28 28 C23 25, 21 30, 23 35 C24 38, 19 42, 20 49 C21 55, 26 58, 33 57 C40 56, 44 51, 42 44 C41 40, 44 35, 40 31 C37 29, 35 32, 34 32" />
          <rect x="28" y="38" width="8" height="3" rx="0.8" fill="currentColor" />
          <rect x="28" y="45" width="8" height="3" rx="0.8" fill="currentColor" />
        </svg>
      );
    case 'violino':
      return (
        <svg viewBox="0 0 64 64" className={className} fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
          <circle cx="32" cy="8" r="2.5" />
          <line x1="30.5" y1="10.5" x2="30.5" y2="26" />
          <line x1="33.5" y1="10.5" x2="33.5" y2="26" />
          <path d="M32 25 C38 25, 41 29, 39 34 C37 37, 37 40, 40 43 C43 46, 42 56, 32 56 C22 56, 21 46, 24 43 C27 40, 27 37, 25 34 C23 29, 26 25, 32 25 Z" />
          <path d="M27 37 Q28 40 27 43" />
          <path d="M37 37 Q36 40 37 43" />
          <line x1="48" y1="12" x2="54" y2="54" strokeOpacity="0.75" />
        </svg>
      );
    case 'contrabaixo':
      return (
        <svg viewBox="0 0 64 64" className={className} fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
          <path d="M29 5 L35 6 L34 13 L30 13 Z" />
          <line x1="30.5" y1="13" x2="30.5" y2="30" />
          <line x1="33.5" y1="13" x2="33.5" y2="30" />
          <path d="M29 29 C24 26, 21 30, 23 36 C24 40, 19 44, 20 51 C21 57, 27 59, 33 58 C40 57, 44 52, 42 45 C40 40, 43 35, 39 31 C36 29, 35 32, 34 32" />
          <rect x="27" y="40" width="10" height="3.5" rx="1" fill="currentColor" />
          <line x1="27" y1="50" x2="37" y2="50" strokeWidth="2.2" />
        </svg>
      );
    case 'cavaquinho':
    case 'ukulele':
      return (
        <svg viewBox="0 0 64 64" className={className} fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
          <rect x="29" y="10" width="6" height="6" rx="1.2" />
          <line x1="30.5" y1="16" x2="30.5" y2="28" />
          <line x1="33.5" y1="16" x2="33.5" y2="28" />
          <path d="M32 28 C38 28, 40 32, 38 36 C37 39, 42 42, 41 48 C40 53, 36 55, 32 55 C28 55, 24 53, 23 48 C22 42, 27 39, 26 36 C24 32, 26 28, 32 28 Z" />
          <circle cx="32" cy="39" r="3" />
          <line x1="28" y1="48" x2="36" y2="48" />
        </svg>
      );
    case 'gaita-diatonica':
    default:
      return (
        <svg viewBox="0 0 64 64" className={className} fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
          <rect x="8" y="24" width="48" height="16" rx="3" />
          <rect x="12" y="29" width="40" height="6" rx="1" />
          {[15, 20, 25, 30, 35, 40, 45].map((x) => (
            <line key={x} x1={x} y1="29" x2={x} y2="35" />
          ))}
        </svg>
      );
  }
}

function AcousticWaveCanvas({
  pointerNorm,
  reducedMotion,
}: {
  pointerNorm: {x: number; y: number};
  reducedMotion: boolean;
}) {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const pointerRef = useRef(pointerNorm);
  pointerRef.current = pointerNorm;

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    let rafId = 0;
    let phase = 0;

    const resize = () => {
      const parent = canvas.parentElement;
      if (!parent) return;
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      const width = parent.clientWidth;
      const height = parent.clientHeight;
      canvas.width = Math.max(1, Math.floor(width * dpr));
      canvas.height = Math.max(1, Math.floor(height * dpr));
      canvas.style.width = `${width}px`;
      canvas.style.height = `${height}px`;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    };

    resize();
    window.addEventListener('resize', resize);

    const drawFrame = () => {
      const width = canvas.clientWidth;
      const height = canvas.clientHeight;
      ctx.clearRect(0, 0, width, height);

      // Malha harmônica sutil de precisão
      ctx.strokeStyle = 'rgba(255, 255, 255, 0.04)';
      ctx.lineWidth = 1;
      const step = 64;
      for (let x = 0; x < width; x += step) {
        ctx.beginPath();
        ctx.moveTo(x, 0);
        ctx.lineTo(x, height);
        ctx.stroke();
      }

      // Ondas acústicas ressonantes
      const waves = [
        {amp: 26, freq: 0.0055, speed: 1.0, yRatio: 0.34, alpha: 0.16},
        {amp: 18, freq: 0.0078, speed: 1.35, yRatio: 0.44, alpha: 0.12},
        {amp: 34, freq: 0.0042, speed: 0.72, yRatio: 0.56, alpha: 0.18},
        {amp: 14, freq: 0.0096, speed: 1.65, yRatio: 0.67, alpha: 0.1},
      ];

      waves.forEach((wave, idx) => {
        ctx.beginPath();
        const baseY = height * wave.yRatio + pointerRef.current.y * (10 + idx * 4);
        const shift = pointerRef.current.x * 24;
        for (let x = 0; x <= width; x += 6) {
          const envelope = Math.sin((x / width) * Math.PI);
          const y =
            baseY +
            Math.sin((x + shift) * wave.freq + phase * wave.speed + idx * 1.1) *
              wave.amp *
              (0.45 + envelope * 0.75);
          if (x === 0) ctx.moveTo(x, y);
          else ctx.lineTo(x, y);
        }
        ctx.strokeStyle = `rgba(226, 232, 240, ${wave.alpha})`;
        ctx.lineWidth = idx === 2 ? 1.4 : 1;
        ctx.stroke();
      });

      if (!reducedMotion) {
        phase += 0.018;
        rafId = window.requestAnimationFrame(drawFrame);
      }
    };

    drawFrame();

    return () => {
      window.removeEventListener('resize', resize);
      if (rafId) window.cancelAnimationFrame(rafId);
    };
  }, [reducedMotion]);

  return (
    <canvas
      ref={canvasRef}
      aria-hidden="true"
      className="pointer-events-none absolute inset-0 h-full w-full"
    />
  );
}

function SheetMusicFolioSvg({folio}: {folio: SheetFolioConfig}) {
  return (
    <div className="aspect-[3/4] w-full overflow-hidden rounded-[4px] border border-white/25 bg-[#FBFBFD]/95 p-3 shadow-[0_18px_40px_rgba(6,16,31,0.42)] sm:p-4">
      <div className="flex items-baseline justify-between border-b border-slate-200 pb-1.5">
        <span className="font-display text-[10px] italic font-medium text-[#0A192F] sm:text-xs">
          {folio.tempo}
        </span>
        <span className="text-[9px] font-semibold tracking-wider text-[#64748B] tabular-nums">
          {folio.meter}
        </span>
      </div>

      <div className="mt-2 flex items-center justify-between px-1 text-[9px] font-semibold text-[#0A192F] sm:text-[10px]">
        <span>{folio.chords[0]}</span>
        <span>{folio.chords[1]}</span>
        <span>{folio.chords[2]}</span>
      </div>

      <svg
        viewBox="0 0 180 180"
        className="mt-1 h-[74%] w-full"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        aria-hidden="true"
      >
        {[18, 25, 32, 39, 46].map((y) => (
          <line key={`s1-${y}`} x1="4" y1={y} x2="176" y2={y} stroke="#0A192F" strokeOpacity="0.28" strokeWidth="0.9" />
        ))}
        <path
          d="M14 48 C17 34, 15 16, 19 11 C23 7, 25 14, 21 22 C17 30, 10 35, 13 43 C15 49, 23 49, 24 42 C24 36, 18 35, 16 39"
          stroke="#0A192F"
          strokeWidth="1.5"
          strokeLinecap="round"
        />
        <line x1="92" y1="18" x2="92" y2="46" stroke="#0A192F" strokeOpacity="0.45" strokeWidth="1" />
        <line x1="175" y1="18" x2="175" y2="46" stroke="#0A192F" strokeOpacity="0.6" strokeWidth="1.2" />

        {folio.variant === 'treble' && (
          <g fill="#0A192F">
            <ellipse cx="42" cy="39" rx="4" ry="3" transform="rotate(-18 42 39)" />
            <line x1="45.5" y1="39" x2="45.5" y2="16" stroke="#0A192F" strokeWidth="1.3" />
            <ellipse cx="64" cy="32" rx="4" ry="3" transform="rotate(-18 64 32)" />
            <line x1="67.5" y1="32" x2="67.5" y2="12" stroke="#0A192F" strokeWidth="1.3" />
            <path d="M45.5 16 L67.5 12 L67.5 16 L45.5 20 Z" />
            <ellipse cx="110" cy="25" rx="4" ry="3" transform="rotate(-18 110 25)" />
            <line x1="106.5" y1="25" x2="106.5" y2="49" stroke="#0A192F" strokeWidth="1.3" />
            <ellipse cx="134" cy="32" rx="4" ry="3" transform="rotate(-18 134 32)" />
            <line x1="130.5" y1="32" x2="130.5" y2="53" stroke="#0A192F" strokeWidth="1.3" />
            <path d="M106.5 49 L130.5 53 L130.5 49 L106.5 45 Z" />
          </g>
        )}

        {folio.variant === 'chord' && (
          <g fill="#0A192F">
            <ellipse cx="44" cy="39" rx="4" ry="3" transform="rotate(-18 44 39)" />
            <ellipse cx="44" cy="32" rx="4" ry="3" transform="rotate(-18 44 32)" />
            <ellipse cx="44" cy="25" rx="4" ry="3" transform="rotate(-18 44 25)" />
            <line x1="47.5" y1="39" x2="47.5" y2="11" stroke="#0A192F" strokeWidth="1.3" />
            <ellipse cx="114" cy="32" rx="4" ry="3" transform="rotate(-18 114 32)" />
            <ellipse cx="114" cy="21.5" rx="4" ry="3" transform="rotate(-18 114 21.5)" />
            <line x1="110.5" y1="21.5" x2="110.5" y2="48" stroke="#0A192F" strokeWidth="1.3" />
            <ellipse cx="148" cy="28.5" rx="4" ry="3" transform="rotate(-18 148 28.5)" />
            <line x1="144.5" y1="28.5" x2="144.5" y2="51" stroke="#0A192F" strokeWidth="1.3" />
          </g>
        )}

        {folio.variant === 'rhythm' && (
          <g fill="#0A192F">
            {[38, 56, 74, 108, 128, 148].map((x, idx) => {
              const cy = idx % 2 === 0 ? 35.5 : 25;
              return (
                <g key={x}>
                  <ellipse cx={x} cy={cy} rx="3.8" ry="2.8" transform={`rotate(-18 ${x} ${cy})`} />
                  <line x1={x + 3.5} y1={cy} x2={x + 3.5} y2={cy - 20} stroke="#0A192F" strokeWidth="1.2" />
                </g>
              );
            })}
            <path d="M41.5 15.5 L77.5 15.5 L77.5 19 L41.5 19 Z" />
            <path d="M111.5 15.5 L151.5 15.5 L151.5 19 L111.5 19 Z" />
          </g>
        )}

        {[82, 89, 96, 103, 110].map((y) => (
          <line key={`s2-${y}`} x1="4" y1={y} x2="176" y2={y} stroke="#0A192F" strokeOpacity="0.28" strokeWidth="0.9" />
        ))}
        <path d="M40 74 Q60 64 78 74" stroke="#0A192F" strokeOpacity="0.7" strokeWidth="1.2" fill="none" />
        <g fill="#0A192F">
          <ellipse cx="42" cy="96" rx="4" ry="3" transform="rotate(-18 42 96)" />
          <line x1="45.5" y1="96" x2="45.5" y2="75" stroke="#0A192F" strokeWidth="1.3" />
          <ellipse cx="62" cy="89" rx="4" ry="3" transform="rotate(-18 62 89)" />
          <line x1="65.5" y1="89" x2="65.5" y2="72" stroke="#0A192F" strokeWidth="1.3" />
          <ellipse cx="108" cy="103" rx="4" ry="3" transform="rotate(-18 108 103)" />
          <line x1="111.5" y1="103" x2="111.5" y2="80" stroke="#0A192F" strokeWidth="1.3" />
          <ellipse cx="136" cy="96" rx="4" ry="3" transform="rotate(-18 136 96)" />
          <line x1="139.5" y1="96" x2="139.5" y2="76" stroke="#0A192F" strokeWidth="1.3" />
          <path d="M111.5 80 L139.5 76 L139.5 79.5 L111.5 83.5 Z" />
        </g>

        {[138, 145, 152, 159, 166].map((y) => (
          <line key={`s3-${y}`} x1="4" y1={y} x2="176" y2={y} stroke="#0A192F" strokeOpacity="0.24" strokeWidth="0.9" />
        ))}
        <line x1="176" y1="138" x2="176" y2="166" stroke="#0A192F" strokeOpacity="0.8" strokeWidth="2.2" />
        <g fill="#0A192F" fillOpacity="0.85">
          <ellipse cx="32" cy="152" rx="3.8" ry="2.8" transform="rotate(-18 32 152)" />
          <line x1="35.5" y1="152" x2="35.5" y2="131" stroke="#0A192F" strokeWidth="1.2" />
          <ellipse cx="88" cy="159" rx="3.8" ry="2.8" transform="rotate(-18 88 159)" />
          <line x1="91.5" y1="159" x2="91.5" y2="136" stroke="#0A192F" strokeWidth="1.2" />
          <ellipse cx="148" cy="145" rx="4" ry="3" fill="none" stroke="#0A192F" strokeWidth="1.4" transform="rotate(-18 148 145)" />
          <line x1="151.5" y1="145" x2="151.5" y2="125" stroke="#0A192F" strokeWidth="1.2" />
        </g>
      </svg>
    </div>
  );
}

export function HeroSheetMusicBanner({heroWhatsApp}: {heroWhatsApp: string}) {
  const prefersReducedMotion = useReducedMotion() ?? false;
  const containerRef = useRef<HTMLDivElement>(null);
  const [pointerNorm, setPointerNorm] = useState({x: 0, y: 0});
  const [hoveredInstrument, setHoveredInstrument] = useState<string | null>(null);

  const handleMouseMove = (e: React.MouseEvent<HTMLElement>) => {
    if (prefersReducedMotion || !containerRef.current) return;
    const rect = containerRef.current.getBoundingClientRect();
    const normX = (e.clientX - rect.left) / rect.width - 0.5;
    const normY = (e.clientY - rect.top) / rect.height - 0.5;
    setPointerNorm({x: normX, y: normY});
  };

  const handleMouseLeave = () => {
    setPointerNorm({x: 0, y: 0});
    setHoveredInstrument(null);
  };

  return (
    <section
      ref={containerRef}
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      className="relative overflow-hidden bg-[#06101F] text-white"
    >
      {/* Luz direcional institucional azul-marinho */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_72%_38%,rgba(27,56,100,0.58),rgba(6,16,31,0.96)_68%)]"
      />

      {/* Camada 1: Ondas acústicas e malha tecnológica em Canvas HiDPI */}
      <AcousticWaveCanvas pointerNorm={pointerNorm} reducedMotion={prefersReducedMotion} />

      {/* Camada 2: Pentagramas contínuos deslizando em segundo plano */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 overflow-hidden opacity-25"
      >
        <motion.svg
          viewBox="0 0 1600 560"
          preserveAspectRatio="none"
          className="h-full w-[200%] max-w-none"
          animate={prefersReducedMotion ? undefined : {x: ['0%', '-50%']}}
          transition={{duration: 34, repeat: Infinity, ease: 'linear'}}
        >
          {[0, 800].map((offsetX) => (
            <g key={offsetX} transform={`translate(${offsetX}, 0)`}>
              {[0, 9, 18, 27, 36].map((dy) => (
                <path
                  key={`wave-a-${dy}`}
                  d={`M 0 ${130 + dy} Q 200 ${96 + dy}, 400 ${130 + dy} T 800 ${130 + dy}`}
                  fill="none"
                  stroke="#CBD5E1"
                  strokeOpacity="0.28"
                  strokeWidth="1"
                />
              ))}
              {[0, 9, 18, 27, 36].map((dy) => (
                <path
                  key={`wave-b-${dy}`}
                  d={`M 0 ${380 + dy} Q 200 ${414 + dy}, 400 ${380 + dy} T 800 ${380 + dy}`}
                  fill="none"
                  stroke="#94A3B8"
                  strokeOpacity="0.2"
                  strokeWidth="1"
                />
              ))}
            </g>
          ))}
        </motion.svg>
      </div>

      {/* Camada 3: Partituras + Instrumentos musicais voando pelo palco */}
      <div
        className="pointer-events-none absolute inset-0 overflow-hidden transition-transform duration-500 ease-out"
        style={{
          transform: prefersReducedMotion
            ? undefined
            : `translate3d(${pointerNorm.x * -18}px, ${pointerNorm.y * -12}px, 0)`,
        }}
      >
        {/* Partituras voando */}
        {SHEET_FOLIOS.map((folio, index) => {
          if (prefersReducedMotion) {
            return (
              <div
                key={folio.id}
                aria-hidden="true"
                className={`absolute hidden lg:block ${folio.widthClass}`}
                style={{
                  top: folio.topPercent,
                  right: `${6 + index * 9}%`,
                  transform: `rotate(${folio.rotateStart}deg)`,
                  opacity: folio.peakOpacity * 0.5,
                }}
              >
                <SheetMusicFolioSvg folio={folio} />
              </div>
            );
          }

          return (
            <motion.div
              key={folio.id}
              aria-hidden="true"
              className={`absolute left-0 ${folio.widthClass}`}
              style={{top: folio.topPercent}}
              initial={{
                x: '108vw',
                y: folio.startY,
                rotate: folio.rotateStart,
                opacity: 0,
              }}
              animate={{
                x: ['108vw', '52vw', '-28vw'],
                y: [folio.startY, folio.midY, folio.endY],
                rotate: [
                  folio.rotateStart,
                  (folio.rotateStart + folio.rotateEnd) / 2,
                  folio.rotateEnd,
                ],
                opacity: [0, folio.peakOpacity, folio.peakOpacity * 0.55, 0],
              }}
              transition={{
                duration: folio.duration,
                delay: folio.delay,
                repeat: Infinity,
                ease: 'linear',
                times: [0, 0.25, 0.78, 1],
              }}
            >
              <SheetMusicFolioSvg folio={folio} />
            </motion.div>
          );
        })}

        {/* Os 10 Instrumentos voando em módulos de vidro translúcido clicáveis */}
        {FLYING_INSTRUMENTS.map((inst, index) => {
          const isHighlighted = hoveredInstrument === inst.slug;

          if (prefersReducedMotion) {
            return (
              <Link
                key={inst.slug}
                to={inst.path}
                aria-label={`Conhecer aula de ${inst.name}`}
                className="pointer-events-auto absolute hidden items-center gap-3 rounded-lg border border-white/20 bg-[#0F2342]/80 px-3.5 py-2.5 backdrop-blur-md transition-colors hover:border-white/50 hover:bg-[#16315B] lg:flex"
                style={{
                  top: inst.topPercent,
                  right: `${4 + (index % 3) * 14}%`,
                  transform: `rotate(${inst.rotateStart}deg)`,
                }}
              >
                <InstrumentVectorIcon slug={inst.slug} />
                <span className="text-xs font-semibold tracking-wide text-white whitespace-nowrap">
                  {inst.name}
                </span>
              </Link>
            );
          }

          return (
            <motion.div
              key={inst.slug}
              className="absolute left-0"
              style={{top: inst.topPercent}}
              initial={{
                x: '112vw',
                y: inst.startY,
                rotate: inst.rotateStart,
                scale: inst.scale,
                opacity: 0,
              }}
              animate={{
                x: ['112vw', '56vw', '-24vw'],
                y: [inst.startY, inst.midY, inst.endY],
                rotate: [
                  inst.rotateStart,
                  (inst.rotateStart + inst.rotateEnd) / 2,
                  inst.rotateEnd,
                ],
                opacity: [0, inst.peakOpacity, inst.peakOpacity * 0.75, 0],
              }}
              transition={{
                duration: inst.duration,
                delay: inst.delay,
                repeat: Infinity,
                ease: 'linear',
                times: [0, 0.22, 0.8, 1],
              }}
            >
              <Link
                to={inst.path}
                onMouseEnter={() => setHoveredInstrument(inst.slug)}
                onMouseLeave={() => setHoveredInstrument(null)}
                aria-label={`Conhecer curso de ${inst.name}`}
                className={`pointer-events-auto flex items-center gap-3 rounded-lg border px-3.5 py-2.5 backdrop-blur-md transition-colors duration-200 shadow-[0_14px_32px_rgba(4,12,24,0.45)] ${
                  isHighlighted
                    ? 'border-white/60 bg-[#1B3864]/95'
                    : 'border-white/20 bg-[#0D1F3A]/80 hover:border-white/50 hover:bg-[#16315B]/90'
                }`}
              >
                <InstrumentVectorIcon slug={inst.slug} />
                <div className="pr-1">
                  <p className="text-xs font-semibold tracking-wide text-white whitespace-nowrap">
                    {inst.name}
                  </p>
                  <p className="text-[10px] text-slate-300 whitespace-nowrap">
                    Explorar curso
                  </p>
                </div>
              </Link>
            </motion.div>
          );
        })}
      </div>

      {/* Scrim de leitura à esquerda garantindo alto contraste */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 bg-gradient-to-r from-[#06101F]/96 via-[#06101F]/82 to-[#0A192F]/25"
      />

      {/* Conteúdo principal + barra interativa rápida de cursos */}
      <div className="relative z-10 mx-auto max-w-6xl px-4 pt-14 pb-10 sm:px-6 lg:px-8 lg:pt-20 lg:pb-12">
        <div className="max-w-2xl">
          <p className="text-sm font-medium tracking-wide text-slate-300">
            {SCHOOL_INFO.name} · Itapevi e Online
          </p>

          <h1 className="mt-4 font-display text-[clamp(2.25rem,4.3vw,3.75rem)] font-semibold leading-[1.08] tracking-tight text-white text-balance">
            Aprenda música tocando as músicas que você ama.
          </h1>

          <p className="mt-6 max-w-xl text-base leading-relaxed text-slate-200 sm:text-lg">
            Aulas práticas e personalizadas de música. Desenvolva suas habilidades desde a
            primeira aula, com uma metodologia que une prática, teoria e repertório do seu
            gosto musical.
          </p>

          <div className="mt-8 flex flex-wrap items-center gap-3.5">
            <a
              href="#instrumentos"
              className="inline-flex min-h-[46px] items-center gap-2 rounded-md bg-white px-6 py-3 text-sm font-semibold text-[#0A192F] transition-colors hover:bg-slate-100 whitespace-nowrap"
            >
              <span>Conheça nossos cursos</span>
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </a>
            <a
              href={heroWhatsApp}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex min-h-[46px] items-center gap-2 rounded-md border border-white/30 bg-[#0A192F]/70 px-6 py-3 text-sm font-medium text-white backdrop-blur-sm transition-colors hover:border-white/60 hover:bg-white/10 whitespace-nowrap"
            >
              <MessageCircle className="h-4 w-4" aria-hidden="true" />
              <span>Fale com o professor</span>
            </a>
          </div>
        </div>

        {/* Acesso rápido clean aos 10 cursos com fotos reais e nomes */}
        <div className="mt-10 border-t border-white/15 pt-5">
          <div className="flex items-center justify-between gap-4">
            <h2 className="text-sm font-medium tracking-tight text-slate-200">
              Acesso rápido aos 10 cursos
            </h2>
            <span className="hidden text-xs text-slate-400 sm:inline">
              Selecione um instrumento para ver o programa completo
            </span>
          </div>

          <nav aria-label="Acesso rápido aos instrumentos" className="mt-4">
            <div className="grid grid-cols-2 gap-2.5 md:grid-cols-5">
              {INSTRUMENTS.map((item) => {
                const isActive = hoveredInstrument === item.slug;
                return (
                  <Link
                    key={item.slug}
                    to={item.path}
                    onMouseEnter={() => setHoveredInstrument(item.slug)}
                    onMouseLeave={() => setHoveredInstrument(null)}
                    className={`group flex min-h-[54px] items-center gap-2.5 rounded-lg border p-1.5 pr-3 backdrop-blur-sm transition-all duration-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white/75 sm:gap-3 ${
                      isActive
                        ? 'border-white/55 bg-[#152E54] shadow-[0_10px_24px_rgba(3,9,20,0.4)]'
                        : 'border-white/12 bg-[#09182E]/85 hover:border-white/35 hover:bg-[#112647]'
                    }`}
                  >
                    <InstrumentVisual
                      instrument={item}
                      className="aspect-[4/3] w-13 shrink-0 rounded-[4px] sm:w-14"
                    />
                    <span className="truncate text-[13px] font-medium tracking-tight text-slate-100 transition-colors duration-200 group-hover:text-white sm:text-sm">
                      {item.name}
                    </span>
                  </Link>
                );
              })}
            </div>
          </nav>
        </div>
      </div>
    </section>
  );
}
