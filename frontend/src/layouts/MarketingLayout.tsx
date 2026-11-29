import { Outlet } from 'react-router-dom';
import { ChatWidget } from '../components/chat/ChatWidget';
import { Navbar } from '../components/marketing/Navbar';
import { Footer } from '../components/marketing/Footer';

export function MarketingLayout() {
  return (
    <div className="flex min-h-screen flex-col bg-paper text-deep">
      <a
        href="#main-content"
        className="sr-only focus:not-sr-only focus:absolute focus:left-4 focus:top-4 focus:z-[60] focus:rounded-lg focus:bg-navy focus:px-4 focus:py-2 focus:text-sm focus:text-paper"
      >
        Skip to content
      </a>
      <Navbar />
      <main id="main-content" className="flex-1">
        <Outlet />
      </main>
      <Footer />
      <ChatWidget />
    </div>
  );
}
