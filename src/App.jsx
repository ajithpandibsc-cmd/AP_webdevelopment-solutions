import React, { useState, useEffect } from 'react';
import { ThreeBackground } from './components/ThreeBackground.jsx';
import { Navbar } from './components/Navbar.jsx';
import { Hero } from './components/Hero.jsx';
import { ShowcaseSlider } from './components/ShowcaseSlider.jsx';
import { TechStack } from './components/TechStack.jsx';
import { Services } from './components/Services.jsx';
import { Portfolio } from './components/Portfolio.jsx';
import { ContactSection } from './components/ContactSection.jsx';
import { Footer } from './components/Footer.jsx';
import { OrderModal } from './components/OrderModal.jsx';
import { OrderReceiptModal } from './components/OrderReceiptModal.jsx';
import { OrderTrackerModal } from './components/OrderTrackerModal.jsx';
import { AdminPortal } from './components/AdminPortal.jsx';
import { MSSQLStudioModal } from './components/MSSQLStudioModal.jsx';
import { CustomerPortalModal } from '@/components/CustomerPortalModal.jsx';

export default function App() {
  const [isOrderModalOpen, setIsOrderModalOpen] = useState(false);
  const [isTrackerModalOpen, setIsTrackerModalOpen] = useState(false);
  const [isAdminPortalOpen, setIsAdminPortalOpen] = useState(false);
  const [isMSSQLStudioOpen, setIsMSSQLStudioOpen] = useState(false);
  const [isCustomerPortalOpen, setIsCustomerPortalOpen] = useState(false);

  const [selectedPackage, setSelectedPackage] = useState(null);
  const [currentUser, setCurrentUser] = useState(null);
  const [activeTheme, setActiveTheme] = useState('cyan');

  const [lastPlacedOrder, setLastPlacedOrder] = useState(null);
  const [trackerOrderId, setTrackerOrderId] = useState('');
  const [performanceMode, setPerformanceMode] = useState(false);
  const [activeOrdersCount, setActiveOrdersCount] = useState(0);

  // Fetch stats on initial mount
  useEffect(() => {
    fetch('/api/stats')
      .then(async res => {
        const contentType = res.headers.get('content-type') || '';
        try {
          const text = await res.text();
          if (res.ok && text && contentType.includes('application/json')) {
            return JSON.parse(text);
          }
        } catch (e) {
          console.warn('Stats fetch non-JSON body note:', e);
        }
        return null;
      })
      .then(data => {
        if (data && typeof data.activeOrders === 'number') {
          setActiveOrdersCount(data.activeOrders);
        }
      })
      .catch(err => console.warn('Note loading stats:', err));
  }, []);

  const handleOpenOrderModal = (pkg) => {
    setSelectedPackage(pkg || null);
    setIsOrderModalOpen(true);
  };

  const handleOrderSuccess = (order) => {
    setLastPlacedOrder(order);
    setActiveOrdersCount(prev => prev + 1);
  };

  const handleOpenTracker = (orderId) => {
    setTrackerOrderId(orderId || '');
    setIsTrackerModalOpen(true);
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-900 via-indigo-950 to-slate-900 text-slate-100 font-sans selection:bg-cyan-500 selection:text-slate-950 relative overflow-x-hidden">
      
      {/* 3D WebGL Background Engine */}
      <ThreeBackground performanceMode={performanceMode} />

      {/* Main Page Content Overlay */}
      <div className="relative z-10 flex flex-col min-h-screen">
        
        {/* Navigation Bar */}
        <Navbar
          onOpenOrderModal={() => handleOpenOrderModal()}
          onOpenTrackerModal={() => handleOpenTracker()}
          onOpenAdminPortal={() => setIsAdminPortalOpen(true)}
          onOpenMSSQLStudio={() => setIsMSSQLStudioOpen(true)}
          onOpenCustomerPortal={() => setIsCustomerPortalOpen(true)}
          currentUser={currentUser}
          performanceMode={performanceMode}
          onTogglePerformanceMode={() => setPerformanceMode(!performanceMode)}
          activeOrdersCount={activeOrdersCount}
        />

        {/* Page Sections */}
        <main className="flex-1 space-y-12">
          <Hero onOpenOrderModal={() => handleOpenOrderModal()} />

          {/* Interactive Multi-Slide Carousel Showcase */}
          <div id="slideshow">
            <ShowcaseSlider />
          </div>

          <TechStack />
          <Services onSelectPackage={(pkg) => handleOpenOrderModal(pkg)} />
          <Portfolio />
          <ContactSection />
        </main>

        {/* Footer */}
        <Footer />
      </div>

      {/* Interactive Modals */}
      <CustomerPortalModal
        isOpen={isCustomerPortalOpen}
        onClose={() => setIsCustomerPortalOpen(false)}
        currentUser={currentUser}
        setCurrentUser={setCurrentUser}
        activeTheme={activeTheme}
        onSelectTheme={(theme) => setActiveTheme(theme)}
      />

      <OrderModal
        isOpen={isOrderModalOpen}
        onClose={() => setIsOrderModalOpen(false)}
        selectedPackage={selectedPackage}
        onOrderSuccess={handleOrderSuccess}
      />

      <OrderReceiptModal
        order={lastPlacedOrder}
        onClose={() => setLastPlacedOrder(null)}
        onTrackOrder={(id) => handleOpenTracker(id)}
      />

      <OrderTrackerModal
        isOpen={isTrackerModalOpen}
        onClose={() => setIsTrackerModalOpen(false)}
        initialOrderId={trackerOrderId}
      />

      <AdminPortal
        isOpen={isAdminPortalOpen}
        onClose={() => setIsAdminPortalOpen(false)}
        onOpenMSSQLStudio={() => {
          setIsAdminPortalOpen(false);
          setIsMSSQLStudioOpen(true);
        }}
      />

      <MSSQLStudioModal
        isOpen={isMSSQLStudioOpen}
        onClose={() => setIsMSSQLStudioOpen(false)}
      />

    </div>
  );
}
