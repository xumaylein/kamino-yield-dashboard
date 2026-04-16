/**
 * App.tsx - Main application layout
 * Design: Dark Finance Terminal
 * Layout: Left sidebar (fixed) + Right content area (scrollable)
 */

import { useState } from 'react';
import { Toaster } from "@/components/ui/sonner";
import { TooltipProvider } from "@/components/ui/tooltip";
import ErrorBoundary from "./components/ErrorBoundary";
import { ThemeProvider } from "./contexts/ThemeContext";
import { Sidebar } from "./components/Sidebar";
import { Overview } from "./pages/Overview";
import { Markets } from "./pages/Markets";
import { Strategies } from "./pages/Strategies";
import { Portfolio } from "./pages/Portfolio";
import { Analytics } from "./pages/Analytics";
import { useKaminoData } from "./hooks/useKaminoData";

function Dashboard() {
  const [activeTab, setActiveTab] = useState('overview');
  const { markets, strategies, stats, historical, loading, lastUpdated, refresh } = useKaminoData();

  const renderContent = () => {
    switch (activeTab) {
      case 'overview':
        return <Overview stats={stats} historical={historical} markets={markets} loading={loading} />;
      case 'markets':
        return <Markets markets={markets} loading={loading} />;
      case 'strategies':
        return <Strategies strategies={strategies} loading={loading} />;
      case 'portfolio':
        return <Portfolio markets={markets} />;
      case 'analytics':
        return <Analytics markets={markets} strategies={strategies} historical={historical} />;
      default:
        return <Overview stats={stats} historical={historical} markets={markets} loading={loading} />;
    }
  };

  return (
    <div className="flex h-screen overflow-hidden bg-background">
      <Sidebar
        activeTab={activeTab}
        onTabChange={setActiveTab}
        onRefresh={refresh}
        loading={loading}
        lastUpdated={lastUpdated}
      />
      <main className="flex-1 overflow-hidden flex flex-col">
        {renderContent()}
      </main>
    </div>
  );
}

function App() {
  return (
    <ErrorBoundary>
      <ThemeProvider defaultTheme="dark">
        <TooltipProvider>
          <Toaster />
          <Dashboard />
        </TooltipProvider>
      </ThemeProvider>
    </ErrorBoundary>
  );
}

export default App;
