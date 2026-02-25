import React, { useState } from 'react';
import { SettingsProvider, useSettings } from './contexts/SettingsContext';
import { ToastProvider } from './contexts/ToastContext';
import EstimationForm from './components/EstimationForm';
import { BasePricesSettings } from './components/settings/BasePricesSettings';
import { MultipliersSettings } from './components/settings/MultipliersSettings';
import { CapRatesSettings } from './components/settings/CapRatesSettings';
import { DistrictsSettings } from './components/settings/DistrictsSettings';
import { ArrondissementsSettings } from './components/settings/ArrondissementsSettings';
import { 
  Home, 
  Settings, 
  Menu, 
  X,
  Banknote,
  Map,
  Percent,
  MapPin,
  Building
} from 'lucide-react';
import { cn } from './lib/utils';

type View = 'estimation' | 'settings';
type SettingsView = 'basePrices' | 'multipliers' | 'capRates' | 'districts' | 'arrondissements';

function MainApp() {
  const { isLoading } = useSettings();
  const [activeView, setActiveView] = useState<View>('estimation');
  const [activeSettingsView, setActiveSettingsView] = useState<SettingsView>('basePrices');
  const [isSidebarOpen, setIsSidebarOpen] = useState(false);

  if (isLoading) {
    return (
      <div className="min-h-screen bg-slate-50 flex items-center justify-center">
        <div className="flex flex-col items-center">
          <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-emerald-600 mb-4"></div>
          <span className="text-slate-600 font-medium">Chargement des paramètres...</span>
        </div>
      </div>
    );
  }

  const toggleSidebar = () => setIsSidebarOpen(!isSidebarOpen);

  const NavItem = ({ 
    icon: Icon, 
    label, 
    isActive, 
    onClick,
    className
  }: { 
    icon: any; 
    label: string; 
    isActive: boolean; 
    onClick: () => void;
    className?: string;
  }) => (
    <button
      onClick={onClick}
      className={cn(
        "flex items-center w-full px-4 py-3 text-sm font-medium transition-colors rounded-lg mb-1",
        isActive 
          ? "bg-emerald-50 text-emerald-700" 
          : "text-slate-600 hover:bg-slate-50 hover:text-slate-900",
        className
      )}
    >
      <Icon className={cn("w-5 h-5 mr-3", isActive ? "text-emerald-600" : "text-slate-400")} />
      {label}
    </button>
  );

  const SubNavItem = ({ 
    label, 
    isActive, 
    onClick 
  }: { 
    label: string; 
    isActive: boolean; 
    onClick: () => void;
  }) => (
    <button
      onClick={onClick}
      className={cn(
        "flex items-center w-full px-4 py-2 text-sm transition-colors rounded-lg ml-8 mb-1 border-l-2",
        isActive 
          ? "border-emerald-500 text-emerald-700 bg-emerald-50/50" 
          : "border-transparent text-slate-500 hover:text-slate-900 hover:bg-slate-50"
      )}
    >
      {label}
    </button>
  );

  return (
    <div className="min-h-screen bg-slate-50 flex">
      {/* Mobile Sidebar Overlay */}
      {isSidebarOpen && (
        <div 
          className="fixed inset-0 bg-slate-900/50 z-20 lg:hidden"
          onClick={() => setIsSidebarOpen(false)}
        />
      )}

      {/* Sidebar */}
      <aside className={cn(
        "fixed lg:static inset-y-0 left-0 z-30 w-64 bg-white border-r border-slate-200 transform transition-transform duration-200 ease-in-out",
        isSidebarOpen ? "translate-x-0" : "-translate-x-full lg:translate-x-0"
      )}>
        <div className="h-16 flex items-center px-6 border-b border-slate-200">
          <div className="flex items-center space-x-2">
            <div className="bg-emerald-600 p-1.5 rounded-lg">
              <Home className="w-5 h-5 text-white" />
            </div>
            <span className="font-bold text-lg tracking-tight text-slate-900">Immo<span className="text-emerald-600">Analamanga</span></span>
          </div>
        </div>

        <nav className="p-4 space-y-1 overflow-y-auto h-[calc(100vh-4rem)]">
          <NavItem 
            icon={Home} 
            label="Estimation" 
            isActive={activeView === 'estimation'} 
            onClick={() => { setActiveView('estimation'); setIsSidebarOpen(false); }} 
          />
          
          <NavItem 
            icon={Settings} 
            label="Paramètres" 
            isActive={activeView === 'settings'} 
            onClick={() => setActiveView('settings')} 
          />

          {activeView === 'settings' && (
            <div className="mt-2 space-y-1 animate-in slide-in-from-left-2 duration-200">
              <SubNavItem 
                label="Prix de référence" 
                isActive={activeSettingsView === 'basePrices'} 
                onClick={() => { setActiveSettingsView('basePrices'); setIsSidebarOpen(false); }} 
              />
              <SubNavItem 
                label="Multiplicateurs Arr." 
                isActive={activeSettingsView === 'multipliers'} 
                onClick={() => { setActiveSettingsView('multipliers'); setIsSidebarOpen(false); }} 
              />
              <SubNavItem 
                label="Taux d'actualisation" 
                isActive={activeSettingsView === 'capRates'} 
                onClick={() => { setActiveSettingsView('capRates'); setIsSidebarOpen(false); }} 
              />
              <SubNavItem 
                label="Districts" 
                isActive={activeSettingsView === 'districts'} 
                onClick={() => { setActiveSettingsView('districts'); setIsSidebarOpen(false); }} 
              />
              <SubNavItem 
                label="Arrondissements" 
                isActive={activeSettingsView === 'arrondissements'} 
                onClick={() => { setActiveSettingsView('arrondissements'); setIsSidebarOpen(false); }} 
              />
            </div>
          )}
        </nav>
      </aside>

      {/* Main Content */}
      <div className="flex-1 flex flex-col min-w-0 overflow-hidden">
        {/* Mobile Header */}
        <header className="bg-white border-b border-slate-200 lg:hidden h-16 flex items-center px-4 justify-between">
          <div className="flex items-center space-x-2">
            <div className="bg-emerald-600 p-1.5 rounded-lg">
              <Home className="w-5 h-5 text-white" />
            </div>
            <span className="font-bold text-lg tracking-tight text-slate-900">Immo<span className="text-emerald-600">Analamanga</span></span>
          </div>
          <button onClick={toggleSidebar} className="p-2 text-slate-500 hover:bg-slate-100 rounded-lg">
            {isSidebarOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
          </button>
        </header>

        <main className="flex-1 overflow-y-auto p-4 sm:p-6 lg:p-8">
          {activeView === 'estimation' && <EstimationForm />}
          
          {activeView === 'settings' && (
            <div className="max-w-4xl mx-auto">
              <div className="mb-8">
                <h1 className="text-2xl font-bold text-slate-900">Paramètres de l'application</h1>
                <p className="text-slate-500">Configuration des données de référence pour les estimations.</p>
              </div>
              
              {activeSettingsView === 'basePrices' && <BasePricesSettings />}
              {activeSettingsView === 'multipliers' && <MultipliersSettings />}
              {activeSettingsView === 'capRates' && <CapRatesSettings />}
              {activeSettingsView === 'districts' && <DistrictsSettings />}
              {activeSettingsView === 'arrondissements' && <ArrondissementsSettings />}
            </div>
          )}
        </main>
      </div>
    </div>
  );
}

export default function App() {
  return (
    <ToastProvider>
      <SettingsProvider>
        <MainApp />
      </SettingsProvider>
    </ToastProvider>
  );
}
