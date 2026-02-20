import React from 'react';
import { BrowserRouter, Routes, Route } from 'react-router-dom';
import { ThemeProvider } from './contexts/ThemeContext';
import { LanguageProvider } from './contexts/LanguageContext';
import { AuthProvider } from './contexts/AuthContext';
import { CarProvider } from './contexts/CarContext';
import { Header } from './components/Header';
import { CategoryNavbar } from './components/CategoryNavbar';
import { Footer } from './components/Footer';
import { HomePage } from './pages/HomePage';
import { CatalogPage } from './pages/CatalogPage';
import { CarDetailPage } from './pages/CarDetailPage';
import { FavoritesPage } from './pages/FavoritesPage';
import { ComparisonPage } from './pages/ComparisonPage';
import { ProfilePage } from './pages/ProfilePage';
import { AboutPage } from './pages/AboutPage';
import { ContactPage } from './pages/ContactPage';
import { DealersPage } from './pages/DealersPage';
import { PartsPage } from './pages/PartsPage';
import { SpecialPage } from './pages/SpecialPage';
import { ServicesPage } from './pages/ServicesPage';
import { NewsPage } from './pages/NewsPage';
import { NewsDetailPage } from './pages/NewsDetailPage';
import { SpecialCategoryPage } from './pages/SpecialCategoryPage';

export default function App() {
  return (
    <BrowserRouter>
      <ThemeProvider>
        <LanguageProvider>
          <AuthProvider>
            <CarProvider>
              <div className="flex flex-col min-h-screen bg-white dark:bg-gray-900 transition-colors">
                <Header />
                <CategoryNavbar />
                <main className="flex-1">
                  <Routes>
                    <Route path="/" element={<HomePage />} />
                    <Route path="/catalog" element={<CatalogPage />} />
                    <Route path="/car/:id" element={<CarDetailPage />} />
                    <Route path="/favorites" element={<FavoritesPage />} />
                    <Route path="/comparison" element={<ComparisonPage />} />
                    <Route path="/profile" element={<ProfilePage />} />
                    <Route path="/about" element={<AboutPage />} />
                    <Route path="/contact" element={<ContactPage />} />
                    <Route path="/dealers" element={<DealersPage />} />
                    <Route path="/parts" element={<PartsPage />} />
                    <Route path="/special" element={<SpecialPage />} />
                    <Route path="/special/:category" element={<SpecialCategoryPage />} />
                    <Route path="/services" element={<ServicesPage />} />
                    <Route path="/news" element={<NewsPage />} />
                    <Route path="/news/:id" element={<NewsDetailPage />} />
                  </Routes>
                </main>
                <Footer />
              </div>
            </CarProvider>
          </AuthProvider>
        </LanguageProvider>
      </ThemeProvider>
    </BrowserRouter>
  );
}