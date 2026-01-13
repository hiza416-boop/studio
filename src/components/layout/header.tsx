"use client";

import { useState, useEffect } from 'react';
import Link from 'next/link';
import { Button } from '@/components/ui/button';
import { Sheet, SheetContent, SheetTrigger, SheetClose, SheetHeader } from '@/components/ui/sheet';
import { DropdownMenu, DropdownMenuContent, DropdownMenuItem, DropdownMenuTrigger } from "@/components/ui/dropdown-menu";
import { Menu, Globe } from 'lucide-react';
import { cn } from '@/lib/utils';
import { usePathname, useRouter } from 'next/navigation';
import { i18n, type Locale } from '@/i18n-config';
import { DialogTitle } from '@radix-ui/react-dialog';
import Logo from '@/components/logo';


export default function Header({ dictionary, lang }: { dictionary: any, lang: Locale }) {
  const [isScrolled, setIsScrolled] = useState(false);
  const pathname = usePathname();
  const isHomePage = pathname === `/${lang}` || pathname === '/';
  
  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 10);
    };
    
    window.addEventListener('scroll', handleScroll);
    
    return () => {
      window.removeEventListener('scroll', handleScroll);
    };
  }, []);

  const getLinkHref = (href: string) => {
    if (href === '/') {
        return `/${lang}`;
    }
    return `/${lang}${href}`;
  }

  return (
    <header className={cn(
      "fixed top-0 left-0 right-0 z-50 transition-all duration-300",
      (isScrolled || !isHomePage) ? "bg-background/80 shadow-md backdrop-blur-sm" : "bg-transparent",
      !isHomePage && "bg-background/80 shadow-md backdrop-blur-sm"
    )}>
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-20">
          <Link href={`/${lang}`} className="flex items-center gap-2 text-xl font-bold text-primary">
            <Logo size={32} />
            <span className="hidden sm:inline">{dictionary.logoText}</span>
          </Link>

          {/* Desktop Navigation */}
          <nav className="hidden lg:flex items-center gap-1">
            {dictionary.navLinks.map((link: any) => (
              <Button key={link.href} variant="ghost" asChild>
                <Link href={getLinkHref(link.href)} className="text-sm font-medium">{link.label}</Link>
              </Button>
            ))}
          </nav>
          
          <div className="flex items-center gap-2">
            <LanguageSelector lang={lang} dictionary={dictionary.languageSelector} />
            
            {/* Mobile Navigation */}
            <div className="lg:hidden">
              <Sheet>
                <SheetTrigger asChild>
                  <Button variant="outline" size="icon">
                    <Menu className="h-6 w-6" />
                    <span className="sr-only">{dictionary.openMenu}</span>
                  </Button>
                </SheetTrigger>
                <SheetContent side="left" className="p-0">
                   <SheetHeader className="p-4 border-b">
                    <DialogTitle className="sr-only">{dictionary.mobileMenuTitle}</DialogTitle>
                     <Link href={`/${lang}`} className="flex items-center gap-2 text-xl font-bold text-primary">
                        <Logo size={32} />
                        <span>{dictionary.logoTextShort}</span>
                    </Link>
                  </SheetHeader>
                  <nav className="flex flex-col gap-2 p-4">
                    {dictionary.navLinks.map((link: any) => (
                      <SheetClose asChild key={link.href}>
                        <Link href={getLinkHref(link.href)} className="block px-3 py-2 rounded-md text-base font-medium text-foreground hover:bg-accent hover:text-accent-foreground">
                          {link.label}
                        </Link>
                      </SheetClose>
                    ))}
                  </nav>
                </SheetContent>
              </Sheet>
            </div>
          </div>
        </div>
      </div>
    </header>
  );
}

function LanguageSelector({ lang, dictionary }: { lang: Locale, dictionary: any }) {
    const router = useRouter();
    const pathname = usePathname();

    const changeLanguage = (newLocale: Locale) => {
        if (!pathname) return '/';
        const segments = pathname.split('/');
        
        const restOfPath = segments.slice(2);
        
        let newPath = `/${newLocale}`;

        const slugMap: { [key: string]: { [key: string]: string } } = {
            // ca -> es
            'serveis': { 'es': 'servicios' },
            'sobre-nosaltres': { 'es': 'sobre-nosotros' },
            'avantatges': { 'es': 'ventajas' },
            'contacte': { 'es': 'contacto' },
            'seguiment': { 'es': 'seguimiento' },
             // es -> ca
            'servicios': { 'ca': 'serveis' },
            'sobre-nosotros': { 'ca': 'sobre-nosaltres' },
            'ventajas': { 'ca': 'avantatges' },
            'contacto': { 'ca': 'contacte' },
            'seguimiento': { 'ca': 'seguiment' },
        };
        
        if (restOfPath.length > 0) {
            const slug = restOfPath[0];
            let newSlug = slug;
            
            if(slugMap[slug] && slugMap[slug][newLocale]) {
                newSlug = slugMap[slug][newLocale];
            }

            restOfPath[0] = newSlug;
            newPath = `/${newLocale}/${restOfPath.join('/')}`;
        }
        
        router.push(newPath);
    };

    return (
        <DropdownMenu>
            <DropdownMenuTrigger asChild>
                <Button variant="ghost" size="icon">
                    <Globe className="h-5 w-5" />
                    <span className="sr-only">{dictionary.selectLanguage}</span>
                </Button>
            </DropdownMenuTrigger>
            <DropdownMenuContent align="end">
                {i18n.locales.map((locale) => (
                    <DropdownMenuItem key={locale} onSelect={() => changeLanguage(locale)} disabled={lang === locale}>
                        {dictionary.languages[locale]}
                    </DropdownMenuItem>
                ))}
            </DropdownMenuContent>
        </DropdownMenu>
    )
}
