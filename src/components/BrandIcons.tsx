import type { SVGProps } from 'react';

export function GitHubIcon(props: SVGProps<SVGSVGElement>) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="currentColor"
      width="18"
      height="18"
      aria-hidden="true"
      {...props}
    >
      <path d="M12 .5a11.5 11.5 0 0 0-3.64 22.41c.58.11.79-.25.79-.56v-2.16c-3.2.7-3.88-1.36-3.88-1.36-.52-1.33-1.28-1.69-1.28-1.69-1.05-.72.08-.7.08-.7 1.16.08 1.77 1.19 1.77 1.19 1.03 1.77 2.71 1.26 3.37.96.1-.75.4-1.26.73-1.55-2.55-.29-5.24-1.28-5.24-5.68 0-1.25.45-2.28 1.18-3.08-.12-.29-.51-1.46.11-3.04 0 0 .97-.31 3.16 1.18a11 11 0 0 1 5.76 0c2.2-1.49 3.16-1.18 3.16-1.18.62 1.58.23 2.75.11 3.04.74.8 1.18 1.83 1.18 3.08 0 4.41-2.69 5.39-5.25 5.67.41.35.78 1.05.78 2.13v3.15c0 .31.21.67.8.56A11.5 11.5 0 0 0 12 .5Z" />
    </svg>
  );
}

export function LinkedInIcon(props: SVGProps<SVGSVGElement>) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="currentColor"
      width="18"
      height="18"
      aria-hidden="true"
      {...props}
    >
      <path d="M19 3A2 2 0 0 1 21 5v14a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h14ZM8.34 10.17H5.67V18h2.67v-7.83ZM7 5.95a1.55 1.55 0 1 0 0 3.1 1.55 1.55 0 0 0 0-3.1ZM18.33 13.4c0-2.43-1.3-3.56-3.03-3.56-1.4 0-2.02.77-2.37 1.31v-1.08h-2.66c.03.75 0 7.93 0 7.93h2.66v-4.43c0-.24.02-.48.09-.65.19-.48.62-.97 1.35-.97.95 0 1.33.73 1.33 1.8V18h2.63v-4.6Z" />
    </svg>
  );
}

export function HockeyMinimalGraphic(props: SVGProps<SVGSVGElement>) {
  return (
    <svg
      viewBox="0 0 160 160"
      fill="none"
      width="140"
      height="140"
      aria-hidden="true"
      {...props}
    >
      {/* Subtle architectural field arcs */}
      <circle
        cx="80"
        cy="80"
        r="62"
        stroke="currentColor"
        strokeOpacity="0.16"
        strokeWidth="1"
        strokeDasharray="4 4"
      />
      <path
        d="M36 118a52 52 0 0 1 88 0"
        stroke="currentColor"
        strokeOpacity="0.22"
        strokeWidth="1.2"
      />
      {/* Minimalist crossed hockey sticks */}
      <path
        d="M50 38L104 114c4 6 12 7 18 2 4-3 5-8 2-12"
        stroke="currentColor"
        strokeWidth="3.2"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <path
        d="M110 38L56 114c-4 6-12 7-18 2-4-3-5-8-2-12"
        stroke="currentColor"
        strokeOpacity="0.5"
        strokeWidth="3.2"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      {/* Ball */}
      <circle cx="80" cy="118" r="7.5" fill="currentColor" fillOpacity="0.9" />
      <circle cx="77.5" cy="115.5" r="2" fill="#0B0B0F" fillOpacity="0.35" />
    </svg>
  );
}
