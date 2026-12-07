export function SchoolLogo({
  variant = 'light',
}: {
  variant?: 'light' | 'dark';
}) {
  const isDark = variant === 'dark';
  const primary = isDark ? '#FFFFFF' : '#0A192F';
  const mutedLine = isDark ? 'rgba(255,255,255,0.28)' : 'rgba(10,25,47,0.22)';
  const accent = isDark ? '#DDB163' : '#B8863B';

  return (
    <span className="inline-flex items-center gap-3 whitespace-nowrap shrink-0">
      <svg
        viewBox="0 0 44 44"
        className="h-9 w-9 shrink-0 sm:h-10 sm:w-10"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        aria-hidden="true"
      >
        {/* Aro acústico aberto (boca do violão / ressonância) */}
        <path
          d="M34.5 14.2C31.7 9.3 26.4 6.2 20.4 6.2C11.5 6.2 4.4 13.3 4.4 22.1C4.4 30.9 11.5 38 20.4 38C26.7 38 32.1 34.5 34.8 29.3"
          stroke={primary}
          strokeWidth="1.75"
          strokeLinecap="round"
        />
        {/* Anel interno em latão acetinado */}
        <path
          d="M30.8 16.3C28.7 12.6 24.8 10.2 20.3 10.2C13.7 10.2 8.4 15.5 8.4 22.1C8.4 28.7 13.7 34 20.3 34C25 34 29 31.4 31 27.5"
          stroke={accent}
          strokeWidth="1.15"
          strokeLinecap="round"
        />

        {/* Três cordas sutis cruzando a horizontal */}
        <line x1="11" y1="20.2" x2="39" y2="20.2" stroke={mutedLine} strokeWidth="0.9" />
        <line x1="11" y1="22.8" x2="39" y2="22.8" stroke={mutedLine} strokeWidth="0.9" />
        <line x1="11" y1="25.4" x2="39" y2="25.4" stroke={mutedLine} strokeWidth="0.9" />

        {/* Monograma caligráfico unindo haste musical, clave e arco do "D" */}
        <path
          d="M17.5 11.5V30.8C17.5 32.5 16.1 33.8 14.3 33.8C12.8 33.8 11.7 32.8 11.7 31.4C11.7 30 12.8 29 14.3 29C15.5 29 16.6 29.6 17.5 30.5"
          stroke={primary}
          strokeWidth="2"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
        <path
          d="M17.5 13.2C24.8 13.2 29.2 16.9 29.2 22.1C29.2 27.3 24.8 30.8 18.6 30.8"
          stroke={primary}
          strokeWidth="2"
          strokeLinecap="round"
        />
        <circle cx="29.2" cy="22.1" r="2" fill={accent} />
      </svg>

      <span
        className={`font-display text-xl font-semibold tracking-tight sm:text-[22px] ${
          isDark ? 'text-white' : 'text-[#0A192F]'
        }`}
      >
        Professor Douglas
      </span>
    </span>
  );
}
