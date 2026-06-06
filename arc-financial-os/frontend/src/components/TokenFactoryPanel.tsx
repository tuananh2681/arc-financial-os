"use client";

import { useState } from 'react';
import { useOSStore } from '@/store';
import { Hammer } from 'lucide-react';

export function TokenFactoryPanel() {
  const [name, setName] = useState('');
  const [symbol, setSymbol] = useState('');
  const [supply, setSupply] = useState('');
  const { addActivity, incrementTokens, fiIdScore } = useOSStore();

  const isBuilder = fiIdScore >= 20; // Beginner gets unlocked after some activity

  const handleDeploy = () => {
    if (!name || !symbol || !supply) return;
    
    // Simulate deployment
    addActivity({
      type: 'DEPLOY_TOKEN',
      description: `Deployed new token: ${name} (${symbol}) with supply ${supply}`,
    });
    incrementTokens();
    setName('');
    setSymbol('');
    setSupply('');
  };

  return (
    <div className="glass-panel p-6 relative overflow-hidden">
      {!isBuilder && (
        <div className="absolute inset-0 z-10 backdrop-blur-sm bg-black/60 flex items-center justify-center rounded-xl">
          <div className="text-center p-6 bg-black/80 border border-white/10 rounded-xl">
            <Hammer className="mx-auto mb-3 text-gray-400" size={32} />
            <h3 className="text-lg font-bold text-white mb-2">Builder Mode Locked</h3>
            <p className="text-sm text-gray-400">Interact with the Vault to increase your FI-ID Score and unlock Token Factory.</p>
          </div>
        </div>
      )}

      <div className="flex items-center gap-3 mb-6">
        <div className="bg-arc-primary/20 p-2 rounded-lg">
          <Hammer className="text-arc-primary" size={20} />
        </div>
        <h2 className="text-xl font-bold">Token Factory</h2>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-4">
        <div>
          <label className="block text-xs text-gray-400 mb-1">Token Name</label>
          <input 
            value={name} onChange={e => setName(e.target.value)}
            placeholder="e.g. ArcOS Coin"
            className="w-full bg-black/40 border border-white/10 rounded-lg px-3 py-2 text-white focus:border-arc-primary outline-none"
          />
        </div>
        <div>
          <label className="block text-xs text-gray-400 mb-1">Symbol</label>
          <input 
            value={symbol} onChange={e => setSymbol(e.target.value)}
            placeholder="e.g. AOS"
            className="w-full bg-black/40 border border-white/10 rounded-lg px-3 py-2 text-white focus:border-arc-primary outline-none"
          />
        </div>
        <div>
          <label className="block text-xs text-gray-400 mb-1">Initial Supply</label>
          <input 
            type="number"
            value={supply} onChange={e => setSupply(e.target.value)}
            placeholder="e.g. 1000000"
            className="w-full bg-black/40 border border-white/10 rounded-lg px-3 py-2 text-white focus:border-arc-primary outline-none"
          />
        </div>
      </div>
      <button 
        onClick={handleDeploy}
        className="w-full bg-white/10 hover:bg-white/20 border border-white/10 text-white px-4 py-3 rounded-lg font-medium transition-colors"
      >
        Deploy ERC-20 Token
      </button>
    </div>
  );
}
