import React from 'react';

export function KandyanLotusCrest({ className = 'w-14 h-14' }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 120 120"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={className}
      aria-hidden="true"
    >
      <circle cx="60" cy="60" r="54" stroke="#D4AF37" strokeWidth="1" strokeOpacity="0.45" />
      <circle cx="60" cy="60" r="46" stroke="#D4AF37" strokeWidth="0.75" strokeDasharray="3 4" strokeOpacity="0.55" />
      {/* 8-petalled traditional Kandyan lotus */}
      {[0, 45, 90, 135, 180, 225, 270, 315].map((angle) => (
        <path
          key={angle}
          d="M60 18 C67 34, 67 45, 60 54 C53 45, 53 34, 60 18 Z"
          stroke="#D4AF37"
          strokeWidth="1.2"
          fill="#D4AF37"
          fillOpacity="0.12"
          transform={`rotate(${angle} 60 60)`}
        />
      ))}
      <circle cx="60" cy="60" r="10" stroke="#D4AF37" strokeWidth="1.4" fill="#420D19" />
      <circle cx="60" cy="60" r="3.5" fill="#D4AF37" />
    </svg>
  );
}

export function GoldenDivider({ className = '' }: { className?: string }) {
  return (
    <div className={`flex items-center justify-center gap-4 my-6 ${className}`} aria-hidden="true">
      <div className="h-px flex-1 max-w-36 bg-gradient-to-r from-transparent to-[#D4AF37]/60" data-gsap-line />
      <svg viewBox="0 0 32 32" className="w-5 h-5 shrink-0" fill="none">
        <path
          d="M16 3 L20 12 L29 16 L20 20 L16 29 L12 20 L3 16 L12 12 Z"
          stroke="#D4AF37"
          strokeWidth="1.2"
          fill="#D4AF37"
          fillOpacity="0.18"
        />
        <circle cx="16" cy="16" r="2.2" fill="#D4AF37" />
      </svg>
      <div className="h-px flex-1 max-w-36 bg-gradient-to-l from-transparent to-[#D4AF37]/60" data-gsap-line />
    </div>
  );
}

export function ResilientHeritageImage({
  src,
  alt,
  className = '',
  style,
  loading = 'lazy',
}: {
  src: string;
  alt: string;
  className?: string;
  style?: React.CSSProperties;
  loading?: 'eager' | 'lazy';
}) {
  const [failed, setFailed] = React.useState(false);

  if (failed) {
    return (
      <div
        role="img"
        aria-label={alt}
        className={`flex flex-col items-center justify-center bg-gradient-to-br from-[#420D19] via-[#1C0A10] to-[#101014] text-[#D4AF37] p-6 text-center ${className}`}
      >
        <KandyanLotusCrest className="w-12 h-12 mb-3 opacity-80" />
        <p className="font-display text-xs tracking-widest uppercase text-[#D8C3A0] max-w-xs">{alt}</p>
      </div>
    );
  }

  return (
    <img
      src={src}
      alt={alt}
      loading={loading}
      referrerPolicy="no-referrer"
      onError={() => setFailed(true)}
      className={className}
      style={style}
    />
  );
}
