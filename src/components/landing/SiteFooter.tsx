import { Link } from 'react-router-dom';

export function SiteFooter() {
  return (
    <footer className="mt-8 text-center text-xs text-pompo-muted sm:mt-10 sm:text-sm">
      <nav className="mb-3 flex flex-wrap items-center justify-center gap-x-4 gap-y-2">
        <Link to="/cgu" className="transition hover:text-pompo-orange">
          CGU
        </Link>
        <Link to="/charte-securite" className="transition hover:text-pompo-orange">
          Charte de sécurité
        </Link>
        <Link to="/politique-confidentialite" className="transition hover:text-pompo-orange">
          Confidentialité
        </Link>
      </nav>
      <p>© {new Date().getFullYear()} Pompo. Tous droits réservés.</p>
    </footer>
  );
}
