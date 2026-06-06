"use client";

import { useOSStore } from '@/store';
import { ActivityFeed } from './ActivityFeed';
import { VaultPanel } from './VaultPanel';
import { TokenFactoryPanel } from './TokenFactoryPanel';
import { useAccount } from 'wagmi';

export function Dashboard() {
  const { isConnected } = useAccount();

  if (!isConnected) {
    return (
      <div className="flex flex-col items-center justify-center min-h-[60vh] text-center">
        <h2 className="text-4xl font-bold mb-4 bg-clip-text text-transparent bg-gradient-to-r from-arc-light to-arc-primary">
          Welcome to the Future of Finance
        </h2>
        <p className="text-gray-400 max-w-lg mb-8">
          Connect your wallet to access the Arc Financial OS. Your on-chain identity and behavior will evolve as you interact with the system.
        </p>
      </div>
    );
  }

  return (
    <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
      <div className="lg:col-span-2 space-y-6">
        <VaultPanel />
        <TokenFactoryPanel />
      </div>
      <div className="lg:col-span-1">
        <ActivityFeed />
      </div>
    </div>
  );
}
