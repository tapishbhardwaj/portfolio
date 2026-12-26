import { Mail } from 'lucide-react';
import { SOCIAL_LINKS } from '../data/profile';
import { GitHubIcon, LinkedInIcon } from './BrandIcons';

interface SocialLinksProps {
  size?: 'md' | 'sm';
  className?: string;
}

export function SocialLinks({ size = 'md', className = '' }: SocialLinksProps) {
  return (
    <div className={`social-links ${className}`.trim()}>
      {SOCIAL_LINKS.map((item) => {
        const isExternal = item.id !== 'email';
        return (
          <a
            key={item.id}
            href={item.href}
            aria-label={`${item.label} (${item.handle})`}
            title={item.label}
            className={`social-btn ${size === 'sm' ? 'social-btn--sm' : ''}`.trim()}
            target={isExternal ? '_blank' : undefined}
            rel={isExternal ? 'noopener noreferrer' : undefined}
          >
            {item.id === 'github' && <GitHubIcon width={size === 'sm' ? 16 : 18} height={size === 'sm' ? 16 : 18} />}
            {item.id === 'linkedin' && <LinkedInIcon width={size === 'sm' ? 16 : 18} height={size === 'sm' ? 16 : 18} />}
            {item.id === 'email' && <Mail size={size === 'sm' ? 16 : 18} aria-hidden="true" />}
          </a>
        );
      })}
    </div>
  );
}
