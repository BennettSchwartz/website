import { ArrowRight, ArrowUpRight, Landmark, Layers, Trophy } from 'lucide-react';
import { Landscape } from './Landscape';

const destinations = [
  { name: 'Projects', href: '/projects', Icon: Layers },
  { name: 'Competitions', href: '/competitions', Icon: Trophy },
  { name: 'Political Advocacy', href: 'https://politics.gustycube.com', Icon: Landmark, external: true },
];

export function Home() {
  return (
    <main id="main-content" tabIndex={-1}>
      <div className="intro">
        <h1>Bennett<br />Schwartz</h1>
        <p>
          <span>Student,</span> <span>software developer,</span>{' '}
          <span>political advocate,</span> <span>and founder</span>
        </p>
      </div>
      <Landscape />
      <nav id="work" aria-label="Work and advocacy">
        {destinations.map(({ name, href, Icon, external }) => {
          const Arrow = external ? ArrowUpRight : ArrowRight;
          return (
            <a key={href} href={href} target={external ? '_blank' : undefined} rel={external ? 'noopener noreferrer' : undefined}>
              <Icon className="section-icon" aria-hidden="true" />
              {name}
              <Arrow className="arrow-icon" aria-hidden="true" strokeWidth={1.5} />
            </a>
          );
        })}
      </nav>
    </main>
  );
}
