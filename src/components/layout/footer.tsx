import Link from 'next/link';
import { Truck, Linkedin, Facebook } from 'lucide-react';

const Footer = () => {
  return (
    <footer className="bg-primary text-primary-foreground">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
          {/* Company Info */}
          <div className="space-y-4">
            <Link href="#inici" className="flex items-center gap-2 text-xl font-bold">
              <Truck className="h-7 w-7" />
              <span>Transibèria Logistics</span>
            </Link>
            <p className="text-sm text-primary-foreground/80">
              La teva solució de confiança per al transport de mercaderies per carretera, nacional i internacional.
            </p>
          </div>

          {/* Quick Links */}
          <div>
            <h3 className="text-lg font-semibold uppercase tracking-wider">Enllaços ràpids</h3>
            <ul className="mt-4 space-y-2 text-sm">
              <li><Link href="#serveis" className="hover:underline">Serveis</Link></li>
              <li><Link href="#flota" className="hover:underline">Flota</Link></li>
              <li><Link href="#sobre-nosaltres" className="hover:underline">Sobre Nosaltres</Link></li>
              <li><Link href="#contacte" className="hover:underline">Contacte</Link></li>
            </ul>
          </div>

          {/* Contact Info */}
          <div>
            <h3 className="text-lg font-semibold uppercase tracking-wider">Contacte</h3>
            <ul className="mt-4 space-y-2 text-sm text-primary-foreground/80">
              <li>TRANSIBÈRIA LOGISTICS, SL</li>
              <li>B12345678</li>
              <li>Carrer de la Logística, 123</li>
              <li>08040 Barcelona, Espanya</li>
              <li><a href="tel:+34931234567" className="hover:underline">Tel: +34 93 123 45 67</a></li>
              <li><a href="mailto:info@transiberia.cat" className="hover:underline">info@transiberia.cat</a></li>
            </ul>
          </div>

          {/* Social Media */}
          <div>
            <h3 className="text-lg font-semibold uppercase tracking-wider">Segueix-nos</h3>
            <div className="flex mt-4 space-x-4">
              <a href="#" target="_blank" rel="noopener noreferrer" aria-label="LinkedIn" className="hover:text-secondary transition-colors">
                <Linkedin className="h-6 w-6" />
              </a>
              <a href="#" target="_blank" rel="noopener noreferrer" aria-label="Facebook" className="hover:text-secondary transition-colors">
                <Facebook className="h-6 w-6" />
              </a>
            </div>
          </div>
        </div>

        <div className="mt-8 pt-8 border-t border-primary-foreground/20 text-center text-sm text-primary-foreground/60">
          <p>&copy; {new Date().getFullYear()} TRANSIBÈRIA LOGISTICS, SL. Tots els drets reservats.</p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
