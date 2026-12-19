export function SriLankaFlagSvg({ className = 'w-full h-auto' }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 600 300"
      className={className}
      role="img"
      aria-label="National Flag of Sri Lanka"
      xmlns="http://www.w3.org/2000/svg"
    >
      {/* Outer golden border */}
      <rect x="0" y="0" width="600" height="300" fill="#FFBE29" />
      {/* Green stripe (Muslims) */}
      <rect x="16" y="16" width="82" height="268" fill="#00534E" />
      {/* Saffron/orange stripe (Tamils) */}
      <rect x="98" y="16" width="82" height="268" fill="#EB7400" />
      {/* Inner crimson/maroon panel */}
      <rect x="196" y="16" width="388" height="268" fill="#8D153A" />

      {/* Four stylized golden Bo leaves in corners */}
      <g fill="#FFBE29">
        {/* Top-left */}
        <path d="M210,30 C228,30 236,44 232,62 C214,66 206,52 210,30 Z" />
        <path d="M206,26 L213,33" stroke="#FFBE29" strokeWidth="2.5" strokeLinecap="round" />
        {/* Top-right */}
        <path d="M570,30 C552,30 544,44 548,62 C566,66 574,52 570,30 Z" />
        <path d="M574,26 L567,33" stroke="#FFBE29" strokeWidth="2.5" strokeLinecap="round" />
        {/* Bottom-left */}
        <path d="M210,270 C228,270 236,256 232,238 C214,234 206,248 210,270 Z" />
        <path d="M206,274 L213,267" stroke="#FFBE29" strokeWidth="2.5" strokeLinecap="round" />
        {/* Bottom-right */}
        <path d="M570,270 C552,270 544,256 548,238 C566,234 574,248 570,270 Z" />
        <path d="M574,274 L567,267" stroke="#FFBE29" strokeWidth="2.5" strokeLinecap="round" />
      </g>

      {/* Stylized heraldic golden lion holding a Kastane sword */}
      <g fill="#FFBE29" stroke="#8D153A" strokeWidth="2" strokeLinejoin="round">
        {/* Lion tail curving gracefully */}
        <path
          d="M446,162 C474,158 486,126 472,96 C464,80 448,74 440,86 C452,86 460,96 462,110 C464,132 454,144 438,148 Z"
          strokeWidth="1.5"
        />
        {/* Hind legs */}
        <path d="M408,184 L416,226 L444,228 L442,216 L428,214 L424,180 Z" />
        <path d="M430,174 L452,218 L474,218 L472,206 L460,206 L448,166 Z" />
        {/* Torso & chest */}
        <path d="M332,126 C356,118 394,126 418,142 C436,154 446,168 440,184 C432,198 410,198 392,190 C376,184 362,196 346,192 C328,186 318,154 332,126 Z" />
        {/* Front legs */}
        <path d="M338,182 L328,224 L306,224 L308,212 L320,212 L324,174 Z" />
        {/* Raised right forepaw holding sword */}
        <path d="M330,148 L296,136 L296,122 L338,130 Z" />
        {/* Kastane sword */}
        <path d="M294,148 L294,68 L286,58 L280,72 L284,148 Z" />
        <rect x="276" y="140" width="28" height="8" rx="3" />
        <rect x="284" y="148" width="12" height="18" rx="4" />
        {/* Lion head & mane */}
        <path d="M326,132 C310,126 306,102 318,88 C328,76 346,72 362,80 C378,88 386,108 378,128 C370,144 344,146 326,132 Z" />
        {/* Crown / crest */}
        <path d="M330,78 L342,60 L354,76 L362,64 L368,82 Z" />
        {/* Eye & roar mouth */}
        <circle cx="332" cy="100" r="3" fill="#8D153A" stroke="none" />
        <path d="M314,114 L334,116" stroke="#8D153A" strokeWidth="2.5" strokeLinecap="round" fill="none" />
      </g>
    </svg>
  );
}
