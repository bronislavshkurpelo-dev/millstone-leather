import React, { useState, useEffect } from 'react';
import Navbar from './components/Navbar';
import Footer from './components/Footer';
import AdminPanel from './components/AdminPanel';
import LegalModal from './components/LegalModal';
import CookieBanner from './components/CookieBanner';
import HomePage from './pages/HomePage';
import CatalogPage from './pages/CatalogPage';
import ProductPage from './pages/ProductPage';
import CustomOrderCalculator from './components/CustomOrderCalculator';
import Contacts from './components/Contacts';
import { RouterProvider, useRouter, Link } from './utils/router';

function PageContent({ onOpenLegal }) {
  const { path } = useRouter();

  // Match /product/:id
  const productMatch = path.match(/^\/product\/([^/]+)\/?$/);
  if (productMatch) {
    return <ProductPage productId={productMatch[1]} onOpenLegal={onOpenLegal} />;
  }

  if (path === '/catalog' || path === '/catalog/') {
    return <CatalogPage />;
  }

  if (path === '/calculator' || path === '/calculator/') {
    return (
      <div className="bg-[#130D07] min-h-[75vh]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-8">
          <nav className="text-xs text-[#8E7A64] flex items-center gap-2">
            <Link to="/" className="hover:text-[#FFB95A] transition-colors">Главная</Link>
            <span>/</span>
            <span className="text-[#EFE3D4] font-semibold">Калькулятор заказа</span>
          </nav>
        </div>
        <CustomOrderCalculator onOpenLegal={onOpenLegal} />
      </div>
    );
  }

  if (path === '/contacts' || path === '/contacts/') {
    return (
      <div className="bg-[#130D07] min-h-[75vh]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-8">
          <nav className="text-xs text-[#8E7A64] flex items-center gap-2">
            <Link to="/" className="hover:text-[#FFB95A] transition-colors">Главная</Link>
            <span>/</span>
            <span className="text-[#EFE3D4] font-semibold">Контакты и доставка</span>
          </nav>
        </div>
        <Contacts onOpenLegal={onOpenLegal} />
      </div>
    );
  }

  return <HomePage />;
}

function AppShell() {
  const [isAdminOpen, setIsAdminOpen] = useState(
    typeof window !== 'undefined' && window.location.hash === '#admin'
  );
  const [legalDoc, setLegalDoc] = useState(null);

  useEffect(() => {
    const handleHashChange = () => {
      if (window.location.hash === '#admin') {
        setIsAdminOpen(true);
      } else if (window.location.hash === '#privacy') {
        setLegalDoc('privacy');
      } else if (window.location.hash === '#terms') {
        setLegalDoc('terms');
      }
    };
    window.addEventListener('hashchange', handleHashChange);
    return () => window.removeEventListener('hashchange', handleHashChange);
  }, []);

  const handleCloseAdmin = () => {
    setIsAdminOpen(false);
    if (window.location.hash === '#admin') {
      history.replaceState(null, '', window.location.pathname);
    }
  };

  const handleOpenAdmin = () => {
    setIsAdminOpen(true);
    window.location.hash = '#admin';
  };

  const handleOpenLegal = (docType = 'privacy') => {
    setLegalDoc(docType);
  };

  const handleCloseLegal = () => {
    setLegalDoc(null);
    if (window.location.hash === '#privacy' || window.location.hash === '#terms') {
      history.replaceState(null, '', window.location.pathname);
    }
  };

  return (
    <div className="min-h-screen bg-[#130D07] text-[#F7EFE4] flex flex-col font-sans selection:bg-[#FFB95A] selection:text-[#0E0A06]">
      <Navbar onOpenAdmin={handleOpenAdmin} />
      <main className="flex-grow">
        <PageContent onOpenLegal={handleOpenLegal} />
      </main>
      <Footer onOpenAdmin={handleOpenAdmin} onOpenLegal={handleOpenLegal} />

      {/* Cookie Consent Banner (152-FZ Compliance) */}
      <CookieBanner onOpenLegal={handleOpenLegal} />

      {/* Legal Documents Modal */}
      <LegalModal
        isOpen={Boolean(legalDoc)}
        onClose={handleCloseLegal}
        initialTab={legalDoc || 'privacy'}
      />

      {/* Master Admin Modal */}
      {isAdminOpen && <AdminPanel onClose={handleCloseAdmin} />}
    </div>
  );
}

export default function App() {
  return (
    <RouterProvider>
      <AppShell />
    </RouterProvider>
  );
}
