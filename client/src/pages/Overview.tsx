/**
 * Overview Page - Main dashboard stats and charts
 * Design: Dark Finance Terminal — hero stats + TVL chart + top markets
 */

import { useMemo } from 'react';
import { Area, AreaChart, ResponsiveContainer, Tooltip, XAxis, YAxis } from 'recharts';
import { CountUp } from '@/components/CountUp';
import { formatUSD, formatNumber, type KaminoStats, type KaminoHistoricalPoint, type KaminoMarket } from '@/hooks/useKaminoData';
import { Activity, ArrowUpRight, DollarSign, TrendingUp, Users, Zap } from 'lucide-react';

interface OverviewProps {
  stats: KaminoStats | null;
  historical: KaminoHistoricalPoint[];
  markets: KaminoMarket[];
  loading: boolean;
}

const HERO_BG = 'https://d2xsxph8kpxj0f.cloudfront.net/310419663027765007/2jtGJCT6dZ2nYy78uxnhdh/kamino-hero-bg-oHpnJFDNx35k5ooaNDyAL7.webp';

function StatCard({
  label,
  value,
  change,
  icon: Icon,
  prefix = '',
  suffix = '',
  compact = false,
}: {
  label: string;
  value: number;
  change?: number;
  icon: React.ElementType;
  prefix?: string;
  suffix?: string;
  compact?: boolean;
}) {
  return (
    <div className="terminal-card p-5 relative overflow-hidden">
      <div className="flex items-start justify-between mb-3">
        <div className="w-8 h-8 rounded bg-primary/10 border border-primary/20 flex items-center justify-center">
          <Icon className="w-4 h-4 text-kamino" />
        </div>
        {change !== undefined && (
          <div className={`flex items-center gap-1 text-xs font-mono ${change >= 0 ? 'value-positive' : 'value-negative'}`}>
            <ArrowUpRight className={`w-3 h-3 ${change < 0 ? 'rotate-180' : ''}`} />
            {Math.abs(change).toFixed(1)}%
          </div>
        )}
      </div>
      <div className="text-2xl font-bold font-mono text-foreground count-up">
        <CountUp
          end={value}
          prefix={prefix}
          suffix={suffix}
          compact={compact}
          decimals={compact ? 0 : 0}
        />
      </div>
      <div className="text-xs text-muted-foreground mt-1 font-medium">{label}</div>
    </div>
  );
}

const CustomTooltip = ({ active, payload, label }: any) => {
  if (active && payload && payload.length) {
    return (
      <div className="terminal-card px-3 py-2 text-xs font-mono">
        <div className="text-muted-foreground mb-1">{label}</div>
        <div className="text-kamino font-semibold">{formatUSD(payload[0].value, true)}</div>
      </div>
    );
  }
  return null;
};

export function Overview({ stats, historical, markets, loading }: OverviewProps) {
  const chartData = useMemo(() =>
    historical.map(p => ({
      date: new Date(p.timestamp).toLocaleDateString('en-US', { month: 'short', day: 'numeric' }),
      tvl: p.tvl,
      volume: p.volume,
    })),
    [historical]
  );

  const topMarkets = useMemo(() =>
    [...markets].sort((a, b) => b.tvl - a.tvl).slice(0, 5),
    [markets]
  );

  if (loading && !stats) {
    return (
      <div className="flex-1 flex items-center justify-center">
        <div className="text-center space-y-3">
          <div className="w-8 h-8 border-2 border-primary/30 border-t-primary rounded-full animate-spin mx-auto" />
          <p className="text-sm text-muted-foreground font-mono">Loading Kamino data...</p>
        </div>
      </div>
    );
  }

  return (
    <div className="flex-1 overflow-auto">
      {/* Hero Banner */}
      <div
        className="relative h-40 overflow-hidden scanlines"
        style={{ backgroundImage: `url(${HERO_BG})`, backgroundSize: 'cover', backgroundPosition: 'center top' }}
      >
        <div className="absolute inset-0 bg-gradient-to-r from-background via-background/70 to-transparent" />
        <div className="absolute inset-0 bg-gradient-to-t from-background via-transparent to-transparent" />
        <div className="relative z-10 h-full flex flex-col justify-center px-8">
          <div className="flex items-center gap-2 mb-2">
            <div className="w-2 h-2 rounded-full bg-[#00D4AA] live-pulse" />
            <span className="text-xs font-mono text-[#00D4AA] uppercase tracking-widest">Live Protocol Data</span>
          </div>
          <h1 className="text-3xl font-bold text-foreground tracking-tight">Kamino Finance</h1>
          <p className="text-sm text-muted-foreground mt-1">Solana's leading yield & lending protocol</p>
        </div>
      </div>

      <div className="p-6 space-y-6">
        {/* Stats Grid */}
        {stats && (
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
            <StatCard
              label="Total Value Locked"
              value={stats.totalTVL}
              change={2.4}
              icon={DollarSign}
              prefix="$"
              compact
            />
            <StatCard
              label="Total Borrows"
              value={stats.totalBorrows}
              change={1.8}
              icon={TrendingUp}
              prefix="$"
              compact
            />
            <StatCard
              label="Active Users"
              value={stats.totalUsers}
              change={3.2}
              icon={Users}
              compact
            />
            <StatCard
              label="Fees Earned (24h)"
              value={stats.feesEarned24h}
              change={-0.8}
              icon={Zap}
              prefix="$"
              compact
            />
          </div>
        )}

        {/* TVL Chart */}
        <div className="terminal-card p-5">
          <div className="flex items-center justify-between mb-4">
            <div>
              <h2 className="text-sm font-semibold text-foreground">Total Value Locked</h2>
              <p className="text-xs text-muted-foreground font-mono mt-0.5">30-day history</p>
            </div>
            <div className="flex items-center gap-2">
              <Activity className="w-4 h-4 text-kamino" />
              <span className="text-xs text-muted-foreground font-mono">
                {stats ? formatUSD(stats.totalTVL, true) : '—'}
              </span>
            </div>
          </div>
          <div className="h-48">
            <ResponsiveContainer width="100%" height="100%">
              <AreaChart data={chartData} margin={{ top: 4, right: 4, left: 0, bottom: 0 }}>
                <defs>
                  <linearGradient id="tvlGrad" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="5%" stopColor="#00D4AA" stopOpacity={0.25} />
                    <stop offset="95%" stopColor="#00D4AA" stopOpacity={0} />
                  </linearGradient>
                </defs>
                <XAxis
                  dataKey="date"
                  tick={{ fontSize: 10, fill: '#6b7280', fontFamily: 'JetBrains Mono' }}
                  axisLine={false}
                  tickLine={false}
                  interval={6}
                />
                <YAxis
                  tick={{ fontSize: 10, fill: '#6b7280', fontFamily: 'JetBrains Mono' }}
                  axisLine={false}
                  tickLine={false}
                  tickFormatter={v => `$${(v / 1e9).toFixed(1)}B`}
                  width={55}
                />
                <Tooltip content={<CustomTooltip />} />
                <Area
                  type="monotone"
                  dataKey="tvl"
                  stroke="#00D4AA"
                  strokeWidth={2}
                  fill="url(#tvlGrad)"
                  dot={false}
                  activeDot={{ r: 4, fill: '#00D4AA', strokeWidth: 0 }}
                />
              </AreaChart>
            </ResponsiveContainer>
          </div>
        </div>

        {/* Top Markets */}
        <div className="terminal-card p-5">
          <div className="flex items-center justify-between mb-4">
            <h2 className="text-sm font-semibold text-foreground">Top Lending Markets</h2>
            <span className="text-xs text-muted-foreground font-mono">{markets.length} markets</span>
          </div>
          <div className="space-y-1">
            <div className="grid grid-cols-5 gap-4 px-2 py-1 text-[10px] text-muted-foreground font-mono uppercase tracking-wider">
              <span className="col-span-2">Asset</span>
              <span className="text-right">TVL</span>
              <span className="text-right">Supply APY</span>
              <span className="text-right">Utilization</span>
            </div>
            {topMarkets.map((market) => (
              <div
                key={market.id}
                className="grid grid-cols-5 gap-4 px-2 py-2.5 rounded hover:bg-secondary/50 transition-colors cursor-pointer"
              >
                <div className="col-span-2 flex items-center gap-2">
                  <div className="w-7 h-7 rounded-full bg-primary/15 border border-primary/20 flex items-center justify-center text-[10px] font-bold text-kamino font-mono">
                    {market.symbol.slice(0, 2)}
                  </div>
                  <div>
                    <div className="text-xs font-medium text-foreground">{market.symbol}</div>
                    <div className="text-[10px] text-muted-foreground">{market.name}</div>
                  </div>
                </div>
                <div className="text-right text-xs font-mono text-foreground self-center">
                  {formatUSD(market.tvl, true)}
                </div>
                <div className="text-right text-xs font-mono value-positive self-center font-semibold">
                  {market.supplyAPY.toFixed(2)}%
                </div>
                <div className="self-center">
                  <div className="flex items-center gap-2 justify-end">
                    <div className="w-16 h-1.5 rounded-full bg-secondary overflow-hidden">
                      <div
                        className="h-full rounded-full bg-[#00D4AA]"
                        style={{ width: `${market.utilizationRate}%` }}
                      />
                    </div>
                    <span className="text-[10px] font-mono text-muted-foreground w-8 text-right">
                      {market.utilizationRate.toFixed(0)}%
                    </span>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
