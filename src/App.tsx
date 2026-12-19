import { useEffect } from 'react';
import { DetailPage, NotFound } from './components/DetailPage';
import { Footer } from './components/Footer';
import { Home } from './components/Home';
import { Navbar } from './components/Navbar';
import { detailPages } from './content/pages';
import { normalizePath } from './content/site';
import { getMetaTags, updateMetaTags } from './utils/updateMetaTags';

export default function App({ path = typeof window === 'undefined' ? '/' : window.location.pathname }: { path?: string }) {
  const pathname = normalizePath(path);
  const page = detailPages.find((item) => item.path === pathname);
  const home = pathname === '/';

  useEffect(() => {
    document.documentElement.classList.remove('no-js');
    updateMetaTags(getMetaTags(pathname));
    // Keep bookmarks to sections that moved off the homepage working.
    if (home && ['#about', '#experience', '#interests'].includes(location.hash)) {
      location.replace('/about' + location.hash);
    } else if (home && ['#gusty-laboratories', '#gustyhost'].includes(location.hash)) {
      location.replace('/projects/gustyhost');
    } else if (home && location.hash === '#recognition-heading') {
      location.replace('/competitions');
    }
  }, [pathname, home]);

  return (
    <div id={home ? 'hero' : 'page-top'} className={home ? 'site home' : 'site'}>
      <a className="skip-link" href="#main-content">Skip to content</a>
      <Navbar path={pathname} />
      {home ? <Home /> : page ? <DetailPage page={page} /> : <NotFound />}
      <Footer />
    </div>
  );
}
