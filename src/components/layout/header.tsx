"use client";

import React, { useState, useEffect } from 'react';
import Link from 'next/link';
import Image from 'next/image';
import { Button } from '@/components/ui/button';
import { Sheet, SheetContent, SheetTrigger, SheetClose, SheetHeader, SheetTitle } from '@/components/ui/sheet';
import { DropdownMenu, DropdownMenuContent, DropdownMenuItem, DropdownMenuTrigger } from "@/components/ui/dropdown-menu";
import { Menu, Globe } from 'lucide-react';
import { cn } from '@/lib/utils';
import { usePathname, useRouter } from 'next/navigation';
import { i18n, type Locale } from '@/i18n-config';


export default function Header({ dictionary, lang }: { dictionary: any, lang: Locale }) {
  const [isScrolled, setIsScrolled] = useState(false);
  const pathname = usePathname();
  const isBlogPage = pathname.includes('/blog');

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 10);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const getLinkHref = (href: string) => {
    if (isBlogPage && href.startsWith('#')) {
      return `/${lang}/${href}`;
    }
    if (href.startsWith('/')) {
        return href;
    }
    return href;
  }

  return (
    <header className={cn(
      "fixed top-0 left-0 right-0 z-50 transition-all duration-300",
      (isScrolled || isBlogPage) ? "bg-background/80 shadow-md backdrop-blur-sm" : "bg-transparent"
    )}>
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-20">
          <Link href={`/${lang}`} className="flex items-center gap-2 text-xl font-bold text-primary">
            <Image src="/logo.png" alt="Logotip" width={32} height={32} className="h-8 w-8" />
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
                    <SheetTitle className="sr-only">{dictionary.mobileMenuTitle}</SheetTitle>
                    <Link href={`/${lang}`} className="flex items-center gap-2 text-xl font-bold text-primary">
                        <Image src="/logo.png" alt="Logotip" width={32} height={32} className="h-8 w-8" />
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
        
        const isBlog = segments[2] === 'blog';

        if (isBlog) {
            // For /ca/blog or /ca/blog/slug
            segments[1] = newLocale;
            router.push(segments.join('/'));
        } else {
             // For home page /ca
            router.push(`/${newLocale}`);
        }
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
