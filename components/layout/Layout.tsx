// components/layout/Layout.tsx
import { Header } from './Header';
import { Footer } from './Footer';

interface LayoutProps {
  children: React.ReactNode;
}

export const Layout = ({ children }: LayoutProps) => (
  <>
    <a
      href="#main"
      className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-50 focus:bg-muted focus:px-3 focus:py-2"
    >
      Skip to content
    </a>
    <div className="mx-auto max-w-[52rem] px-6">
      <Header />
      <main id="main">{children}</main>
      <Footer />
    </div>
  </>
);
