/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useState } from 'react';
import Navbar from './components/Navbar';
import Footer from './components/Footer';
import PricingScreen from './screens/PricingScreen';
import CheckoutScreen from './screens/CheckoutScreen';
import SuccessScreen from './screens/SuccessScreen';
import PaymentFailedScreen from './screens/PaymentFailedScreen';
import CategoryScreen from './screens/CategoryScreen';
import CreatePropertyScreen from './screens/CreatePropertyScreen';
import CreateHotelRoomScreen from './screens/CreateHotelRoomScreen';
import CreateAssetScreen from './screens/CreateAssetScreen';
import BrowseScreen from './screens/BrowseScreen';
import DashboardScreen from './screens/DashboardScreen';
import ProfileScreen from './screens/ProfileScreen';
import TwoFactorAuthScreen from './screens/TwoFactorAuthScreen';
import MessagesScreen from './screens/MessagesScreen';
import OwnerProfileScreen from './screens/OwnerProfileScreen';
import VerificationScreen from './screens/VerificationScreen';
import ContractScreen from './screens/ContractScreen';
import DisputesScreen from './screens/DisputesScreen';
import AIListingAssistantScreen from './screens/AIListingAssistantScreen';
import SmartLockScreen from './screens/SmartLockScreen';
import { Screen, Plan, Listing, RentalAgreement, Dispute } from './types';

export default function App() {
  const [currentScreen, setCurrentScreen] = useState<Screen>('browse');
  const [selectedPlan, setSelectedPlan] = useState<Plan | null>(null);
  const [isPro, setIsPro] = useState(false);
  const [is2FAEnabled, setIs2FAEnabled] = useState(false);
  const [isVerified, setIsVerified] = useState(false);
  const [isLoggedIn, setIsLoggedIn] = useState(false);
  const [bookingDetails, setBookingDetails] = useState<{
    listing: Listing;
    startDate: Date;
    endDate: Date;
    totalPrice: number;
  } | null>(null);
  const [signedAgreement, setSignedAgreement] = useState<RentalAgreement | null>(null);
  const [agreements, setAgreements] = useState<RentalAgreement[]>([]);
  const [disputes, setDisputes] = useState<Dispute[]>([]);

  const handleSignIn = () => {
    if (is2FAEnabled) {
      setCurrentScreen('two-factor');
    } else {
      setIsLoggedIn(true);
      // isVerified is now managed separately through the verification screen
    }
  };

  const handleVerify2FA = () => {
    setIsLoggedIn(true);
    setCurrentScreen('browse');
  };

  const handleCompleteVerification = () => {
    setIsVerified(true);
    setCurrentScreen('profile');
    window.scrollTo(0, 0);
  };

  const handleBook = (listing: Listing, startDate: Date, endDate: Date, totalPrice: number) => {
    setBookingDetails({ listing, startDate, endDate, totalPrice });
    setCurrentScreen('contract');
    window.scrollTo(0, 0);
  };

  const handleSignContract = (agreement: RentalAgreement) => {
    setSignedAgreement(agreement);
    setCurrentScreen('checkout');
    window.scrollTo(0, 0);
  };

  const handleFileClaim = (agreementId: string, amount: number, reason: string, evidence: string[]) => {
    const newDispute: Dispute = {
      id: `DIS-${Math.random().toString(36).substr(2, 9).toUpperCase()}`,
      agreementId,
      claimantId: 'owner-456',
      defendantId: 'user-123',
      amount,
      reason,
      evidence,
      status: 'pending',
      createdAt: new Date().toISOString()
    };
    setDisputes([newDispute, ...disputes]);
    setAgreements(agreements.map(a => a.id === agreementId ? { ...a, depositStatus: 'disputed' } : a));
  };

  const handleResolveDispute = (disputeId: string, resolution: 'resolved' | 'rejected') => {
    setDisputes(disputes.map(d => d.id === disputeId ? { ...d, status: resolution } : d));
    const dispute = disputes.find(d => d.id === disputeId);
    if (dispute) {
      setAgreements(agreements.map(a => a.id === dispute.agreementId ? { ...a, depositStatus: resolution === 'resolved' ? 'claimed' : 'released' } : a));
    }
  };

  const handleSaveAIListing = (result: any) => {
    console.log("AI Listing Saved:", result);
    setCurrentScreen('dashboard');
  };

  const handleSelectPlan = (plan: Plan) => {
    setSelectedPlan(plan);
    setCurrentScreen('checkout');
    window.scrollTo(0, 0);
  };

  const handleSubscribe = () => {
    if (signedAgreement) {
      setAgreements([signedAgreement, ...agreements]);
      setSignedAgreement(null);
      setBookingDetails(null);
    }
    setIsPro(true);
    setCurrentScreen('success');
    window.scrollTo(0, 0);
  };

  const handleDashboard = () => {
    setCurrentScreen('dashboard');
    window.scrollTo(0, 0);
  };

  const handleSelectCategory = (cat: string) => {
    if (cat === 'property') setCurrentScreen('create-property');
    else if (cat === 'hotel-room') setCurrentScreen('create-hotel-room');
    else if (cat === 'asset') setCurrentScreen('create-asset');
    else if (cat === 'guest-house') setCurrentScreen('create-guest-house');
    window.scrollTo(0, 0);
  };

  const renderScreen = () => {
    switch (currentScreen) {
      case 'pricing':
        return <PricingScreen onSelectPlan={handleSelectPlan} />;
      case 'checkout':
        return (
          <CheckoutScreen 
            plan={selectedPlan!} 
            agreement={signedAgreement!}
            onSubscribe={handleSubscribe} 
            onFail={() => { setCurrentScreen('payment-failed'); window.scrollTo(0, 0); }} 
            onBack={() => setCurrentScreen(bookingDetails ? 'contract' : 'pricing')}
          />
        );
      case 'success':
        return <SuccessScreen onDashboard={handleDashboard} />;
      case 'payment-failed':
        return (
          <PaymentFailedScreen 
            onRetry={() => setCurrentScreen('checkout')} 
            onBackToPricing={() => setCurrentScreen('pricing')} 
          />
        );
      case 'category':
        return <CategoryScreen onSelect={handleSelectCategory} />;
      case 'create-property':
      case 'create-guest-house':
        return <CreatePropertyScreen onBack={() => setCurrentScreen('category')} />;
      case 'create-hotel-room':
        return <CreateHotelRoomScreen onBack={() => setCurrentScreen('category')} />;
      case 'create-asset':
        return <CreateAssetScreen onBack={() => setCurrentScreen('category')} />;
      case 'browse':
        return (
          <BrowseScreen 
            isPro={isPro} 
            onGoPro={() => setCurrentScreen('pricing')} 
            onMessage={() => setCurrentScreen('messages')} 
            onViewOwner={() => { setCurrentScreen('owner-profile'); window.scrollTo(0, 0); }}
          />
        );
      case 'dashboard':
        return <DashboardScreen onNavigate={setCurrentScreen} />;
      case 'profile':
        return (
          <ProfileScreen 
            is2FAEnabled={is2FAEnabled} 
            isVerified={isVerified}
            onToggle2FA={() => setIs2FAEnabled(!is2FAEnabled)} 
            onStartVerification={() => setCurrentScreen('verification')}
          />
        );
      case 'two-factor':
        return <TwoFactorAuthScreen onVerify={handleVerify2FA} onCancel={() => setCurrentScreen('browse')} />;
      case 'messages':
        return <MessagesScreen />;
      case 'disputes':
        return (
          <DisputesScreen 
            agreements={agreements}
            disputes={disputes}
            onFileClaim={handleFileClaim}
            onResolveDispute={handleResolveDispute}
            onBack={() => setCurrentScreen('dashboard')}
          />
        );
      case 'ai-assistant':
        return <AIListingAssistantScreen onBack={() => setCurrentScreen('dashboard')} onSave={handleSaveAIListing} />;
      case 'smart-lock':
        const activeAgreement = agreements[0]; // For demo purposes, pick the first one
        const activeListing = OWNER_LISTINGS[0]; // For demo purposes
        return <SmartLockScreen agreement={activeAgreement} listing={activeListing} onBack={() => setCurrentScreen('dashboard')} />;
      case 'owner-profile':
        return (
          <OwnerProfileScreen 
            onMessage={() => setCurrentScreen('messages')} 
            onBook={handleBook}
          />
        );
      case 'contract':
        if (!bookingDetails) {
          setCurrentScreen('home');
          return null;
        }
        return (
          <ContractScreen 
            listing={bookingDetails.listing}
            startDate={bookingDetails.startDate}
            endDate={bookingDetails.endDate}
            totalPrice={bookingDetails.totalPrice}
            onSign={handleSignContract}
            onBack={() => setCurrentScreen('owner-profile')}
          />
        );
      case 'verification':
        return <VerificationScreen onBack={() => setCurrentScreen('profile')} onComplete={handleCompleteVerification} />;
      default:
        return <PricingScreen onSelectPlan={handleSelectPlan} />;
    }
  };

  return (
    <div className="min-h-screen flex flex-col">
      <Navbar 
        onNavigate={setCurrentScreen} 
        minimal={currentScreen === 'checkout' || currentScreen === 'success' || currentScreen === 'payment-failed'} 
        isLoggedIn={isLoggedIn}
        onSignIn={handleSignIn}
        onSignOut={() => { setIsLoggedIn(false); setIsVerified(false); setCurrentScreen('browse'); }}
      />
      <main className="flex-grow pt-32 pb-24">
        {renderScreen()}
      </main>
      <Footer />
    </div>
  );
}
