"use client";

import React, { useState, useEffect } from 'react';
import Link from 'next/link';
import Image from 'next/image';
import { Button } from '@/components/ui/button';
import { Sheet, SheetContent, SheetTrigger, SheetClose, SheetHeader, SheetTitle, SheetDescription } from '@/components/ui/sheet';
import { DropdownMenu, DropdownMenuContent, DropdownMenuItem, DropdownMenuTrigger } from "@/components/ui/dropdown-menu";
import { Menu, Globe } from 'lucide-react';
import { cn } from '@/lib/utils';
import { usePathname, useRouter } from 'next/navigation';
import { i18n, type Locale } from '@/i18n-config';
import { DialogTitle } from '@radix-ui/react-dialog';


export default function Header({ dictionary, lang }: { dictionary: any, lang: Locale }) {
  const [isScrolled, setIsScrolled] = useState(false);
  const pathname = usePathname();
  const isHomePage = pathname === `/${lang}` || pathname === '/';
  
  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 10);
    };
    if (isHomePage) {
      window.addEventListener('scroll', handleScroll);
    }
    return () => {
      if (isHomePage) {
        window.removeEventListener('scroll', handleScroll);
      }
    };
  }, [isHomePage]);

  const getLinkHref = (href: string) => {
    return `/${lang}${href}`;
  }

  const getMobileLinkHref = (href: string) => {
    // For single page anchors on the home page
    if (href === '/') {
        return `/${lang}`;
    }
    if (isHomePage) {
        // Special mapping for slugs that differ from section names
        const slugMap: { [key: string]: string } = {
            '/sobre-nosaltres': '#sobre-nosaltres',
            '/contacte': '#contacte',
            '/serveis': '#serveis',
            '/flota': '#flota',
            '/cobertura': '#cobertura',
            '/avantatges': '#avantatges'
        };
        const sectionId = slugMap[href as keyof typeof slugMap];
        if (sectionId) {
            return sectionId;
        }
    }
    // For other pages, return the standard multi-page link
    return `/${lang}${href}`;
}

  return (
    <header className={cn(
      "fixed top-0 left-0 right-0 z-50 transition-all duration-300",
      (isScrolled || !isHomePage) ? "bg-background/80 shadow-md backdrop-blur-sm" : "bg-transparent"
    )}>
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-20">
          <Link href={`/${lang}`} className="flex items-center gap-2 text-xl font-bold text-primary">
            <Image src="/LOGOTRANSIBERIA.JPG" alt="Logotip" width={32} height={32} className="h-8 w-8" />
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
                        <Image src="/LOGOTRANSIBERIA.JPG" alt="Logotip" width={32} height={32} className="h-8 w-8" />
                        <span>{dictionary.logoTextShort}</span>
                    </Link>
                  </SheetHeader>
                  <nav className="flex flex-col gap-2 p-4">
                    {dictionary.navLinks.map((link: any) => (
                      <SheetClose asChild key={link.href}>
                        <Link href={getMobileLinkHref(link.href)} className="block px-3 py-2 rounded-md text-base font-medium text-foreground hover:bg-accent hover:text-accent-foreground">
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
        segments[1] = newLocale;
        
        // Map slugs between languages if needed
        const slug = segments[2];
        if (slug) {
            const slugMap: { [key: string]: { [key: string]: string } } = {
                'serveis': { 'es': 'servicios', 'en': 'services' },
                'servicios': { 'ca': 'serveis', 'en': 'services' },
                'services': { 'ca': 'serveis', 'es': 'servicios' },
                'flota': { 'es': 'flota', 'en': 'fleet' },
                'fleet': { 'ca': 'flota', 'es': 'flota' },
                'sobre-nosaltres': { 'es': 'sobre-nosotros', 'en': 'about-us' },
                'sobre-nosotros': { 'ca': 'sobre-nosaltres', 'en': 'about-us' },
                'about-us': { 'ca': 'sobre-nosaltres', 'es': 'sobre-nosotros' },
                'cobertura': { 'es': 'cobertura', 'en': 'coverage' },
                'coverage': { 'ca': 'cobertura', 'es': 'cobertura' },
                'avantatges': { 'es': 'ventajas', 'en': 'advantages' },
                'ventajas': { 'ca': 'avantatges', 'en': 'advantages' },
                'advantages': { 'ca': 'avantatges', 'es': 'ventajas' },
                'contacte': { 'es': 'contacto', 'en': 'contact' },
                'contacto': { 'ca': 'contacte', 'en': 'contact' },
                'contact': { 'ca': 'contacte', 'es': 'contacto' },
                'blog': { 'es': 'blog', 'en': 'blog' },
            };

            const currentSlug = segments[2];
            const currentLangKey = Object.keys(slugMap).find(key => slugMap[key][lang as keyof typeof slugMap[key]] === currentSlug);

            if(currentLangKey && slugMap[currentLangKey] && slugMap[currentLangKey][newLocale]) {
                 segments[2] = slugMap[currentLangKey][newLocale]
            } else {
                 // Fallback for slugs not in map, e.g. blog posts
                 const pathWithoutLocale = pathname.substring(3);
                 segments.splice(0, segments.length, '', newLocale, ...pathWithoutLocale.split('/'));
            }
        }

        router.push(segments.join('/'));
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
