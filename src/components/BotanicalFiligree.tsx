export function FiligreeTopLeft({ className = '' }: { className?: string }) {
  return (
    <svg
      aria-hidden="true"
      className={`pointer-events-none select-none text-sage-dark/75 ${className}`}
      viewBox="0 0 200 200"
      fill="none"
    >
      <path
        d="M18 180 C12 120, 14 60, 42 28 C66 4, 118 8, 175 18"
        stroke="currentColor"
        strokeWidth="2"
        strokeLinecap="round"
      />
      <path
        d="M24 140 C40 132, 48 118, 36 108 C28 118, 24 128, 24 140 Z"
        fill="currentColor"
        opacity="0.85"
      />
      <path
        d="M28 96 C46 88, 52 72, 38 64 C30 74, 28 84, 28 96 Z"
        fill="currentColor"
        opacity="0.85"
      />
      <path
        d="M52 34 C66 50, 84 52, 92 38 C80 32, 66 32, 52 34 Z"
        fill="currentColor"
        opacity="0.85"
      />
      <path
        d="M106 16 C116 32, 134 36, 144 24 C132 16, 118 14, 106 16 Z"
        fill="currentColor"
        opacity="0.85"
      />
      <path
        d="M42 28 C28 16, 14 26, 22 42"
        stroke="currentColor"
        strokeWidth="1.6"
        strokeLinecap="round"
      />
      <path
        d="M148 14 C162 4, 178 12, 172 26"
        stroke="currentColor"
        strokeWidth="1.6"
        strokeLinecap="round"
      />
    </svg>
  );
}

export function FiligreeBottomRight({ className = '' }: { className?: string }) {
  return (
    <svg
      aria-hidden="true"
      className={`pointer-events-none select-none text-sage-dark/80 ${className}`}
      viewBox="0 0 200 200"
      fill="none"
    >
      <path
        d="M180 18 C186 80, 182 140, 152 172 C126 196, 74 190, 20 180"
        stroke="currentColor"
        strokeWidth="2"
        strokeLinecap="round"
      />
      <path
        d="M174 62 C156 70, 150 84, 164 94 C172 84, 174 74, 174 62 Z"
        fill="currentColor"
        opacity="0.85"
      />
      <path
        d="M168 110 C150 118, 146 134, 160 142 C168 132, 170 122, 168 110 Z"
        fill="currentColor"
        opacity="0.85"
      />
      <path
        d="M142 166 C128 150, 110 148, 102 162 C114 168, 128 168, 142 166 Z"
        fill="currentColor"
        opacity="0.85"
      />
      <path
        d="M88 182 C78 166, 60 162, 50 174 C62 182, 76 184, 88 182 Z"
        fill="currentColor"
        opacity="0.85"
      />
    </svg>
  );
}

export function FiligreeCornerSmall({
  side = 'left',
  className = '',
}: {
  side?: 'left' | 'right';
  className?: string;
}) {
  return (
    <svg
      aria-hidden="true"
      className={`pointer-events-none select-none text-sage-dark/60 ${className}`}
      viewBox="0 0 120 120"
      fill="none"
    >
      {side === 'left' ? (
        <>
          <path
            d="M10 10 C10 65, 25 105, 105 110"
            stroke="currentColor"
            strokeWidth="1.5"
            strokeLinecap="round"
          />
          <path
            d="M26 78 C40 72, 46 60, 34 54 C28 62, 26 70, 26 78 Z"
            fill="currentColor"
            opacity="0.7"
          />
        </>
      ) : (
        <>
          <path
            d="M110 10 C110 65, 95 105, 15 110"
            stroke="currentColor"
            strokeWidth="1.5"
            strokeLinecap="round"
          />
          <path
            d="M94 78 C80 72, 74 60, 86 54 C92 62, 94 70, 94 78 Z"
            fill="currentColor"
            opacity="0.7"
          />
        </>
      )}
    </svg>
  );
}

export function SectionRuleTitle({ title, as = 'h2' }: { title: string; as?: 'h1' | 'h2' }) {
  const Tag = as;
  return (
    <div className="grid grid-cols-[1fr_auto_1fr] items-center gap-gutter-md">
      <div className="h-px bg-outline-variant" />
      <Tag className="font-display text-headline-md text-sage-dark text-center px-2">{title}</Tag>
      <div className="h-px bg-outline-variant" />
    </div>
  );
}

export function HeroWaveDivider() {
  return (
    <div aria-hidden="true" className="relative z-10 w-full overflow-hidden leading-none">
      <svg
        className="w-full h-10 text-sage/20"
        viewBox="0 0 1200 60"
        preserveAspectRatio="none"
        fill="currentColor"
      >
        <path d="M0,32 C240,68 480,0 720,28 C960,56 1080,20 1200,12 L1200,60 L0,60 Z" />
      </svg>
    </div>
  );
}
