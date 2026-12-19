import { GitHubIcon, LinkedInIcon, SubstackIcon, XIcon } from './SocialIcons';
import { ArrowIcon } from './ArrowIcon';

const socials = [
  { name: 'GitHub', href: 'https://github.com/BennettSchwartz', Icon: GitHubIcon },
  { name: 'X', href: 'https://x.com/BennettSchwartz', Icon: XIcon },
  { name: 'LinkedIn', href: 'https://www.linkedin.com/in/gustycube/', Icon: LinkedInIcon },
  { name: 'Substack', href: 'https://gustycube.substack.com', Icon: SubstackIcon },
];

export function Footer() {
  return (
    <footer id="contact">
      <nav aria-label="Social links">
        {socials.map(({ name, href, Icon }) => (
          <a key={name} aria-label={name} title={name} href={href} target="_blank" rel="noopener noreferrer">
            <Icon />
          </a>
        ))}
      </nav>
      <a className="email" href="mailto:gc@gustycube.xyz">gc@gustycube.xyz <ArrowIcon /></a>
    </footer>
  );
}
