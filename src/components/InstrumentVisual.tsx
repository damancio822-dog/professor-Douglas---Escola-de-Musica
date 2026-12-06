import {useState} from 'react';
import {InstrumentData, InstrumentVisualKey} from '../data/instruments';

function ConservatoryPlateSvg({
  visualKey,
  name,
}: {
  visualKey: InstrumentVisualKey;
  name: string;
}) {
  return (
    <div
      className="relative flex h-full w-full items-center justify-center overflow-hidden bg-[#F3F5F8]"
      role="img"
      aria-label={`Ilustração editorial de ${name}`}
    >
      {/* Subtle architectural grid lines */}
      <svg
        viewBox="0 0 400 300"
        className="h-full w-full"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
      >
        <rect width="400" height="300" fill="#F3F5F8" />
        <line x1="28" y1="28" x2="372" y2="28" stroke="#0A192F" strokeOpacity="0.1" strokeWidth="1" />
        <line x1="28" y1="272" x2="372" y2="272" stroke="#0A192F" strokeOpacity="0.1" strokeWidth="1" />
        <line x1="200" y1="28" x2="200" y2="272" stroke="#0A192F" strokeOpacity="0.06" strokeDasharray="3 4" />
        <circle cx="200" cy="150" r="98" stroke="#0A192F" strokeOpacity="0.07" strokeWidth="1" />

        {visualKey === 'cavaquinho' && (
          <g stroke="#0A192F" strokeLinecap="round" strokeLinejoin="round">
            {/* Neck & Headstock */}
            <rect x="242" y="54" width="24" height="32" rx="3" transform="rotate(35 242 54)" fill="#FFFFFF" strokeWidth="1.6" />
            <line x1="234" y1="74" x2="174" y2="158" strokeWidth="8" stroke="#0A192F" />
            <line x1="234" y1="74" x2="174" y2="158" strokeWidth="4" stroke="#FFFFFF" />
            {/* Body */}
            <path
              d="M142 138 C164 126, 186 142, 182 162 C178 176, 198 186, 192 214 C186 244, 150 258, 122 242 C94 226, 86 192, 108 172 C122 160, 124 148, 142 138 Z"
              fill="#FFFFFF"
              strokeWidth="1.8"
            />
            <circle cx="152" cy="186" r="14" strokeWidth="1.5" fill="#F3F5F8" />
            <circle cx="152" cy="186" r="18" strokeWidth="0.8" strokeOpacity="0.45" />
            <line x1="126" y1="208" x2="152" y2="224" strokeWidth="2.4" />
            {/* Four strings */}
            <line x1="238" y1="72" x2="136" y2="215" strokeWidth="0.7" strokeOpacity="0.55" />
            <line x1="241" y1="74" x2="140" y2="217" strokeWidth="0.7" strokeOpacity="0.55" />
            <line x1="244" y1="76" x2="144" y2="219" strokeWidth="0.7" strokeOpacity="0.55" />
            <line x1="247" y1="78" x2="148" y2="221" strokeWidth="0.7" strokeOpacity="0.55" />
          </g>
        )}

        {visualKey === 'ukulele' && (
          <g stroke="#0A192F" strokeLinecap="round" strokeLinejoin="round">
            {/* Upright Soprano Ukulele */}
            <rect x="188" y="42" width="24" height="24" rx="4" fill="#FFFFFF" strokeWidth="1.6" />
            <circle cx="183" cy="50" r="2.5" fill="#0A192F" />
            <circle cx="183" cy="60" r="2.5" fill="#0A192F" />
            <circle cx="217" cy="50" r="2.5" fill="#0A192F" />
            <circle cx="217" cy="60" r="2.5" fill="#0A192F" />
            <rect x="193" y="66" width="14" height="72" fill="#FFFFFF" strokeWidth="1.6" />
            <path
              d="M200 132 C226 132, 238 148, 232 168 C227 182, 246 196, 242 224 C238 248, 220 258, 200 258 C180 258, 162 248, 158 224 C154 196, 173 182, 168 168 C162 148, 174 132, 200 132 Z"
              fill="#FFFFFF"
              strokeWidth="1.8"
            />
            <circle cx="200" cy="174" r="15" fill="#F3F5F8" strokeWidth="1.5" />
            <circle cx="200" cy="174" r="20" strokeWidth="0.8" strokeOpacity="0.4" />
            <rect x="183" y="218" width="34" height="6" rx="2" fill="#0A192F" />
            {/* 4 Strings */}
            <line x1="195" y1="66" x2="195" y2="218" strokeWidth="0.7" strokeOpacity="0.6" />
            <line x1="198.3" y1="66" x2="198.3" y2="218" strokeWidth="0.7" strokeOpacity="0.6" />
            <line x1="201.7" y1="66" x2="201.7" y2="218" strokeWidth="0.7" strokeOpacity="0.6" />
            <line x1="205" y1="66" x2="205" y2="218" strokeWidth="0.7" strokeOpacity="0.6" />
          </g>
        )}

        {visualKey === 'viola-caipira' && (
          <g stroke="#0A192F" strokeLinecap="round" strokeLinejoin="round">
            {/* Waisted Viola Caipira with 10 tuning pegs (5 pairs) */}
            <rect x="187" y="34" width="26" height="32" rx="3" fill="#FFFFFF" strokeWidth="1.6" />
            {[39, 45, 51, 57, 63].map((y) => (
              <g key={y}>
                <line x1="181" y1={y} x2="187" y2={y} strokeWidth="1.4" />
                <line x1="213" y1={y} x2="219" y2={y} strokeWidth="1.4" />
              </g>
            ))}
            <rect x="192" y="66" width="16" height="72" fill="#FFFFFF" strokeWidth="1.6" />
            {/* Classic deep waisted body */}
            <path
              d="M200 130 C234 130, 246 150, 236 172 C228 186, 232 194, 244 206 C256 218, 250 258, 200 258 C150 258, 144 218, 156 206 C168 194, 172 186, 164 172 C154 150, 166 130, 200 130 Z"
              fill="#FFFFFF"
              strokeWidth="1.8"
            />
            <circle cx="200" cy="176" r="16" fill="#F3F5F8" strokeWidth="1.5" />
            <circle cx="200" cy="176" r="22" strokeWidth="0.9" strokeOpacity="0.4" strokeDasharray="2 2" />
            <rect x="178" y="222" width="44" height="7" rx="2" fill="#0A192F" />
            {/* 5 double courses */}
            {[194, 197, 200, 203, 206].map((x) => (
              <line key={x} x1={x} y1="66" x2={x} y2="222" strokeWidth="0.7" strokeOpacity="0.65" />
            ))}
          </g>
        )}

        {visualKey === 'gaita-diatonica' && (
          <g stroke="#0A192F" strokeLinecap="round" strokeLinejoin="round">
            {/* 10-hole Diatonic Harmonica architectural top & front elevation */}
            <rect x="78" y="108" width="244" height="58" rx="12" fill="#FFFFFF" strokeWidth="1.8" />
            <path d="M96 108 C108 92, 292 92, 304 108" strokeWidth="1.5" fill="#F3F5F8" />
            <rect x="92" y="128" width="216" height="22" rx="3" fill="#0A192F" />
            {/* 10 distinct air chambers */}
            {Array.from({length: 10}).map((_, idx) => (
              <rect
                key={idx}
                x={101 + idx * 20}
                y="133"
                width="12"
                height="12"
                rx="1.5"
                fill="#FFFFFF"
                stroke="none"
              />
            ))}
            {/* Number markers 1 to 10 */}
            {Array.from({length: 10}).map((_, idx) => (
              <circle
                key={idx}
                cx={107 + idx * 20}
                cy="118"
                r="1.5"
                fill="#0A192F"
                fillOpacity="0.5"
                stroke="none"
              />
            ))}
            {/* Subtle breath flow curve */}
            <path
              d="M112 194 C150 182, 250 206, 288 190"
              stroke="#0A192F"
              strokeOpacity="0.35"
              strokeWidth="1.2"
              strokeDasharray="4 4"
            />
          </g>
        )}

        {visualKey === 'contrabaixo' && (
          <g stroke="#0A192F" strokeLinecap="round" strokeLinejoin="round">
            {/* Long-scale Electric Bass */}
            <path
              d="M192 26 C206 24, 212 36, 208 54 L192 54 Z"
              fill="#FFFFFF"
              strokeWidth="1.6"
            />
            {[31, 37, 43, 49].map((y) => (
              <circle key={y} cx="186" cy={y} r="2.2" fill="#0A192F" />
            ))}
            <rect x="193" y="54" width="14" height="96" fill="#FFFFFF" strokeWidth="1.6" />
            {/* Offset double-cutaway bass body */}
            <path
              d="M188 144 C172 130, 158 144, 166 168 C170 182, 156 196, 154 222 C152 252, 180 266, 206 260 C236 254, 250 228, 240 198 C234 182, 244 166, 232 152 C222 144, 212 158, 207 160 L207 148 L193 148 Z"
              fill="#FFFFFF"
              strokeWidth="1.8"
            />
            {/* Split-coil & bridge pickups */}
            <rect x="187" y="182" width="12" height="7" rx="1.5" fill="#0A192F" />
            <rect x="201" y="187" width="12" height="7" rx="1.5" fill="#0A192F" />
            <rect x="186" y="214" width="28" height="8" rx="1.5" fill="#0A192F" />
            {/* Bridge */}
            <rect x="184" y="236" width="32" height="10" rx="2" fill="#F3F5F8" strokeWidth="1.4" />
            {/* 4 thick bass strings */}
            {[195, 198.3, 201.7, 205].map((x) => (
              <line key={x} x1={x} y1="54" x2={x} y2="236" strokeWidth="0.95" strokeOpacity="0.65" />
            ))}
          </g>
        )}
      </svg>
    </div>
  );
}

export function InstrumentVisual({
  instrument,
  className = '',
  eager = false,
}: {
  instrument: InstrumentData;
  className?: string;
  eager?: boolean;
}) {
  const [imgFailed, setImgFailed] = useState(false);

  if (instrument.imageUrl && !imgFailed) {
    return (
      <div className={`relative overflow-hidden bg-[#F3F5F8] ${className}`}>
        <img
          src={instrument.imageUrl}
          alt={instrument.imageAlt}
          referrerPolicy="no-referrer"
          loading={eager ? 'eager' : 'lazy'}
          decoding="async"
          onError={() => setImgFailed(true)}
          className="h-full w-full object-cover transition-transform duration-500 ease-out group-hover:scale-[1.03]"
        />
      </div>
    );
  }

  return (
    <div className={`relative overflow-hidden bg-[#F3F5F8] ${className}`}>
      <ConservatoryPlateSvg
        visualKey={instrument.visualKey ?? 'cavaquinho'}
        name={instrument.name}
      />
    </div>
  );
}
