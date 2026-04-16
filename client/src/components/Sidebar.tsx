/**
 * Sidebar - Left navigation panel
 * Design: Dark Finance Terminal — persistent left sidebar with nav items
 */

import { BarChart3, BookOpen, Layers, LayoutDashboard, RefreshCw, TrendingUp, Wallet, Zap } from 'lucide-react';
import { cn } from '@/lib/utils';

interface SidebarProps {
  activeTab: string;
  onTabChange: (tab: string) => void;
  onRefresh: () => void;
  loading: boolean;
  lastUpdated: Date | null;
}

const NAV_ITEMS = [
  { id: 'overview', label: 'Overview', icon: LayoutDashboard },
  { id: 'markets', label: 'Lending Markets', icon: BookOpen },
  { id: 'strategies', label: 'Yield Strategies', icon: TrendingUp },
  { id: 'portfolio', label: 'Portfolio', icon: Wallet },
  { id: 'analytics', label: 'Analytics', icon: BarChart3 },
];

export function Sidebar({ activeTab, onTabChange, onRefresh, loading, lastUpdated }: SidebarProps) {
  return (
    <aside className="w-60 shrink-0 flex flex-col border-r border-border bg-sidebar h-screen sticky top-0">
      {/* Logo */}
      <div className="px-5 py-5 border-b border-border">
        <div className="flex items-center gap-3">
          <div className="w-8 h-8 rounded-md bg-primary/20 border border-primary/40 flex items-center justify-center">
            <Layers className="w-4 h-4 text-kamino" />
          </div>
          <div>
            <div className="text-sm font-semibold text-foreground tracking-tight">Kamino</div>
            <div className="text-[10px] text-muted-foreground font-mono uppercase tracking-widest">Yield Dashboard</div>
          </div>
        </div>
      </div>

      {/* Network status */}
      <div className="px-5 py-3 border-b border-border">
        <div className="flex items-center gap-2">
          <div className="w-2 h-2 rounded-full bg-[#00E676] live-pulse" />
          <span className="text-[11px] text-muted-foreground font-mono">Solana Mainnet</span>
          <div className="ml-auto">
            <Zap className="w-3 h-3 text-[#00D4AA]" />
          </div>
        </div>
      </div>

      {/* Navigation */}
      <nav className="flex-1 px-3 py-4 space-y-1">
        {NAV_ITEMS.map(item => {
          const Icon = item.icon;
          const isActive = activeTab === item.id;
          return (
            <button
              key={item.id}
              onClick={() => onTabChange(item.id)}
              className={cn(
                'w-full flex items-center gap-3 px-3 py-2.5 rounded text-sm transition-all duration-150',
                isActive
                  ? 'bg-primary/15 text-kamino border border-primary/25 font-medium'
                  : 'text-muted-foreground hover:text-foreground hover:bg-secondary'
              )}
            >
              <Icon className={cn('w-4 h-4 shrink-0', isActive ? 'text-kamino' : '')} />
              {item.label}
              {isActive && (
                <div className="ml-auto w-1.5 h-1.5 rounded-full bg-[#00D4AA]" />
              )}
            </button>
          );
        })}
      </nav>

      {/* Refresh & last updated */}
      <div className="px-4 py-4 border-t border-border space-y-3">
        <button
          onClick={onRefresh}
          disabled={loading}
          className="w-full flex items-center justify-center gap-2 px-3 py-2 rounded border border-border text-xs text-muted-foreground hover:text-foreground hover:border-primary/40 transition-all duration-150 disabled:opacity-50"
        >
          <RefreshCw className={cn('w-3 h-3', loading && 'animate-spin')} />
          {loading ? 'Refreshing...' : 'Refresh Data'}
        </button>
        {lastUpdated && (
          <p className="text-[10px] text-muted-foreground font-mono text-center">
            Updated {lastUpdated.toLocaleTimeString()}
          </p>
        )}
        <div className="text-[10px] text-muted-foreground/60 text-center font-mono">
          Powered by Kamino Finance
        </div>
      </div>
    </aside>
  );
}
