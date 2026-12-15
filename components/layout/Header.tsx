// components/layout/Header.tsx
import Link from 'next/link';
const navLinks = [
  { href: '/#experience', label: 'Experience' },
  { href: '/#projects', label: 'Projects' },
  { href: '/#education', label: 'Education' },
  { href: '/#skills', label: 'Skills' },
  { href: '/#contact', label: 'Contact' },
];

export const Header = () => (
  <header className="flex items-center justify-between py-7">
    <Link href="/" className="font-serif text-lg italic transition-colors hover:text-accent">
      Enrique Ayala
    </Link>
    <nav aria-label="Sections" className="hidden gap-6 text-sm text-secondary sm:flex">
      {navLinks.map((l) => (
        <Link key={l.href} href={l.href} className="transition-colors hover:text-primary">
          {l.label}
        </Link>
      ))}
    </nav>
  </header>
);
