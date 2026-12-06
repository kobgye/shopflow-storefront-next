import type { Metadata } from 'next';
import Header from '../components/Header';
import { CartProvider } from '../context/CartContext';
import './globals.css';

export const metadata: Metadata = {
  metadataBase: new URL(process.env.NEXT_PUBLIC_SITE_URL ?? 'http://localhost:3000'),
  title: {
    default: 'ShopFlow — Quality gear for everyday life',
    template: '%s | ShopFlow',
  },
  description:
    'ShopFlow storefront: electronics, home & kitchen, fitness and accessories. Built with Next.js App Router, server components and ISR.',
  openGraph: {
    title: 'ShopFlow Storefront',
    description: 'Quality gear for everyday life — electronics, home, fitness and accessories.',
    type: 'website',
  },
};

export default function RootLayout({ children }: LayoutProps<'/'>) {
  return (
    <html lang="en" className="h-full antialiased">
      <body className="flex min-h-full flex-col bg-white font-sans text-slate-900 dark:bg-slate-950 dark:text-slate-100">
        <CartProvider>
          <Header />
          <main className="mx-auto w-full max-w-6xl flex-1 px-4 py-6">{children}</main>
          <footer className="border-t border-slate-200 py-6 text-center text-sm text-slate-500 dark:border-slate-800">
            ShopFlow — demo storefront built with Next.js. Prices in USD. Free shipping over $75.
          </footer>
        </CartProvider>
      </body>
    </html>
  );
}
