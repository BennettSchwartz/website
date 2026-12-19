import { Moon, Sun } from 'lucide-react';
import { ArrowIcon } from './ArrowIcon';

const links = [
  { label: 'About', href: '/about' },
  { label: 'Experience', href: '/about#experience' },
  { label: 'Writing', href: '/writing' },
  { label: 'Research', href: 'https://research.gustycube.com', external: true },
];

function toggleTheme() {
  const root = document.documentElement;
  const current = root.dataset.theme ?? (matchMedia('(prefers-color-scheme: dark)').matches ? 'night' : 'day');
  root.dataset.theme = current === 'night' ? 'day' : 'night';
  try {
    localStorage.setItem('theme', root.dataset.theme);
  } catch {
    // The switch still works when storage is disabled.
  }
}

export function Navbar({ path }: { path: string }) {
  return (
    <header className="top">
      <a className="mark" href="/">
        <img src="/avatar-pixel.png" alt="" width="48" height="48" />
        GustyCube
      </a>
      <nav aria-label="Primary">
        {links.map(({ label, href, external }) => (
          <a key={href} href={href} aria-current={path === href ? 'page' : undefined}
            target={external ? '_blank' : undefined} rel={external ? 'noopener noreferrer' : undefined}>
            {label}{external && <ArrowIcon />}
          </a>
        ))}
      </nav>
      <button className="theme-toggle" type="button" onClick={toggleTheme}>
        <span className="when-night"><Sun aria-hidden="true" /><span className="sr-only">Switch to light mode</span></span>
        <span className="when-day"><Moon aria-hidden="true" /><span className="sr-only">Switch to dark mode</span></span>
      </button>
    </header>
  );
}
