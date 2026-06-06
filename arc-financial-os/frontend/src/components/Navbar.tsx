"use client";

import { useAccount, useConnect, useDisconnect, useBalance } from 'wagmi';
import { injected } from 'wagmi/connectors';
import { Wallet, LogOut, ExternalLink } from 'lucide-react';
import { useOSStore } from '@/store';
import { FIIDBadge } from './FIIDBadge';

export function Navbar() {
  const { address, isConnected } = useAccount();
  const { connect } = useConnect();
  const { disconnect } = useDisconnect();
  const { data: balance } = useBalance({ address });

  return (
    <nav className="glass-panel sticky top-0 z-50 flex items-center justify-between p-4 mb-8 mx-4 mt-4">
      <div className="flex items-center gap-4">
        <div className="w-8 h-8 bg-arc-primary rounded-lg flex items-center justify-center font-bold">A</div>
        <h1 className="text-xl font-bold tracking-tight">Arc Financial OS</h1>
        {isConnected && <FIIDBadge />}
      </div>
      
      <div className="flex items-center gap-4">
        <a 
          href="https://faucet.circle.com" 
          target="_blank" 
          rel="noreferrer"
          className="text-sm text-arc-light hover:text-white flex items-center gap-1 transition-colors"
        >
          USDC Faucet <ExternalLink size={14} />
        </a>

        {isConnected ? (
          <div className="flex items-center gap-4">
            <div className="text-sm bg-white/5 px-3 py-1.5 rounded-md border border-white/10">
              {balance?.formatted} {balance?.symbol}
            </div>
            <div className="text-sm text-gray-300 bg-white/5 px-3 py-1.5 rounded-md border border-white/10 font-mono">
              {address?.slice(0, 6)}...{address?.slice(-4)}
            </div>
            <button 
              onClick={() => disconnect()}
              className="p-2 hover:bg-white/10 rounded-md transition-colors text-red-400"
              title="Disconnect"
            >
              <LogOut size={18} />
            </button>
          </div>
        ) : (
          <button 
            onClick={() => connect({ connector: injected() })}
            className="flex items-center gap-2 bg-arc-primary hover:bg-arc-primary/80 text-white px-4 py-2 rounded-md font-medium transition-colors"
          >
            <Wallet size={18} /> Connect Wallet
          </button>
        )}
      </div>
    </nav>
  );
}
