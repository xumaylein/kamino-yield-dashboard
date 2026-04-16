/**
 * Analytics Page - Protocol analytics and charts
 * Design: Dark Finance Terminal — multiple charts and data visualizations
 */

import { useMemo } from 'react';
import {
  Bar, BarChart, Cell, Pie, PieChart, ResponsiveContainer,
  Tooltip, XAxis, YAxis, Legend, Line, LineChart, CartesianGrid
} from 'recharts';
import { formatUSD, type KaminoMarket, type KaminoStrategy, type KaminoHistoricalPoint } from '@/hooks/useKaminoData';

interface AnalyticsProps {
  markets: KaminoMarket[];
  strategies: KaminoStrategy[];
  historical: KaminoHistoricalPoint[];
}

const COLORS = ['#00D4AA', '#00B894', '#00A381', '#00916E', '#007F5F'];

const CustomTooltip = ({ active, payload, label }: any) => {
  if (active && payload && payload.length) {
    return (
      <div className="terminal-card px-3 py-2 text-xs font-mono space-y-1">
        {label && <div className="text-muted-foreground border-b border-border pb-1 mb-1">{label}</div>}
        {payload.map((p: any, i: number) => (
          <div key={i} className="flex items-center gap-2">
            <div className="w-2 h-2 rounded-full" style={{ background: p.color }} />
            <span className="text-muted-foreground">{p.name}:</span>
            <span className="text-foreground font-semibold">
              {typeof p.value === 'number' && p.value > 1000
                ? formatUSD(p.value, true)
                : typeof p.value === 'number'
                ? `${p.value.toFixed(2)}%`
                : p.value}
            </span>
          </div>
        ))}
      </div>
    );
  }
  return null;
};

export function Analytics({ markets, strategies, historical }: AnalyticsProps) {
  const marketAPYData = useMemo(() =>
    markets.map(m => ({
      name: m.symbol,
      supplyAPY: m.supplyAPY,
      borrowAPY: m.borrowAPY,
    })),
    [markets]
  );

  const tvlPieData = useMemo(() =>
    markets
      .sort((a, b) => b.tvl - a.tvl)
      .slice(0, 5)
      .map(m => ({ name: m.symbol, value: m.tvl })),
    [markets]
  );

  const strategyAPYData = useMemo(() =>
    [...strategies]
      .sort((a, b) => b.apy - a.apy)
      .map(s => ({ name: s.name.replace(' Concentrated', '').replace(' Leveraged', '').replace(' Stable', ''), apy: s.apy, tvl: s.tvl })),
    [strategies]
  );

  const volumeData = useMemo(() =>
    historical.slice(-14).map(p => ({
      date: new Date(p.timestamp).toLocaleDateString('en-US', { month: 'short', day: 'numeric' }),
      volume: p.volume,
    })),
    [historical]
  );

  return (
    <div className="flex-1 overflow-auto p-6 space-y-5">
      <div>
        <h1 className="text-xl font-bold text-foreground">Analytics</h1>
        <p className="text-xs text-muted-foreground mt-0.5 font-mono">Protocol performance metrics</p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-5">
        {/* APY Comparison */}
        <div className="terminal-card p-5">
          <h3 className="text-sm font-semibold text-foreground mb-1">Market APY Comparison</h3>
          <p className="text-[10px] text-muted-foreground font-mono mb-4">Supply vs Borrow rates</p>
          <div className="h-52">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={marketAPYData} margin={{ top: 4, right: 4, left: -10, bottom: 0 }}>
                <XAxis dataKey="name" tick={{ fontSize: 10, fill: '#6b7280', fontFamily: 'JetBrains Mono' }} axisLine={false} tickLine={false} />
                <YAxis tick={{ fontSize: 10, fill: '#6b7280', fontFamily: 'JetBrains Mono' }} axisLine={false} tickLine={false} tickFormatter={v => `${v}%`} />
                <Tooltip content={<CustomTooltip />} />
                <Legend wrapperStyle={{ fontSize: '10px', fontFamily: 'JetBrains Mono' }} />
                <Bar dataKey="supplyAPY" name="Supply APY" fill="#00D4AA" radius={[2, 2, 0, 0]} />
                <Bar dataKey="borrowAPY" name="Borrow APY" fill="#FFB74D" radius={[2, 2, 0, 0]} />
              </BarChart>
            </ResponsiveContainer>
          </div>
        </div>

        {/* TVL Distribution */}
        <div className="terminal-card p-5">
          <h3 className="text-sm font-semibold text-foreground mb-1">TVL Distribution</h3>
          <p className="text-[10px] text-muted-foreground font-mono mb-4">Top 5 markets by TVL</p>
          <div className="h-52 flex items-center">
            <ResponsiveContainer width="100%" height="100%">
              <PieChart>
                <Pie
                  data={tvlPieData}
                  cx="40%"
                  cy="50%"
                  innerRadius={55}
                  outerRadius={85}
                  paddingAngle={2}
                  dataKey="value"
                >
                  {tvlPieData.map((_, index) => (
                    <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
                  ))}
                </Pie>
                <Tooltip
                  formatter={(value: number) => [formatUSD(value, true), 'TVL']}
                  contentStyle={{ background: 'oklch(0.12 0.012 220)', border: '1px solid oklch(0.22 0.015 220)', borderRadius: '4px', fontSize: '11px', fontFamily: 'JetBrains Mono' }}
                  labelStyle={{ color: '#9ca3af' }}
                />
                <Legend
                  layout="vertical"
                  align="right"
                  verticalAlign="middle"
                  wrapperStyle={{ fontSize: '11px', fontFamily: 'JetBrains Mono' }}
                />
              </PieChart>
            </ResponsiveContainer>
          </div>
        </div>

        {/* Strategy APY */}
        <div className="terminal-card p-5">
          <h3 className="text-sm font-semibold text-foreground mb-1">Strategy APY Ranking</h3>
          <p className="text-[10px] text-muted-foreground font-mono mb-4">CLMM vault performance</p>
          <div className="h-52">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={strategyAPYData} layout="vertical" margin={{ top: 0, right: 40, left: 0, bottom: 0 }}>
                <XAxis type="number" tick={{ fontSize: 10, fill: '#6b7280', fontFamily: 'JetBrains Mono' }} axisLine={false} tickLine={false} tickFormatter={v => `${v}%`} />
                <YAxis type="category" dataKey="name" tick={{ fontSize: 9, fill: '#6b7280', fontFamily: 'JetBrains Mono' }} axisLine={false} tickLine={false} width={80} />
                <Tooltip content={<CustomTooltip />} />
                <Bar dataKey="apy" name="APY" radius={[0, 2, 2, 0]}>
                  {strategyAPYData.map((entry, index) => (
                    <Cell key={`cell-${index}`} fill={entry.apy > 50 ? '#00E676' : '#00D4AA'} />
                  ))}
                </Bar>
              </BarChart>
            </ResponsiveContainer>
          </div>
        </div>

        {/* Volume 14d */}
        <div className="terminal-card p-5">
          <h3 className="text-sm font-semibold text-foreground mb-1">Trading Volume (14d)</h3>
          <p className="text-[10px] text-muted-foreground font-mono mb-4">Daily protocol volume</p>
          <div className="h-52">
            <ResponsiveContainer width="100%" height="100%">
              <LineChart data={volumeData} margin={{ top: 4, right: 4, left: 0, bottom: 0 }}>
                <CartesianGrid strokeDasharray="3 3" stroke="rgba(255,255,255,0.05)" />
                <XAxis dataKey="date" tick={{ fontSize: 10, fill: '#6b7280', fontFamily: 'JetBrains Mono' }} axisLine={false} tickLine={false} />
                <YAxis tick={{ fontSize: 10, fill: '#6b7280', fontFamily: 'JetBrains Mono' }} axisLine={false} tickLine={false} tickFormatter={v => `$${(v / 1e6).toFixed(0)}M`} width={45} />
                <Tooltip content={<CustomTooltip />} />
                <Line
                  type="monotone"
                  dataKey="volume"
                  name="Volume"
                  stroke="#00D4AA"
                  strokeWidth={2}
                  dot={false}
                  activeDot={{ r: 4, fill: '#00D4AA', strokeWidth: 0 }}
                />
              </LineChart>
            </ResponsiveContainer>
          </div>
        </div>
      </div>
    </div>
  );
}
