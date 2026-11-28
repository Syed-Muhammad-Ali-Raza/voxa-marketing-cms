import { Outlet } from 'react-router-dom';
import { ChatWidget } from '../components/chat/ChatWidget';
import { Navbar } from '../components/marketing/Navbar';
import { Footer } from '../components/marketing/Footer';

export function MarketingLayout() {
  return (
    <div className="flex min-h-screen flex-col bg-paper text-deep">
      <Navbar />
      <main className="flex-1">
        <Outlet />
      </main>
      <Footer />
      <ChatWidget />
    </div>
  );
}
