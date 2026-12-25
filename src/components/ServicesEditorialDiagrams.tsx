import type { ReactNode } from "react";

export function ServicesHeroDiagram() {
  return (
    <div className="services-hero-diagram" aria-hidden="true">
      <svg viewBox="0 0 420 270" fill="none" className="services-hero-svg">
        <defs>
          <linearGradient id="pedestalGrad" x1="0" y1="0" x2="1" y2="1">
            <stop offset="0%" stopColor="#f8faff" />
            <stop offset="100%" stopColor="#dce4f2" />
          </linearGradient>
          <linearGradient id="chartAreaGrad" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="#3b66f5" stopOpacity="0.28" />
            <stop offset="100%" stopColor="#3b66f5" stopOpacity="0.02" />
          </linearGradient>
        </defs>

        {/* Orbital arc + star */}
        <path
          d="M 110 150 A 145 145 0 0 1 392 105"
          stroke="#cbd5e1"
          strokeWidth="1.2"
          strokeDasharray="3 3"
        />
        <path
          d="M 332 32 L 335 40 L 343 43 L 335 46 L 332 54 L 329 46 L 321 43 L 329 40 Z"
          fill="#1e293b"
        />

        {/* Pedestal */}
        <ellipse cx="260" cy="196" rx="118" ry="18" fill="#e2e8f0" />
        <rect x="142" y="196" width="236" height="74" fill="url(#pedestalGrad)" />
        <ellipse cx="260" cy="196" rx="118" ry="16" fill="#f8fafc" stroke="#e2e8f0" />

        {/* Laptop base */}
        <path d="M 164 184 L 346 184 L 358 190 L 154 190 Z" fill="#94a3b8" />
        <rect x="154" y="190" width="204" height="5" rx="2.5" fill="#475569" />

        {/* Laptop screen */}
        <path
          d="M 192 86 L 358 72 L 342 184 L 176 184 Z"
          fill="#0f172a"
          stroke="#334155"
          strokeWidth="2"
        />
        <path d="M 198 92 L 350 79 L 336 178 L 184 178 Z" fill="#ffffff" />

        {/* Chart inside screen */}
        <path
          d="M 198 162 L 222 146 L 246 150 L 270 132 L 296 138 L 324 106 L 340 102 L 336 172 L 196 172 Z"
          fill="url(#chartAreaGrad)"
        />
        <path
          d="M 198 162 L 222 146 L 246 150 L 270 132 L 296 138 L 324 106 L 340 102"
          stroke="#3b66f5"
          strokeWidth="2.5"
          strokeLinecap="round"
          strokeLinejoin="round"
        />

        {/* +128% pill */}
        <rect x="274" y="92" width="58" height="22" rx="7" fill="#ffffff" stroke="#e2e8f0" />
        <text
          x="303"
          y="107"
          textAnchor="middle"
          fontSize="10.5"
          fontWeight="700"
          fill="#0f172a"
          fontFamily="sans-serif"
        >
          +128% ↗
        </text>
      </svg>

      {/* Floating icon tiles */}
      <div className="hero-float-tile hero-float-tile--chart">
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
          <path d="M4 20V14M10 20V9M16 20V4M22 20H2" strokeLinecap="round" />
        </svg>
      </div>
      <div className="hero-float-tile hero-float-tile--code">
        <span>&lt;/&gt;</span>
      </div>
      <div className="hero-float-tile hero-float-tile--globe">
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8">
          <circle cx="12" cy="12" r="9" />
          <path d="M3 12h18M12 3a13 13 0 0 1 0 18M12 3a13 13 0 0 0 0 18" />
        </svg>
      </div>
    </div>
  );
}

export function ServiceCardDiagram({ index }: { index: string }): ReactNode {
  if (index === "01") {
    return (
      <div className="service-diagram service-diagram--web" aria-hidden="true">
        <div className="diagram-browser">
          <div className="diagram-browser-bar">
            <span />
            <span />
            <span />
          </div>
          <div className="diagram-browser-hero">
            <strong>Dream Bigger</strong>
            <small>Modern web</small>
          </div>
          <div className="diagram-browser-cards">
            <span />
            <span />
          </div>
        </div>
      </div>
    );
  }

  if (index === "02") {
    return (
      <div className="service-diagram service-diagram--flow" aria-hidden="true">
        <div className="diagram-gear-badge">⚙</div>
        <svg viewBox="0 0 110 120" fill="none" className="diagram-flow-svg">
          <rect x="28" y="18" width="44" height="18" rx="5" fill="#e0e7ff" stroke="#93c5fd" />
          <path d="M50 36 V48" stroke="#94a3b8" strokeWidth="1.5" />
          <rect x="14" y="48" width="38" height="16" rx="4" fill="#dbeafe" stroke="#60a5fa" />
          <rect x="60" y="48" width="38" height="16" rx="4" fill="#93c5fd" stroke="#3b82f6" />
          <path d="M33 64 V76 H50 V84" stroke="#94a3b8" strokeWidth="1.5" />
          <rect x="28" y="84" width="44" height="18" rx="5" fill="#eff6ff" stroke="#93c5fd" />
        </svg>
        <div className="diagram-check-badge">✓</div>
      </div>
    );
  }

  if (index === "03") {
    return (
      <div className="service-diagram service-diagram--bars" aria-hidden="true">
        <svg viewBox="0 0 120 130" fill="none" className="diagram-bars-svg">
          <path
            d="M 18 82 Q 62 56 104 16"
            stroke="#2563eb"
            strokeWidth="3.5"
            strokeLinecap="round"
          />
          <path
            d="M 94 16 L 106 14 L 104 26"
            stroke="#2563eb"
            strokeWidth="3.5"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
          <rect x="18" y="88" width="16" height="32" rx="4" fill="#93c5fd" />
          <rect x="42" y="72" width="16" height="48" rx="4" fill="#60a5fa" />
          <rect x="66" y="54" width="16" height="66" rx="4" fill="#3b82f6" />
          <rect x="90" y="34" width="16" height="86" rx="4" fill="#2563eb" />
        </svg>
      </div>
    );
  }

  return (
    <div className="service-diagram service-diagram--bulb" aria-hidden="true">
      <svg viewBox="0 0 110 130" fill="none" className="diagram-bulb-svg">
        <defs>
          <radialGradient id="bulbGlow" cx="50%" cy="42%" r="50%">
            <stop offset="0%" stopColor="#fde68a" stopOpacity="0.85" />
            <stop offset="55%" stopColor="#dbeafe" stopOpacity="0.45" />
            <stop offset="100%" stopColor="#ffffff" stopOpacity="0" />
          </radialGradient>
        </defs>
        <circle cx="58" cy="54" r="46" fill="url(#bulbGlow)" />
        <path
          d="M 58 20 C 39 20 26 34 26 52 C 26 64 33 73 41 80 C 44 83 45 87 45 92 L 71 92 C 71 87 72 83 75 80 C 83 73 90 64 90 52 C 90 34 77 20 58 20 Z"
          fill="#f8fafc"
          stroke="#94a3b8"
          strokeWidth="1.8"
        />
        <path
          d="M 48 64 C 48 54 53 48 58 48 C 63 48 68 54 68 64"
          stroke="#f59e0b"
          strokeWidth="2"
          strokeLinecap="round"
        />
        <rect x="46" y="94" width="24" height="5" rx="2.5" fill="#64748b" />
        <rect x="48" y="101" width="20" height="5" rx="2.5" fill="#475569" />
        <rect x="52" y="108" width="12" height="4" rx="2" fill="#334155" />
      </svg>
    </div>
  );
}

export function SolutionCardDiagram({ index }: { index: number }): ReactNode {
  if (index === 0) {
    return (
      <div className="solution-diagram" aria-hidden="true">
        <svg viewBox="0 0 260 120" fill="none" className="solution-diagram-svg">
          <rect x="14" y="42" width="44" height="32" rx="8" fill="#ffffff" stroke="#e2e8f0" />
          <path d="M24 62 C30 56 38 54 48 60 L48 64 L24 64 Z" fill="#3b82f6" />
          <rect x="68" y="26" width="124" height="74" rx="10" fill="#ffffff" stroke="#cbd5e1" strokeWidth="1.5" />
          <rect x="60" y="98" width="140" height="6" rx="3" fill="#94a3b8" />
          <path d="M68 26 L76 12 H184 L192 26 Z" fill="#3b66f5" />
          <path d="M84 12 L80 26 H96 L98 12 Z" fill="#e0e7ff" />
          <path d="M112 12 L110 26 H126 L126 12 Z" fill="#e0e7ff" />
          <path d="M140 12 L140 26 H156 L154 12 Z" fill="#e0e7ff" />
          <path d="M168 12 L170 26 H184 L180 12 Z" fill="#e0e7ff" />
          <circle cx="130" cy="64" r="18" fill="#eff6ff" />
          <path d="M120 56 H138 L135 68 H123 Z" stroke="#3b66f5" strokeWidth="2" strokeLinejoin="round" />
          <circle cx="125" cy="73" r="1.8" fill="#3b66f5" />
          <circle cx="134" cy="73" r="1.8" fill="#3b66f5" />
          <rect x="202" y="42" width="44" height="32" rx="8" fill="#ffffff" stroke="#e2e8f0" />
          <rect x="210" y="51" width="28" height="4" rx="2" fill="#93c5fd" />
          <rect x="210" y="59" width="20" height="4" rx="2" fill="#cbd5e1" />
        </svg>
      </div>
    );
  }

  if (index === 1) {
    return (
      <div className="solution-diagram" aria-hidden="true">
        <svg viewBox="0 0 260 120" fill="none" className="solution-diagram-svg">
          <rect x="24" y="22" width="166" height="82" rx="10" fill="#ffffff" stroke="#cbd5e1" strokeWidth="1.5" />
          <rect x="24" y="22" width="32" height="82" rx="8" fill="#1e3a8a" />
          <circle cx="40" cy="38" r="4" fill="#60a5fa" />
          <rect x="32" y="52" width="16" height="3" rx="1.5" fill="#64748b" />
          <rect x="32" y="62" width="16" height="3" rx="1.5" fill="#64748b" />
          <rect x="32" y="72" width="16" height="3" rx="1.5" fill="#64748b" />
          <circle cx="72" cy="42" r="6" fill="#3b82f6" />
          <rect x="84" y="39" width="54" height="5" rx="2.5" fill="#cbd5e1" />
          <circle cx="72" cy="62" r="6" fill="#60a5fa" />
          <rect x="84" y="59" width="46" height="5" rx="2.5" fill="#cbd5e1" />
          <circle cx="72" cy="82" r="6" fill="#93c5fd" />
          <rect x="84" y="79" width="60" height="5" rx="2.5" fill="#cbd5e1" />
          <rect x="174" y="14" width="46" height="34" rx="8" fill="#ffffff" stroke="#e2e8f0" />
          <rect x="184" y="24" width="26" height="16" rx="3" fill="#eff6ff" stroke="#3b82f6" />
          <rect x="166" y="60" width="68" height="44" rx="8" fill="#ffffff" stroke="#e2e8f0" />
          <rect x="178" y="84" width="7" height="12" rx="2" fill="#6ee7b7" />
          <rect x="189" y="78" width="7" height="18" rx="2" fill="#34d399" />
          <rect x="200" y="72" width="7" height="24" rx="2" fill="#10b981" />
          <rect x="211" y="66" width="7" height="30" rx="2" fill="#059669" />
        </svg>
      </div>
    );
  }

  return (
    <div className="solution-diagram" aria-hidden="true">
      <svg viewBox="0 0 260 120" fill="none" className="solution-diagram-svg">
        <rect x="30" y="30" width="68" height="68" rx="10" fill="#ffffff" stroke="#cbd5e1" strokeWidth="1.5" />
        <circle cx="46" cy="48" r="5" fill="#93c5fd" />
        <rect x="56" y="45" width="30" height="5" rx="2.5" fill="#cbd5e1" />
        <circle cx="46" cy="64" r="5" fill="#6ee7b7" />
        <rect x="56" y="61" width="26" height="5" rx="2.5" fill="#cbd5e1" />
        <circle cx="46" cy="80" r="5" fill="#93c5fd" />
        <rect x="56" y="77" width="30" height="5" rx="2.5" fill="#cbd5e1" />
        <path d="M106 72 Q142 38 176 46" stroke="#94a3b8" strokeWidth="1.5" strokeDasharray="4 4" />
        <g transform="translate(184 22) rotate(28)">
          <path d="M18 0 C28 12 28 32 18 46 C8 32 8 12 18 0 Z" fill="#ffffff" stroke="#334155" strokeWidth="2" />
          <circle cx="18" cy="18" r="5" fill="#3b82f6" />
          <path d="M10 34 L2 44 L12 42 Z" fill="#3b66f5" />
          <path d="M26 34 L34 44 L24 42 Z" fill="#3b66f5" />
          <path d="M14 48 L18 62 L22 48 Z" fill="#f59e0b" />
        </g>
      </svg>
    </div>
  );
}
