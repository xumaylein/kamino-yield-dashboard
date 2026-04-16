/**
 * Portfolio Page - Wallet position tracking
 * Design: Dark Finance Terminal — wallet connect + position display
 */

import { useState } from 'react';
import { formatUSD, type KaminoMarket } from '@/hooks/useKaminoData';
import { ExternalLink, Search, Wallet } from 'lucide-react';
import { Input } from '@/components/ui/input';
import { Button } from '@/components/ui/button';
import { toast } from 'sonner';

interface PortfolioProps {
  markets: KaminoMarket[];
}

// Mock portfolio positions for a demo wallet
const DEMO_POSITIONS = [
  { marketId: 'usdc', type: 'supply' as const, amount: 10000, valueUSD: 10000, apy: 8.94 },
  { marketId: 'sol', type: 'supply' as const, amount: 50, valueUSD: 7500, apy: 4.82 },
  { marketId: 'usdt', type: 'borrow' as const, amount: 5000, valueUSD: 5000, apy: 10.8 },
];

const DEMO_WALLET = '7xKXtg2CW87d97TXJSDpbD5jBkheTqA83TZRuJosgAsU';

export function Portfolio({ markets }: PortfolioProps) {
  const [walletInput, setWalletInput] = useState('');
  const [connectedWallet, setConnectedWallet] = useState<string | null>(null);
  const [showDemo, setShowDemo] = useState(false);

  const handleConnect = () => {
    if (!walletInput.trim()) {
      toast.error('Please enter a wallet address');
      return;
    }
    if (walletInput.length < 32) {
      toast.error('Invalid Solana wallet address');
      return;
    }
    setConnectedWallet(walletInput.trim());
    toast.success('Wallet connected! Showing demo data.');
    setShowDemo(true);
  };

  const handleDemo = () => {
    setWalletInput(DEMO_WALLET);
    setConnectedWallet(DEMO_WALLET);
    setShowDemo(true);
    toast.success('Demo wallet loaded');
  };

  const totalSupplied = DEMO_POSITIONS.filter(p => p.type === 'supply').reduce((s, p) => s + p.valueUSD, 0);
  const totalBorrowed = DEMO_POSITIONS.filter(p => p.type === 'borrow').reduce((s, p) => s + p.valueUSD, 0);
  const netAPY = totalSupplied > 0
    ? DEMO_POSITIONS.filter(p => p.type === 'supply').reduce((s, p) => s + p.apy * p.valueUSD, 0) / totalSupplied
    : 0;

  return (
    <div className="flex-1 overflow-auto p-6 space-y-5">
      <div>
        <h1 className="text-xl font-bold text-foreground">Portfolio</h1>
        <p className="text-xs text-muted-foreground mt-0.5 font-mono">Track your Kamino positions</p>
      </div>

      {/* Wallet input */}
      <div className="terminal-card p-5 space-y-4">
        <div className="flex items-center gap-2">
          <Wallet className="w-4 h-4 text-kamino" />
          <span className="text-sm font-medium text-foreground">Connect Wallet</span>
        </div>
        <div className="flex gap-3">
          <div className="relative flex-1">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-3.5 h-3.5 text-muted-foreground" />
            <Input
              placeholder="Enter Solana wallet address..."
              value={walletInput}
              onChange={e => setWalletInput(e.target.value)}
              onKeyDown={e => e.key === 'Enter' && handleConnect()}
              className="pl-8 h-9 text-xs bg-secondary border-border font-mono"
            />
          </div>
          <Button onClick={handleConnect} size="sm" className="h-9 text-xs bg-primary text-primary-foreground hover:bg-primary/90">
            View Positions
          </Button>
          <Button onClick={handleDemo} size="sm" variant="outline" className="h-9 text-xs border-border hover:border-primary/40">
            Load Demo
          </Button>
        </div>
      </div>

      {showDemo && connectedWallet && (
        <>
          {/* Wallet header */}
          <div className="terminal-card p-4 border-primary/25">
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-2">
                <div className="w-2 h-2 rounded-full bg-[#00E676] live-pulse" />
                <span className="text-xs font-mono text-muted-foreground">
                  {connectedWallet.slice(0, 8)}...{connectedWallet.slice(-8)}
                </span>
              </div>
              <a
                href={`https://solscan.io/account/${connectedWallet}`}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-1 text-xs text-kamino hover:underline"
              >
                View on Solscan <ExternalLink className="w-3 h-3" />
              </a>
            </div>
          </div>

          {/* Summary */}
          <div className="grid grid-cols-3 gap-4">
            {[
              { label: 'Total Supplied', value: formatUSD(totalSupplied), positive: true },
              { label: 'Total Borrowed', value: formatUSD(totalBorrowed), warning: true },
              { label: 'Net APY', value: `${netAPY.toFixed(2)}%`, positive: true },
            ].map(item => (
              <div key={item.label} className="terminal-card px-4 py-4">
                <div className="text-[10px] text-muted-foreground font-mono uppercase tracking-wider mb-2">{item.label}</div>
                <div className={`text-xl font-bold font-mono ${item.positive ? 'value-positive' : item.warning ? 'text-[#FFB74D]' : 'text-foreground'}`}>
                  {item.value}
                </div>
              </div>
            ))}
          </div>

          {/* Positions */}
          <div className="terminal-card overflow-hidden">
            <div className="px-5 py-3 border-b border-border">
              <h3 className="text-sm font-semibold text-foreground">Active Positions</h3>
            </div>
            <div className="divide-y divide-border/50">
              {DEMO_POSITIONS.map((pos, i) => {
                const market = markets.find(m => m.id === pos.marketId);
                if (!market) return null;
                return (
                  <div key={i} className="px-5 py-4 flex items-center gap-4 hover:bg-secondary/30 transition-colors">
                    <div className="w-9 h-9 rounded-full bg-primary/15 border border-primary/20 flex items-center justify-center text-xs font-bold text-kamino font-mono">
                      {market.symbol.slice(0, 2)}
                    </div>
                    <div className="flex-1">
                      <div className="flex items-center gap-2">
                        <span className="text-sm font-medium text-foreground">{market.symbol}</span>
                        <span className={`px-1.5 py-0.5 rounded text-[10px] font-mono ${
                          pos.type === 'supply'
                            ? 'bg-[#00E676]/10 text-[#00E676] border border-[#00E676]/20'
                            : 'bg-[#FFB74D]/10 text-[#FFB74D] border border-[#FFB74D]/20'
                        }`}>
                          {pos.type === 'supply' ? 'SUPPLIED' : 'BORROWED'}
                        </span>
                      </div>
                      <div className="text-xs text-muted-foreground font-mono mt-0.5">
                        {pos.amount.toLocaleString()} {market.symbol}
                      </div>
                    </div>
                    <div className="text-right">
                      <div className="text-sm font-mono font-semibold text-foreground">{formatUSD(pos.valueUSD)}</div>
                      <div className={`text-xs font-mono ${pos.type === 'supply' ? 'value-positive' : 'text-[#FFB74D]'}`}>
                        {pos.type === 'supply' ? '+' : '-'}{pos.apy.toFixed(2)}% APY
                      </div>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        </>
      )}

      {!showDemo && (
        <div className="terminal-card p-12 text-center">
          <Wallet className="w-12 h-12 text-muted-foreground/30 mx-auto mb-4" />
          <p className="text-sm text-muted-foreground">Enter a wallet address to view positions</p>
          <p className="text-xs text-muted-foreground/60 mt-1 font-mono">or click "Load Demo" to see example data</p>
        </div>
      )}
    </div>
  );
}
