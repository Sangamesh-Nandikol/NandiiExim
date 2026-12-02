import React, { useEffect, useState } from 'react';
import { Header } from './components/Header';
import { Footer } from './components/Footer';
import { HomePage } from './pages/HomePage';
import { AboutPage } from './pages/AboutPage';
import { ProductsPage } from './pages/ProductsPage';
import { ProductDetailPage } from './pages/ProductDetailPage';
import { ServicesPage } from './pages/ServicesPage';
import { QualityCompliancePage } from './pages/QualityCompliancePage';
import { MarketsPage } from './pages/MarketsPage';
import { InsightsPage } from './pages/InsightsPage';
import { ContactPage } from './pages/ContactPage';
import { LegalPage } from './pages/LegalPage';
import type { LegalDocKey } from './data/company';

function normalizePath(pathname: string): string {
  if (!pathname || pathname === '/') return '/';
  return pathname.replace(/\/+$/, '') || '/';
}

export default function App() {
  const [currentPath, setCurrentPath] = useState<string>(() =>
    normalizePath(window.location.pathname),
  );
  const [preselectedProduct, setPreselectedProduct] = useState<string | undefined>(undefined);

  useEffect(() => {
    const onPopState = () => {
      setCurrentPath(normalizePath(window.location.pathname));
    };
    window.addEventListener('popstate', onPopState);
    return () => window.removeEventListener('popstate', onPopState);
  }, []);

  const navigate = (targetPath: string) => {
    const clean = normalizePath(targetPath);
    if (clean !== currentPath) {
      window.history.pushState({}, '', clean);
      setCurrentPath(clean);
    }
    window.scrollTo(0, 0);
  };

  const handleRequestQuoteForProduct = (productName: string) => {
    setPreselectedProduct(productName);
    navigate('/contact');
  };

  const renderPage = () => {
    if (currentPath === '/') {
      return (
        <HomePage
          onNavigate={navigate}
          onRequestQuoteForProduct={handleRequestQuoteForProduct}
        />
      );
    }
    if (currentPath === '/about') {
      return <AboutPage onNavigate={navigate} />;
    }
    if (currentPath === '/products') {
      return (
        <ProductsPage
          onNavigate={navigate}
          onRequestQuoteForProduct={handleRequestQuoteForProduct}
        />
      );
    }
    if (currentPath.startsWith('/products/')) {
      const slug = currentPath.replace('/products/', '');
      return (
        <ProductDetailPage
          slug={slug}
          onNavigate={navigate}
          onRequestQuoteForProduct={handleRequestQuoteForProduct}
        />
      );
    }
    if (currentPath === '/services') {
      return <ServicesPage onNavigate={navigate} />;
    }
    if (currentPath === '/quality') {
      return <QualityCompliancePage onNavigate={navigate} />;
    }
    if (currentPath === '/markets') {
      return <MarketsPage onNavigate={navigate} />;
    }
    if (currentPath === '/insights') {
      return <InsightsPage onNavigate={navigate} />;
    }
    if (currentPath === '/contact') {
      return <ContactPage preselectedProduct={preselectedProduct} />;
    }
    if (currentPath.startsWith('/legal/')) {
      const docKey = currentPath.replace('/legal/', '') as LegalDocKey;
      return <LegalPage docKey={docKey} onNavigate={navigate} />;
    }
    return (
      <HomePage
        onNavigate={navigate}
        onRequestQuoteForProduct={handleRequestQuoteForProduct}
      />
    );
  };

  return (
    <div className="min-h-screen flex flex-col bg-[#F7F7F2] text-[#252C29]">
      <Header currentPath={currentPath} onNavigate={navigate} />
      <main className="flex-1">{renderPage()}</main>
      <Footer onNavigate={navigate} />
    </div>
  );
}
