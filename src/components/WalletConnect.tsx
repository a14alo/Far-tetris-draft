'use client';

import { useEffect, useState } from 'react';
import { sdk } from '@farcaster/miniapp-sdk';

interface FarcasterUser {
  fid: number;
  username?: string;
  displayName?: string;
  pfpUrl?: string;
}

export default function WalletConnect() {
  const [farcasterUser, setFarcasterUser] = useState<FarcasterUser | null>(null);
  const [isInMiniApp, setIsInMiniApp] = useState<boolean>(false);

  useEffect(() => {
    const checkMiniApp = async () => {
      const inMiniApp: boolean = await sdk.isInMiniApp();
      setIsInMiniApp(inMiniApp);

      if (inMiniApp) {
        const context = await sdk.context;
        setFarcasterUser(context.user);
        sdk.actions.ready();
      }
    };

    checkMiniApp();
  }, []);

  if (!isInMiniApp || !farcasterUser) {
    return (
      <div className="flex items-center gap-2 px-4 py-2 bg-purple-900/30 rounded-lg border border-purple-500/30">
        <div className="w-8 h-8 rounded-full bg-gradient-to-br from-purple-500 to-blue-500 flex items-center justify-center text-white font-bold">
          ?
        </div>
        <div className="text-sm">
          <div className="text-purple-300 font-semibold">
            Open in Farcaster
          </div>
          <div className="text-purple-400/70 text-xs">Connect your wallet</div>
        </div>
      </div>
    );
  }

  return (
    <div className="flex items-center gap-2 px-4 py-2 bg-gradient-to-r from-purple-900/40 to-blue-900/40 rounded-lg border-2 border-purple-500/50 shadow-lg shadow-purple-500/20">
      {farcasterUser.pfpUrl && (
        <img 
          src={farcasterUser.pfpUrl} 
          alt={farcasterUser.username || 'User'} 
          className="w-10 h-10 rounded-full border-2 border-purple-400/50"
        />
      )}
      <div className="text-sm">
        <div className="text-purple-200 font-bold">
          {farcasterUser.displayName || farcasterUser.username || `FID: ${farcasterUser.fid}`}
        </div>
        {farcasterUser.username && (
          <div className="text-purple-400/80 text-xs">@{farcasterUser.username}</div>
        )}
      </div>
    </div>
  );
}
