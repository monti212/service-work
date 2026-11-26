import { Outlet } from 'react-router-dom';
import Header from './Header';
import Footer from './Footer';
import HelpStrip from './HelpStrip';
import ScrollToTop from './ScrollToTop';
import Seo from './Seo';

export default function Layout() {
  return (
    <div className="min-h-screen flex flex-col bg-white font-sans">
      <Seo />
      <ScrollToTop />
      <HelpStrip />
      <Header />
      <main className="flex-1">
        <Outlet />
      </main>
      <Footer />
    </div>
  );
}
