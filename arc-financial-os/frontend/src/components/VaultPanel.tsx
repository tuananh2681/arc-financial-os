"use client";

import { useState } from 'react';
import { useWriteContract, useAccount } from 'wagmi';
import { parseUnits } from 'viem';
import { useOSStore } from '@/store';
import { ShieldAlert, ShieldCheck } from 'lucide-react';

const VAULT_ABI = [
  { "inputs": [{"internalType": "address","name": "token","type": "address"},{"internalType": "uint256","name": "amount","type": "uint256"}], "name": "deposit", "outputs": [], "stateMutability": "nonpayable", "type": "function" },
  { "inputs": [{"internalType": "address","name": "token","type": "address"},{"internalType": "uint256","name": "amount","type": "uint256"}], "name": "withdraw", "outputs": [], "stateMutability": "nonpayable", "type": "function" }
];

export function VaultPanel() {
  const [amount, setAmount] = useState('');
  const [mode, setMode] = useState<'SAVE' | 'RISK'>('SAVE');
  const { writeContractAsync } = useWriteContract();
  const { address } = useAccount();
  const { addActivity, incrementTransactions } = useOSStore();

  const handleTransaction = async (type: 'deposit' | 'withdraw') => {
    if (!amount) return;
    try {
      // MVP Mock: Hardcoded address for MockUSDC and Vault. 
      // In production, these come from environment variables.
      const mockVaultAddress = "0x0000000000000000000000000000000000000000"; // replace with actual
      const mockUSDCAddress = "0x0000000000000000000000000000000000000000"; // replace with actual

      // Since we don't have deployed addresses yet, we will just simulate the state update
      // await writeContractAsync({
      //   address: mockVaultAddress,
      //   abi: VAULT_ABI,
      //   functionName: type,
      //   args: [mockUSDCAddress, parseUnits(amount, 18)],
      // });

      // Simulate success
      addActivity({
        type: type === 'deposit' ? 'DEPOSIT' : 'WITHDRAW',
        description: `${type === 'deposit' ? 'Deposited' : 'Withdrew'} ${amount} USDC in ${mode} mode`,
      });
      incrementTransactions();
      setAmount('');
    } catch (e) {
      console.error(e);
    }
  };

  return (
    <div className="glass-panel p-6">
      <div className="flex items-center justify-between mb-6">
        <h2 className="text-xl font-bold">Secure Vault</h2>
        <div className="flex bg-black/40 p-1 rounded-lg border border-white/10">
          <button 
            onClick={() => setMode('SAVE')}
            className={`px-3 py-1 text-sm rounded-md flex items-center gap-2 transition-colors ${mode === 'SAVE' ? 'bg-arc-primary text-white' : 'text-gray-400 hover:text-white'}`}
          >
            <ShieldCheck size={14} /> Save Mode
          </button>
          <button 
            onClick={() => setMode('RISK')}
            className={`px-3 py-1 text-sm rounded-md flex items-center gap-2 transition-colors ${mode === 'RISK' ? 'bg-red-500/80 text-white' : 'text-gray-400 hover:text-white'}`}
          >
            <ShieldAlert size={14} /> Risk Mode
          </button>
        </div>
      </div>

      <div className="bg-white/5 p-4 rounded-xl border border-white/10 mb-6">
        <div className="text-sm text-gray-400 mb-1">Your Balance in Vault</div>
        <div className="text-3xl font-bold font-mono text-arc-light">0.00 <span className="text-lg text-gray-500">USDC</span></div>
      </div>

      <div className="flex gap-4">
        <div className="flex-1 relative">
          <input 
            type="number" 
            value={amount}
            onChange={(e) => setAmount(e.target.value)}
            placeholder="Amount in USDC"
            className="w-full bg-black/40 border border-white/10 rounded-lg px-4 py-3 text-white focus:outline-none focus:border-arc-primary transition-colors"
          />
          <div className="absolute right-4 top-3 text-sm text-gray-500 font-bold">USDC</div>
        </div>
        <button 
          onClick={() => handleTransaction('deposit')}
          className="bg-arc-primary hover:bg-arc-primary/80 text-white px-6 py-3 rounded-lg font-medium transition-colors shadow-[0_0_15px_rgba(62,116,187,0.3)]"
        >
          Deposit
        </button>
        <button 
          onClick={() => handleTransaction('withdraw')}
          className="bg-white/10 hover:bg-white/20 text-white px-6 py-3 rounded-lg font-medium transition-colors"
        >
          Withdraw
        </button>
      </div>
    </div>
  );
}
