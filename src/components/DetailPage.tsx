import type { DetailPage as DetailPageContent } from '../content/pages';
import { ArrowIcon } from './ArrowIcon';

export function DetailPage({ page }: { page: DetailPageContent }) {
  const project = page.path.startsWith('/projects/');
  return (
    <main className={page.path === '/projects' ? 'detail-main project-index' : 'detail-main'} id="main-content" tabIndex={-1}>
      <article className="detail-article" id={page.path === '/about' ? 'about' : undefined}>
        <a className="text-link detail-back" href={project ? '/projects' : '/'}>
          ← Back to {project ? 'projects' : 'home'}
        </a>
        <header className="detail-heading">
          <h1>{page.title}</h1>
          <p className="detail-lead">{page.description}</p>
        </header>
        <div className="detail-body">
          {page.sections.map((section, index) => (
            <section id={section.id} className="detail-section" key={section.heading ?? index}>
              {section.heading && (
                <h2>
                  {section.href
                    ? <a href={section.href}>{section.heading} <ArrowIcon /></a>
                    : section.heading}
                </h2>
              )}
              {section.paragraphs?.map((paragraph) => <p key={paragraph}>{paragraph}</p>)}
              {section.links && (
                <ul className="detail-links">
                  {section.links.map((link) => <li key={link.href}><a className="text-link" href={link.href}>{link.label} <ArrowIcon /></a></li>)}
                </ul>
              )}
            </section>
          ))}
        </div>
      </article>
    </main>
  );
}

export function NotFound() {
  return (
    <main className="detail-main" id="main-content" tabIndex={-1}>
      <div className="detail-article detail-heading">
        <p className="kicker">404</p>
        <h1>Page not found</h1>
        <p className="detail-lead">This page could not be found.</p>
        <a className="text-link" href="/">Return home <ArrowIcon /></a>
      </div>
    </main>
  );
}
