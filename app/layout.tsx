import type { Metadata } from 'next';
import '../src/globals.css';
import { Providers } from './providers';
import { Geist } from "next/font/google";
import { cn } from "@/src/lib/utils";

const geist = Geist({subsets:['latin'],variable:'--font-sans'});

export const metadata: Metadata = {
  title: 'Conduit',
  description: 'Plataforma de automatización y mensajería',

  creator: 'Esteban Castañeda',

  icons: {
    icon: '/favicon.ico',
    shortcut: '/favicon.ico',
  },

  robots: {
    index: true,
    follow: true,
  },
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="es" className={cn("font-sans", geist.variable)}>
      <body className="bg-[#090909]">
        <Providers>{children}</Providers>
      </body>
    </html>
  );
}