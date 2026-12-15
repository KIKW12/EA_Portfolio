// components/layout/Footer.tsx
export const Footer = () => (
  <footer className="flex flex-col gap-2 border-t border-rule py-8 text-sm text-secondary sm:flex-row sm:justify-between">
    <span>© {new Date().getFullYear()} Enrique Ayala · Querétaro, México</span>
    <a href="#" className="link">Back to top</a>
  </footer>
);
