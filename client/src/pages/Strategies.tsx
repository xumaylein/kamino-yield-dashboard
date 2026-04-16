/**
 * Strategies Page - Yield strategies (CLMM vaults)
 * Design: Dark Finance Terminal — strategy cards with APY highlights
 */

import { formatUSD, type KaminoStrategy } from '@/hooks/useKaminoData';
import { ExternalLink, Flame, TrendingUp, Zap } from 'lucide-react';
import { cn } from '@/lib/utils';

interface StrategiesProps {
  strategies: KaminoStrategy[];
  loading: boolean;
}

function StrategyCard({ strategy }: { strategy: KaminoStrategy }) {
  const isHot = strategy.apy > 50;
  return (
    <div className={cn(
      'terminal-card p-5 flex flex-col gap-4 transition-all duration-200 hover:-translate-y-0.5',
      isHot && 'border-primary/30'
    )}>
      {/* Header */}
      <div className="flex items-start justify-between">
        <div>
          <div className="flex items-center gap-2">
            <span className="text-sm font-semibold text-foreground">{strategy.name}</span>
            {isHot && <Flame className="w-3.5 h-3.5 text-[#FF5252]" />}
          </div>
          <div className="flex items-center gap-1.5 mt-1">
            <span className="px-1.5 py-0.5 rounded bg-primary/10 text-[10px] font-mono text-kamino border border-primary/20">
              {strategy.tokenA}
            </span>
            <span className="text-muted-foreground text-[10px]">/</span>
            <span className="px-1.5 py-0.5 rounded bg-primary/10 text-[10px] font-mono text-kamino border border-primary/20">
              {strategy.tokenB}
            </span>
            <span className="ml-1 px-1.5 py-0.5 rounded bg-secondary text-[10px] font-mono text-muted-foreground">
              CLMM
            </span>
          </div>
        </div>
        <div className={cn(
          'text-right',
          strategy.status === 'active' ? 'text-[#00E676]' : 'text-muted-foreground'
        )}>
          <div className="flex items-center gap-1 justify-end">
            <div className={cn('w-1.5 h-1.5 rounded-full', strategy.status === 'active' ? 'bg-[#00E676] live-pulse' : 'bg-muted-foreground')} />
            <span className="text-[10px] font-mono uppercase">{strategy.status}</span>
          </div>
        </div>
      </div>

      {/* APY highlight */}
      <div className="bg-primary/8 border border-primary/15 rounded p-3 text-center">
        <div className="text-[10px] text-muted-foreground font-mono uppercase tracking-wider mb-1">APY</div>
        <div className={cn(
          'text-3xl font-bold font-mono',
          isHot ? 'text-[#00E676]' : 'text-kamino'
        )}>
          {strategy.apy.toFixed(1)}%
        </div>
      </div>

      {/* Stats */}
      <div className="grid grid-cols-3 gap-3">
        <div>
          <div className="text-[10px] text-muted-foreground font-mono uppercase mb-0.5">TVL</div>
          <div className="text-xs font-mono text-foreground font-medium">{formatUSD(strategy.tvl, true)}</div>
        </div>
        <div>
          <div className="text-[10px] text-muted-foreground font-mono uppercase mb-0.5">Fees 24h</div>
          <div className="text-xs font-mono value-positive font-medium">{formatUSD(strategy.fees24h, true)}</div>
        </div>
        <div>
          <div className="text-[10px] text-muted-foreground font-mono uppercase mb-0.5">Vol 24h</div>
          <div className="text-xs font-mono text-foreground font-medium">{formatUSD(strategy.volume24h, true)}</div>
        </div>
      </div>

      {/* Action */}
      <a
        href="https://kamino.finance"
        target="_blank"
        rel="noopener noreferrer"
        className="flex items-center justify-center gap-2 w-full py-2 rounded border border-primary/30 text-xs text-kamino font-medium hover:bg-primary/10 transition-colors"
      >
        <Zap className="w-3.5 h-3.5" />
        Deposit on Kamino
        <ExternalLink className="w-3 h-3 opacity-60" />
      </a>
    </div>
  );
}

export function Strategies({ strategies, loading }: StrategiesProps) {
  const sorted = [...strategies].sort((a, b) => b.apy - a.apy);
  const totalTVL = strategies.reduce((sum, s) => sum + s.tvl, 0);
  const totalFees = strategies.reduce((sum, s) => sum + s.fees24h, 0);
  const avgAPY = strategies.length > 0
    ? strategies.reduce((sum, s) => sum + s.apy, 0) / strategies.length
    : 0;

  return (
    <div className="flex-1 overflow-auto p-6 space-y-5">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-xl font-bold text-foreground">Yield Strategies</h1>
          <p className="text-xs text-muted-foreground mt-0.5 font-mono">
            Concentrated Liquidity Market Maker vaults
          </p>
        </div>
        <div className="flex items-center gap-2">
          <TrendingUp className="w-4 h-4 text-kamino" />
          <span className="text-sm font-mono text-kamino font-semibold">
            Avg {avgAPY.toFixed(1)}% APY
          </span>
        </div>
      </div>

      {/* Summary bar */}
      <div className="grid grid-cols-3 gap-4">
        {[
          { label: 'Strategy TVL', value: formatUSD(totalTVL, true) },
          { label: 'Fees Earned (24h)', value: formatUSD(totalFees, true), positive: true },
          { label: 'Active Strategies', value: `${strategies.filter(s => s.status === 'active').length}` },
        ].map(item => (
          <div key={item.label} className="terminal-card px-4 py-3 flex items-center justify-between">
            <span className="text-xs text-muted-foreground font-mono">{item.label}</span>
            <span className={cn('text-sm font-mono font-semibold', item.positive ? 'value-positive' : 'text-foreground')}>
              {item.value}
            </span>
          </div>
        ))}
      </div>

      {/* Strategy cards grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-4">
        {sorted.map(strategy => (
          <StrategyCard key={strategy.id} strategy={strategy} />
        ))}
      </div>
    </div>
  );
}
