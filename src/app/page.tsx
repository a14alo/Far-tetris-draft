'use client';

import { useEffect } from 'react';
import { sdk } from '@farcaster/miniapp-sdk';
import TetrisGame from '@/components/TetrisGame';
import WalletConnect from '@/components/WalletConnect';

export default function Home() {
  useEffect(() => {
    const initMiniApp = async () => {
      const isInMiniApp: boolean = await sdk.isInMiniApp();
      if (isInMiniApp) {
        sdk.actions.ready();
      }
    };

    initMiniApp();
  }, []);

  return (
    <main className="min-h-screen bg-gradient-to-br from-black via-purple-950 to-black text-white">
      <div className="container mx-auto px-4 py-8">
        <div className="flex flex-col items-center gap-8">
          <div className="text-center space-y-4">
            <h1 className="text-4xl md:text-6xl font-bold bg-gradient-to-r from-purple-400 via-pink-400 to-blue-400 bg-clip-text text-transparent animate-pulse">
              Crypto Tetris
            </h1>
            <p className="text-purple-300 text-lg">
              Classic Tetris meets Base Blockchain
            </p>
          </div>

          <WalletConnect />

          <TetrisGame />

          <div className="text-center text-purple-400/70 text-sm max-w-md">
            <p>Play classic Tetris with your Farcaster wallet connected.</p>
            <p className="mt-2">Built with OnchainKit on Base 🔷</p>
          </div>
        </div>
      </div>
    </main>
  );
}
