/**
 * Markets Page - Lending markets detail view
 * Design: Dark Finance Terminal — full market data table
 */

import { useState } from 'react';
import { formatUSD, formatAPY, type KaminoMarket } from '@/hooks/useKaminoData';
import { ArrowUpDown, ChevronDown, ChevronUp, Search } from 'lucide-react';
import { Input } from '@/components/ui/input';
import { cn } from '@/lib/utils';

interface MarketsProps {
  markets: KaminoMarket[];
  loading: boolean;
}

type SortKey = 'tvl' | 'supplyAPY' | 'borrowAPY' | 'utilizationRate';

export function Markets({ markets, loading }: MarketsProps) {
  const [search, setSearch] = useState('');
  const [sortKey, setSortKey] = useState<SortKey>('tvl');
  const [sortDir, setSortDir] = useState<'asc' | 'desc'>('desc');
  const [selected, setSelected] = useState<string | null>(null);

  const handleSort = (key: SortKey) => {
    if (sortKey === key) {
      setSortDir(d => d === 'asc' ? 'desc' : 'asc');
    } else {
      setSortKey(key);
      setSortDir('desc');
    }
  };

  const filtered = markets
    .filter(m =>
      m.symbol.toLowerCase().includes(search.toLowerCase()) ||
      m.name.toLowerCase().includes(search.toLowerCase())
    )
    .sort((a, b) => {
      const mult = sortDir === 'asc' ? 1 : -1;
      return (a[sortKey] - b[sortKey]) * mult;
    });

  const SortIcon = ({ col }: { col: SortKey }) => {
    if (sortKey !== col) return <ArrowUpDown className="w-3 h-3 opacity-40" />;
    return sortDir === 'asc'
      ? <ChevronUp className="w-3 h-3 text-kamino" />
      : <ChevronDown className="w-3 h-3 text-kamino" />;
  };

  return (
    <div className="flex-1 overflow-auto p-6 space-y-5">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-xl font-bold text-foreground">Lending Markets</h1>
          <p className="text-xs text-muted-foreground mt-0.5 font-mono">
            {markets.length} active markets on Solana
          </p>
        </div>
        <div className="relative w-56">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-3.5 h-3.5 text-muted-foreground" />
          <Input
            placeholder="Search markets..."
            value={search}
            onChange={e => setSearch(e.target.value)}
            className="pl-8 h-8 text-xs bg-secondary border-border font-mono"
          />
        </div>
      </div>

      {/* Table */}
      <div className="terminal-card overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full text-xs">
            <thead>
              <tr className="border-b border-border">
                <th className="text-left px-4 py-3 text-muted-foreground font-mono uppercase tracking-wider text-[10px]">Asset</th>
                <th
                  className="text-right px-4 py-3 text-muted-foreground font-mono uppercase tracking-wider text-[10px] cursor-pointer hover:text-foreground"
                  onClick={() => handleSort('tvl')}
                >
                  <div className="flex items-center justify-end gap-1">
                    TVL <SortIcon col="tvl" />
                  </div>
                </th>
                <th className="text-right px-4 py-3 text-muted-foreground font-mono uppercase tracking-wider text-[10px]">Total Supply</th>
                <th className="text-right px-4 py-3 text-muted-foreground font-mono uppercase tracking-wider text-[10px]">Total Borrow</th>
                <th
                  className="text-right px-4 py-3 text-muted-foreground font-mono uppercase tracking-wider text-[10px] cursor-pointer hover:text-foreground"
                  onClick={() => handleSort('supplyAPY')}
                >
                  <div className="flex items-center justify-end gap-1">
                    Supply APY <SortIcon col="supplyAPY" />
                  </div>
                </th>
                <th
                  className="text-right px-4 py-3 text-muted-foreground font-mono uppercase tracking-wider text-[10px] cursor-pointer hover:text-foreground"
                  onClick={() => handleSort('borrowAPY')}
                >
                  <div className="flex items-center justify-end gap-1">
                    Borrow APY <SortIcon col="borrowAPY" />
                  </div>
                </th>
                <th
                  className="text-right px-4 py-3 text-muted-foreground font-mono uppercase tracking-wider text-[10px] cursor-pointer hover:text-foreground"
                  onClick={() => handleSort('utilizationRate')}
                >
                  <div className="flex items-center justify-end gap-1">
                    Utilization <SortIcon col="utilizationRate" />
                  </div>
                </th>
              </tr>
            </thead>
            <tbody>
              {filtered.map((market, i) => (
                <tr
                  key={market.id}
                  onClick={() => setSelected(selected === market.id ? null : market.id)}
                  className={cn(
                    'border-b border-border/50 cursor-pointer transition-colors',
                    selected === market.id
                      ? 'bg-primary/8 border-primary/20'
                      : 'hover:bg-secondary/40'
                  )}
                >
                  <td className="px-4 py-3">
                    <div className="flex items-center gap-3">
                      <div className="w-8 h-8 rounded-full bg-primary/15 border border-primary/20 flex items-center justify-center text-[10px] font-bold text-kamino font-mono">
                        {market.symbol.slice(0, 2)}
                      </div>
                      <div>
                        <div className="font-semibold text-foreground">{market.symbol}</div>
                        <div className="text-[10px] text-muted-foreground">{market.name}</div>
                      </div>
                    </div>
                  </td>
                  <td className="px-4 py-3 text-right font-mono text-foreground">
                    {formatUSD(market.tvl, true)}
                  </td>
                  <td className="px-4 py-3 text-right font-mono text-muted-foreground">
                    {formatUSD(market.totalSupply, true)}
                  </td>
                  <td className="px-4 py-3 text-right font-mono text-muted-foreground">
                    {formatUSD(market.totalBorrow, true)}
                  </td>
                  <td className="px-4 py-3 text-right font-mono font-semibold value-positive">
                    {formatAPY(market.supplyAPY)}
                  </td>
                  <td className="px-4 py-3 text-right font-mono text-[#FFB74D]">
                    {formatAPY(market.borrowAPY)}
                  </td>
                  <td className="px-4 py-3">
                    <div className="flex items-center gap-2 justify-end">
                      <div className="w-20 h-1.5 rounded-full bg-secondary overflow-hidden">
                        <div
                          className={cn(
                            'h-full rounded-full transition-all',
                            market.utilizationRate > 80 ? 'bg-[#FF5252]' :
                            market.utilizationRate > 60 ? 'bg-[#FFB74D]' : 'bg-[#00D4AA]'
                          )}
                          style={{ width: `${market.utilizationRate}%` }}
                        />
                      </div>
                      <span className="font-mono text-muted-foreground w-10 text-right">
                        {market.utilizationRate.toFixed(1)}%
                      </span>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      {/* Selected market detail */}
      {selected && (() => {
        const m = markets.find(x => x.id === selected);
        if (!m) return null;
        return (
          <div className="terminal-card p-5 border-primary/25 kamino-glow">
            <div className="flex items-center gap-3 mb-4">
              <div className="w-10 h-10 rounded-full bg-primary/15 border border-primary/30 flex items-center justify-center text-sm font-bold text-kamino font-mono">
                {m.symbol.slice(0, 2)}
              </div>
              <div>
                <h3 className="font-semibold text-foreground">{m.name}</h3>
                <p className="text-xs text-muted-foreground font-mono">{m.symbol} Market Details</p>
              </div>
            </div>
            <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
              {[
                { label: 'TVL', value: formatUSD(m.tvl) },
                { label: 'Total Supply', value: formatUSD(m.totalSupply) },
                { label: 'Total Borrow', value: formatUSD(m.totalBorrow) },
                { label: 'Utilization', value: `${m.utilizationRate.toFixed(2)}%` },
                { label: 'Supply APY', value: formatAPY(m.supplyAPY), positive: true },
                { label: 'Borrow APY', value: formatAPY(m.borrowAPY), warning: true },
              ].map(item => (
                <div key={item.label} className="bg-secondary/40 rounded p-3">
                  <div className="text-[10px] text-muted-foreground font-mono uppercase tracking-wider mb-1">{item.label}</div>
                  <div className={cn(
                    'text-sm font-mono font-semibold',
                    item.positive ? 'value-positive' : item.warning ? 'text-[#FFB74D]' : 'text-foreground'
                  )}>
                    {item.value}
                  </div>
                </div>
              ))}
            </div>
          </div>
        );
      })()}
    </div>
  );
}
