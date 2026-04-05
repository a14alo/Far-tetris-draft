import './globals.css';
import { Providers } from './providers';
import type { Metadata } from 'next';
import FarcasterWrapper from "@/components/FarcasterWrapper";

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
        <html lang="en">
          <body className="bg-black">
            <Providers>
      <FarcasterWrapper>
        {children}
      </FarcasterWrapper>
      </Providers>
          </body>
        </html>
      );
}

export const metadata: Metadata = {
        title: "Crypto Tetris",
        description: "Enjoy the classic Tetris game with a crypto twist! Connect via Farcaster wallet. Play seamlessly on mobile.",
        other: { "fc:frame": JSON.stringify({"version":"next","imageUrl":"https://usdozf7pplhxfvrl.public.blob.vercel-storage.com/thumbnail_b39a9ea0-36a8-4400-bf56-43079d5a8075-HJn0oFN84zJKK73Y58rcBUE663NIyX","button":{"title":"Open with Ohara","action":{"type":"launch_frame","name":"Crypto Tetris","url":"https://gray-reach-299.app.ohara.ai","splashImageUrl":"https://usdozf7pplhxfvrl.public.blob.vercel-storage.com/farcaster/splash_images/splash_image1.svg","splashBackgroundColor":"#ffffff"}}}
        ) }
    };
