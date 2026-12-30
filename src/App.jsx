import React, { useEffect } from 'react';
import { BrowserRouter, Routes, Route, useLocation } from 'react-router-dom';
import { Header } from './components/Header';
import { Footer } from './components/Footer';
import { HomePage } from './pages/HomePage';
import { AndroidKeysPage } from './pages/AndroidKeysPage';
import { IPhoneKeysPage } from './pages/IPhoneKeysPage';
import { AndroidTvLockerPage } from './pages/AndroidTvLockerPage';
import { GoogleDlcKeysPage } from './pages/GoogleDlcKeysPage';
import { ProductDetailPage } from './pages/ProductDetailPage';
import { ServicesPage } from './pages/ServicesPage';
import { EmiLockerAppPage } from './pages/EmiLockerAppPage';
import { AndroidEmiAppPage } from './pages/AndroidEmiAppPage';
import { ServiceDetailPage } from './pages/ServiceDetailPage';
import { ServiceCatalogDetailPage } from './pages/ServiceCatalogDetailPage';
import { AboutPage } from './pages/AboutPage';
import { BlogPage } from './pages/BlogPage';
import { BlogDetailPage } from './pages/BlogDetailPage';
import { ContactPage } from './pages/ContactPage';
import { LegalPage } from './pages/LegalPage';
import { CATALOG_SERVICES } from './data/catalogData';
import { useParams } from 'react-router-dom';

function ServiceSlugRouter() {
  const { slug } = useParams();
  if (slug === 'emi-locker-app-development') {
    return <EmiLockerAppPage />;
  }
  if (slug === 'android-emi-locker-app-development') {
    return <AndroidEmiAppPage />;
  }
  const isCatalog = CATALOG_SERVICES.some((s) => s.slug === slug);
  return isCatalog ? <ServiceCatalogDetailPage /> : <ServiceDetailPage />;
}

function ScrollHandler() {
  const { pathname, hash } = useLocation();

  useEffect(() => {
    if (hash) {
      const target = document.getElementById(hash.replace('#', ''));
      if (target) {
        target.scrollIntoView({ behavior: 'smooth' });
        return;
      }
    }
    window.scrollTo({ top: 0, behavior: 'instant' });
  }, [pathname, hash]);

  return null;
}

export default function App() {
  return (
    <BrowserRouter>
      <ScrollHandler />
      <div className="min-h-screen flex flex-col bg-white text-[#0A0F1C]">
        <Header />
        <main className="flex-1">
          <Routes>
            <Route path="/" element={<HomePage />} />
            <Route path="/android-keys" element={<AndroidKeysPage />} />
            <Route path="/products/android-keys" element={<AndroidKeysPage />} />
            <Route path="/iphone-keys" element={<IPhoneKeysPage />} />
            <Route path="/products/iphone-keys" element={<IPhoneKeysPage />} />
            <Route path="/android-tv-locker" element={<AndroidTvLockerPage />} />
            <Route path="/products/android-tv-locker" element={<AndroidTvLockerPage />} />
            <Route path="/google-dlc-keys" element={<GoogleDlcKeysPage />} />
            <Route path="/products/google-dlc-keys" element={<GoogleDlcKeysPage />} />
            <Route path="/products/:slug" element={<ProductDetailPage />} />
            <Route path="/services" element={<ServicesPage />} />
            <Route path="/services/:slug" element={<ServiceSlugRouter />} />
            <Route
              path="/emi-locker-app-development"
              element={<EmiLockerAppPage />}
            />
            <Route
              path="/android-emi-locker-app-development"
              element={<AndroidEmiAppPage />}
            />
            <Route
              path="/iphone-emi-locker-app-development"
              element={<ServiceCatalogDetailPage forcedSlug="iphone-emi-locker-app-development" />}
            />
            <Route path="/about" element={<AboutPage />} />
            <Route path="/blog" element={<BlogPage />} />
            <Route path="/blog/:slug" element={<BlogDetailPage />} />
            <Route path="/contact" element={<ContactPage />} />
            <Route path="/disclaimer" element={<LegalPage type="disclaimer" />} />
            <Route path="/privacy-policy" element={<LegalPage type="privacy" />} />
            <Route path="*" element={<HomePage />} />
          </Routes>
        </main>
        <Footer />
      </div>
    </BrowserRouter>
  );
}
