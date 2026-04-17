/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState } from 'react';
import { Header, BottomNav } from './components/Navigation.tsx';
import { Dashboard } from './components/Dashboard.tsx';
import { Invoices } from './components/Invoices.tsx';
import { InvoiceEditor } from './components/InvoiceEditor.tsx';
import { Clients } from './components/Clients.tsx';
import { Settings } from './components/Settings.tsx';
import { InvoicePreview } from './components/InvoicePreview.tsx';
import { AppState } from './types.ts';
import { DUMMY_INVOICES } from './constants.ts';

export default function App() {
  const [state, setState] = useState<AppState>({
    currentScreen: 'DASHBOARD'
  });

  const handleNavigate = (screen: AppState['currentScreen']) => {
    setState(prev => ({ ...prev, currentScreen: screen }));
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleViewInvoice = (id: string) => {
    setState({ currentScreen: 'PREVIEW', selectedInvoiceId: id });
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const currentInvoice = DUMMY_INVOICES.find(i => i.id === state.selectedInvoiceId) || DUMMY_INVOICES[0];

  const renderScreen = () => {
    switch (state.currentScreen) {
      case 'DASHBOARD':
        return <Dashboard 
          onNewInvoice={() => handleNavigate('EDITOR')} 
          onAddClient={() => handleNavigate('CLIENTS')}
          onViewInvoice={handleViewInvoice}
        />;
      case 'INVOICES':
        return <Invoices 
          onViewInvoice={handleViewInvoice}
          onNewInvoice={() => handleNavigate('EDITOR')}
        />;
      case 'EDITOR':
        return <InvoiceEditor />;
      case 'CLIENTS':
        return <Clients />;
      case 'SETTINGS':
        return <Settings />;
      case 'PREVIEW':
        return <InvoicePreview 
          invoice={currentInvoice} 
          onBack={() => handleNavigate('INVOICES')} 
        />;
      default:
        return <Dashboard 
          onNewInvoice={() => handleNavigate('EDITOR')} 
          onAddClient={() => handleNavigate('CLIENTS')}
          onViewInvoice={handleViewInvoice}
        />;
    }
  };

  return (
    <div className="min-h-screen pb-32 md:pb-12">
      <Header currentScreen={state.currentScreen} onNavigate={handleNavigate} />
      
      <main className="max-w-7xl mx-auto px-6 py-10">
        {renderScreen()}
      </main>

      <BottomNav currentScreen={state.currentScreen} onNavigate={handleNavigate} />

      {/* Background Separation Logic Gradient / Atmosphere */}
      <div className="fixed top-0 left-0 w-full h-full pointer-events-none -z-10 overflow-hidden opacity-50">
        <div className="absolute top-[-10%] right-[-10%] w-[50%] h-[50%] bg-primary/5 blur-[120px] rounded-full" />
        <div className="absolute bottom-[-10%] left-[-10%] w-[40%] h-[40%] bg-primary/3 blur-[100px] rounded-full" />
      </div>
    </div>
  );
}
