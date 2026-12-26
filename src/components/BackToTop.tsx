import { ArrowUp } from 'lucide-react';

interface BackToTopProps {
  progress: number;
}

const RADIUS = 21;
const CIRCUMFERENCE = 2 * Math.PI * RADIUS;

export function BackToTop({ progress }: BackToTopProps) {
  const visible = progress > 0.08;
  const dashOffset = CIRCUMFERENCE * (1 - progress);

  const handleClick = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <button
      type="button"
      className={`back-to-top ${visible ? 'back-to-top--visible' : ''}`}
      onClick={handleClick}
      aria-label="Back to top"
      title="Back to top"
      tabIndex={visible ? 0 : -1}
    >
      <svg className="back-to-top__ring" viewBox="0 0 46 46" aria-hidden="true">
        <circle
          cx="23"
          cy="23"
          r={RADIUS}
          fill="none"
          stroke="var(--accent)"
          strokeWidth="1.8"
          strokeDasharray={CIRCUMFERENCE}
          strokeDashoffset={dashOffset}
          strokeLinecap="round"
        />
      </svg>
      <ArrowUp size={18} aria-hidden="true" />
    </button>
  );
}
