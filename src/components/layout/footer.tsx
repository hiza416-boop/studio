
import Link from 'next/link';
import { Linkedin, Facebook } from 'lucide-react';
import Logo from '@/components/logo';
import { Locale } from '@/i18n-config';

const Footer = ({ dictionary, lang }: { dictionary: any, lang?: Locale }) => {
  const getLinkHref = (href: string) => {
    if (!lang) return href;
    return `/${lang}${href}`;
  }

  // Safe access to nested properties
  const contactDetails = dictionary?.contact?.details ?? [];
  const legalLinks = dictionary?.legal?.links ?? [];

  return (
    <footer className="bg-primary text-primary-foreground border-t border-white/10">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <div className="flex flex-col md:flex-row justify-between items-start gap-12">
          {/* Left Side: Logo & Tagline */}
          <div className="space-y-6 max-w-sm">
            <Link href={getLinkHref('/')} className="flex items-center gap-2 text-2xl font-bold transition-transform hover:scale-105">
              <Logo size={40} />
              <span className="tracking-tight">Transibèria Logistics</span>
            </Link>
            <p className="text-sm text-primary-foreground/80 leading-relaxed">
              {dictionary?.tagline ?? ''}
            </p>
            {/* Social Media */}
            <div className="flex space-x-5 pt-2">
              <a href="#" target="_blank" rel="noopener noreferrer" aria-label="LinkedIn" className="hover:text-secondary transition-all transform hover:-translate-y-1">
                <Linkedin className="h-6 w-6" />
              </a>
              <a href="#" target="_blank" rel="noopener noreferrer" aria-label="Facebook" className="hover:text-secondary transition-all transform hover:-translate-y-1">
                <Facebook className="h-6 w-6" />
              </a>
            </div>
          </div>

          {/* Right Side: Contact & Legal (Lateral) */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-12 w-full md:w-auto">
            {/* Contact Info */}
            <div>
              <h3 className="text-sm font-bold uppercase tracking-[0.2em] text-secondary mb-6">{dictionary?.contact?.title ?? ''}</h3>
              <ul className="space-y-3 text-sm text-primary-foreground/80">
                {contactDetails.map((detail: any, index: number) => (
                   <li key={index} className="flex items-start">
                     {detail.href ? (
                        <a href={detail.href} className="hover:text-secondary transition-colors underline-offset-4 hover:underline decoration-secondary/50">
                          {detail.text}
                        </a>
                     ) : (
                        <span>{detail.text}</span>
                     )}
                   </li>
                ))}
              </ul>
            </div>

            {/* Legal Links */}
            <div>
              <h3 className="text-sm font-bold uppercase tracking-[0.2em] text-secondary mb-6">{dictionary?.legal?.title ?? ''}</h3>
              <ul className="space-y-3 text-sm text-primary-foreground/80">
                {legalLinks.map((link: any) => (
                  <li key={link.href}>
                    <Link href={getLinkHref(link.href)} className="hover:text-secondary transition-colors underline-offset-4 hover:underline decoration-secondary/50">
                      {link.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>

        <div className="mt-16 pt-8 border-t border-white/10 flex flex-col sm:flex-row justify-between items-center gap-4 text-xs text-primary-foreground/40 font-medium tracking-wide">
          <p>{dictionary?.copy ?? 'Tots els drets reservats.'} &copy; {new Date().getFullYear()} TRANSIBÈRIA LOGISTICS, SL.</p>
          <div className="flex gap-6">
             {/* Small legal identifiers if needed */}
             <span>NIF: B12345678</span>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
