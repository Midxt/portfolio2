import { Outlet } from 'react-router-dom';
import { BackToTop } from './BackToTop';
import { Footer } from './Footer';
import { Navbar } from './Navbar';
import { ScrollToHash } from './ScrollToHash';

export function Layout() {
  return (
    <div className="page-shell">
      <ScrollToHash />
      <Navbar />
      <main>
        <Outlet />
      </main>
      <Footer />
      <BackToTop />
    </div>
  );
}
