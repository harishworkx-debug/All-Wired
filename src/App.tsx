import { BrowserRouter, Routes, Route } from 'react-router-dom';
import Header from '@/components/Header';
import Footer from '@/components/Footer';
import StickyMobileCall from '@/components/StickyMobileCall';
import ScrollToTop from '@/components/ScrollToTop';
import HomePage from '@/pages/HomePage';
import AboutPage from '@/pages/AboutPage';
import ServicesOverviewPage from '@/pages/ServicesOverviewPage';
import ServiceDetailPage from '@/pages/ServiceDetailPage';
import ServiceAreasPage from '@/pages/ServiceAreasPage';
import ContactPage from '@/pages/ContactPage';
import BlogOverviewPage from '@/pages/BlogOverviewPage';
import BlogPostPage from '@/pages/BlogPostPage';
import PrivacyPolicyPage from '@/pages/PrivacyPolicyPage';
import TermsPage from '@/pages/TermsPage';
import NotFoundPage from '@/pages/NotFoundPage';
import DynamicRoutePage from '@/pages/DynamicRoutePage';
import { USE_LANDING_PAGE_AS_HOME } from '@/siteMode';
import StandaloneLandingPage from '@/standalone-landing/StandaloneLandingPage';

function MainWebsiteLayout({ children }: { children: React.ReactNode }) {
  return (
    <div className="flex min-h-screen flex-col">
      <Header />
      <main className="flex-1 pb-16 lg:pb-0">{children}</main>
      <Footer />
      <StickyMobileCall />
    </div>
  );
}

export default function App() {
  return (
    <BrowserRouter>
      <ScrollToTop />
      <Routes>
        {/* One-Click Root Switcher Route */}
        {USE_LANDING_PAGE_AS_HOME ? (
          <Route path="/" element={<StandaloneLandingPage isRoot={true} />} />
        ) : (
          <Route
            path="/"
            element={
              <MainWebsiteLayout>
                <HomePage />
              </MainWebsiteLayout>
            }
          />
        )}

        {/* Standby routes for the standalone landing page */}
        <Route path="/home-page" element={<StandaloneLandingPage isRoot={false} />} />
        <Route path="/electrician-in-american-fork" element={<StandaloneLandingPage isRoot={false} />} />

        {/* Original multi-page website routes wrapped safely in MainWebsiteLayout */}
        <Route
          path="/about"
          element={
            <MainWebsiteLayout>
              <AboutPage />
            </MainWebsiteLayout>
          }
        />
        <Route
          path="/services"
          element={
            <MainWebsiteLayout>
              <ServicesOverviewPage />
            </MainWebsiteLayout>
          }
        />
        <Route
          path="/services/:serviceSlug"
          element={
            <MainWebsiteLayout>
              <ServiceDetailPage />
            </MainWebsiteLayout>
          }
        />
        <Route
          path="/service-areas"
          element={
            <MainWebsiteLayout>
              <ServiceAreasPage />
            </MainWebsiteLayout>
          }
        />
        <Route
          path="/contact"
          element={
            <MainWebsiteLayout>
              <ContactPage />
            </MainWebsiteLayout>
          }
        />
        <Route
          path="/blog"
          element={
            <MainWebsiteLayout>
              <BlogOverviewPage />
            </MainWebsiteLayout>
          }
        />
        <Route
          path="/blog/:slug"
          element={
            <MainWebsiteLayout>
              <BlogPostPage />
            </MainWebsiteLayout>
          }
        />
        <Route
          path="/privacy-policy"
          element={
            <MainWebsiteLayout>
              <PrivacyPolicyPage />
            </MainWebsiteLayout>
          }
        />
        <Route
          path="/terms-and-conditions"
          element={
            <MainWebsiteLayout>
              <TermsPage />
            </MainWebsiteLayout>
          }
        />
        <Route
          path="/404"
          element={
            <MainWebsiteLayout>
              <NotFoundPage />
            </MainWebsiteLayout>
          }
        />
        <Route
          path="/electrician/:slug"
          element={
            <MainWebsiteLayout>
              <DynamicRoutePage />
            </MainWebsiteLayout>
          }
        />
        <Route
          path=":slug"
          element={
            <MainWebsiteLayout>
              <DynamicRoutePage />
            </MainWebsiteLayout>
          }
        />
        <Route
          path="*"
          element={
            <MainWebsiteLayout>
              <NotFoundPage />
            </MainWebsiteLayout>
          }
        />
      </Routes>
    </BrowserRouter>
  );
}
