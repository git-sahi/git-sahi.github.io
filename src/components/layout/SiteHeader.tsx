type Theme = 'light' | 'dark';
import { siteContent } from '../../data/siteContent';

type SiteHeaderProps = {
  theme: Theme;
  onToggleTheme: () => void;
};

const navigationItems = [
  { label: 'Home', href: '#home', available: true },
  { label: 'About', href: '#about', available: true },
  { label: 'Projects', href: '#projects', available: true },
  { label: 'Skills', href: '#skills', available: true },
  { label: 'Contact', href: '#contact', available: true },
];

export function SiteHeader({ theme, onToggleTheme }: SiteHeaderProps) {
  return (
    <header className="site-header">
      <a className="site-brand" href="#home" aria-label="Go to home">
        {siteContent.name.toUpperCase()}
      </a>

      <nav className="site-navigation" aria-label="Main navigation">
        {navigationItems.map((item) =>
          item.available ? (
            <a className="navigation-link" href={item.href} key={item.label}>
              {item.label}
            </a>
          ) : (
            <span className="navigation-link is-pending" aria-disabled="true" key={item.label}>
              {item.label}
            </span>
          ),
        )}
      </nav>

      <div className="header-actions">
        <button
          aria-label={`Switch to ${theme === 'dark' ? 'light' : 'dark'} mode`}
          className="theme-toggle"
          onClick={onToggleTheme}
          type="button"
        >
          {theme === 'dark' ? <SunIcon /> : <MoonIcon />}
        </button>
        <a className="header-contact" href="#contact">
          Contact
        </a>
      </div>
    </header>
  );
}

function SunIcon() {
  return (
    <svg aria-hidden="true" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7">
      <circle cx="12" cy="12" r="4" />
      <path d="M12 2v2m0 16v2M4.93 4.93l1.42 1.42m11.3 11.3 1.42 1.42M2 12h2m16 0h2M4.93 19.07l1.42-1.42m11.3-11.3 1.42-1.42" />
    </svg>
  );
}

function MoonIcon() {
  return (
    <svg aria-hidden="true" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7">
      <path d="M20.3 15.2A8.4 8.4 0 0 1 8.8 3.7 8.5 8.5 0 1 0 20.3 15.2Z" />
    </svg>
  );
}
