import React from 'react';

interface BankLogoProps {
  bankSlug: string;
  bankName: string;
  logoUrl?: string;
  initials?: string;
  size?: 'sm' | 'md' | 'lg';
  className?: string;
}

export default function BankLogo({
  bankSlug,
  bankName,
  logoUrl,
  initials,
  size = 'md',
  className = '',
}: BankLogoProps) {
  // Normalize slug to match institution
  const normalized = bankSlug.toLowerCase();

  const containerSizes = {
    sm: 'w-8 h-8 rounded-lg',
    md: 'w-11 h-11 rounded-xl',
    lg: 'w-14 h-14 rounded-2xl',
  }[size];

  // Render custom Logo URL if provided from Admin CMS
  const renderLogoVector = () => {
    if (logoUrl && (logoUrl.startsWith('http://') || logoUrl.startsWith('https://') || logoUrl.startsWith('/'))) {
      return (
        <img
          src={logoUrl}
          alt={`${bankName} logo`}
          className="w-full h-full object-contain rounded"
        />
      );
    }

    // 1. Ally Bank (Authentic deep purple #650360)
    if (normalized.includes('ally')) {
      return (
        <svg viewBox="0 0 32 32" fill="none" className="w-full h-full">
          <rect width="32" height="32" rx="6" fill="#F8F4F9" />
          <text
            x="16"
            y="21"
            textAnchor="middle"
            fontFamily="system-ui, -apple-system, sans-serif"
            fontWeight="800"
            fontSize="13"
            fill="#650360"
            letterSpacing="-0.5px"
          >
            ally
          </text>
          <circle cx="26" cy="12" r="2" fill="#650360" />
        </svg>
      );
    }

    // 2. Capital One (Navy #004977 with red dynamic swoop #D03027)
    if (normalized.includes('capital-one')) {
      return (
        <svg viewBox="0 0 32 32" fill="none" className="w-full h-full">
          <rect width="32" height="32" rx="6" fill="#F0F4F8" />
          <path
            d="M6 18C12 11 20 10 26 12C21 14 14 16 8 22L6 18Z"
            fill="#D03027"
          />
          <text
            x="16"
            y="23"
            textAnchor="middle"
            fontFamily="system-ui, -apple-system, sans-serif"
            fontWeight="900"
            fontSize="10"
            fill="#004977"
            fontStyle="italic"
            letterSpacing="-0.3px"
          >
            CapOne
          </text>
        </svg>
      );
    }

    // 3. Marcus by Goldman Sachs (Dark Slate #0F172A & Goldman Sachs Blue #7399C6)
    if (normalized.includes('marcus')) {
      return (
        <svg viewBox="0 0 32 32" fill="none" className="w-full h-full">
          <rect width="32" height="32" rx="6" fill="#0F172A" />
          <text
            x="16"
            y="17"
            textAnchor="middle"
            fontFamily="system-ui, -apple-system, sans-serif"
            fontWeight="800"
            fontSize="8.5"
            fill="#FFFFFF"
            letterSpacing="0.8px"
          >
            MARCUS:
          </text>
          <text
            x="16"
            y="24"
            textAnchor="middle"
            fontFamily="system-ui, -apple-system, sans-serif"
            fontWeight="700"
            fontSize="6.5"
            fill="#7399C6"
            letterSpacing="0.5px"
          >
            BY GS
          </text>
        </svg>
      );
    }

    // 4. Discover Bank (Discover Orange #FF6000 and Navy #122230)
    if (normalized.includes('discover')) {
      return (
        <svg viewBox="0 0 32 32" fill="none" className="w-full h-full">
          <rect width="32" height="32" rx="6" fill="#FFFFFF" />
          <rect x="2" y="2" width="28" height="28" rx="5" fill="#122230" />
          <text
            x="14"
            y="20"
            textAnchor="middle"
            fontFamily="system-ui, -apple-system, sans-serif"
            fontWeight="900"
            fontSize="9"
            fill="#FFFFFF"
            letterSpacing="0.3px"
          >
            DISC
          </text>
          <circle cx="23.5" cy="16.5" r="3.2" fill="#FF6000" />
        </svg>
      );
    }

    // 5. CIT Bank (CIT Blue #005EB8)
    if (normalized.includes('cit')) {
      return (
        <svg viewBox="0 0 32 32" fill="none" className="w-full h-full">
          <rect width="32" height="32" rx="6" fill="#F0F7FF" />
          <text
            x="16"
            y="21"
            textAnchor="middle"
            fontFamily="system-ui, -apple-system, sans-serif"
            fontWeight="900"
            fontSize="13"
            fill="#005EB8"
            letterSpacing="-0.5px"
          >
            CIT
          </text>
          <rect x="7" y="23" width="18" height="2" rx="1" fill="#005EB8" />
        </svg>
      );
    }

    // 6. SoFi (Signature Cyan #00A2C7 with geometric dots)
    if (normalized.includes('sofi')) {
      return (
        <svg viewBox="0 0 32 32" fill="none" className="w-full h-full">
          <rect width="32" height="32" rx="6" fill="#00A2C7" />
          <text
            x="16"
            y="21"
            textAnchor="middle"
            fontFamily="system-ui, -apple-system, sans-serif"
            fontWeight="900"
            fontSize="11"
            fill="#FFFFFF"
            letterSpacing="-0.3px"
          >
            SoFi
          </text>
          <circle cx="7" cy="8" r="1.5" fill="#FFFFFF" opacity="0.8" />
          <circle cx="25" cy="8" r="1.5" fill="#FFFFFF" opacity="0.8" />
        </svg>
      );
    }

    // 7. Synchrony Bank (Warm Amber #FFB81C & Dark Slate #2D2926)
    if (normalized.includes('synchrony')) {
      return (
        <svg viewBox="0 0 32 32" fill="none" className="w-full h-full">
          <rect width="32" height="32" rx="6" fill="#2D2926" />
          <path
            d="M9 11C9 8.5 12 7 16 7C20 7 23 8.5 23 11C23 14 17 15 17 17C17 19 20 20 23 20"
            stroke="#FFB81C"
            strokeWidth="3.2"
            strokeLinecap="round"
          />
          <circle cx="10" cy="22" r="1.8" fill="#FFB81C" />
        </svg>
      );
    }

    // 8. EverBank (Forest Green #005A36)
    if (normalized.includes('everbank')) {
      return (
        <svg viewBox="0 0 32 32" fill="none" className="w-full h-full">
          <rect width="32" height="32" rx="6" fill="#E8F4EE" />
          <path
            d="M16 6L24 20H8L16 6Z"
            fill="#005A36"
          />
          <text
            x="16"
            y="28"
            textAnchor="middle"
            fontFamily="system-ui, -apple-system, sans-serif"
            fontWeight="800"
            fontSize="6"
            fill="#005A36"
            letterSpacing="0.5px"
          >
            EVERBANK
          </text>
        </svg>
      );
    }

    // Generic Fallback Monogram
    const fallbackInitials =
      initials ||
      bankName
        .split(' ')
        .map((w) => w[0])
        .slice(0, 2)
        .join('')
        .toUpperCase();

    return (
      <svg viewBox="0 0 32 32" fill="none" className="w-full h-full">
        <rect width="32" height="32" rx="6" fill="#F1F5F9" />
        <text
          x="16"
          y="21"
          textAnchor="middle"
          fontFamily="system-ui, -apple-system, sans-serif"
          fontWeight="800"
          fontSize="12"
          fill="#334155"
        >
          {fallbackInitials}
        </text>
      </svg>
    );
  };

  return (
    <div
      className={`bg-white border border-slate-200/90 shadow-xs flex items-center justify-center p-1 shrink-0 overflow-hidden transition-all duration-200 group-hover:border-slate-300 group-hover:shadow-sm ${containerSizes} ${className}`}
      title={`${bankName} Official Brand`}
      aria-label={`${bankName} logo`}
    >
      {renderLogoVector()}
    </div>
  );
}
