import Link from 'next/link';
import { Linkedin, Facebook } from 'lucide-react';
import Logo from '@/components/logo';
import { Locale } from '@/i18n-config';

const Footer = ({ dictionary, lang }: { dictionary: any, lang?: Locale }) => {
  const getLinkHref = (href: string) => {
    if (!lang) return href;
    return `/${lang}${href}`;
  }

  return (
    <footer className="bg-primary text-primary-foreground">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
          {/* Company Info */}
          <div className="space-y-4">
            <Link href={getLinkHref('/')} className="flex items-center gap-2 text-xl font-bold">
              <Logo size={28} />
              <span>Transibèria Logistics</span>
            </Link>
            <p className="text-sm text-primary-foreground/80">
              {dictionary.tagline}
            </p>
          </div>

          {/* Quick Links */}
          <div>
            <h3 className="text-lg font-semibold uppercase tracking-wider">{dictionary.quickLinks.title}</h3>
            <ul className="mt-4 space-y-2 text-sm">
              {dictionary.quickLinks.links.map((link: any) => (
                <li key={link.href}><Link href={getLinkHref(link.href)} className="hover:underline">{link.label}</Link></li>
              ))}
            </ul>
          </div>

          {/* Contact Info */}
          <div>
            <h3 className="text-lg font-semibold uppercase tracking-wider">{dictionary.contact.title}</h3>
            <ul className="mt-4 space-y-2 text-sm text-primary-foreground/80">
              {dictionary.contact.details.map((detail: any, index: number) => (
                 <li key={index}>
                   {detail.href ? <a href={detail.href} className="hover:underline">{detail.text}</a> : detail.text}
                 </li>
              ))}
            </ul>
          </div>

          {/* Social Media */}
          <div>
            <h3 className="text-lg font-semibold uppercase tracking-wider">{dictionary.followUs.title}</h3>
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
          <p>{dictionary.copy} &copy; {new Date().getFullYear()} TRANSIBÈRIA LOGISTICS, SL.</p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
