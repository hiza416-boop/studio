"use client";

import React, { useState, useEffect } from 'react';
import Link from 'next/link';
import { Button } from '@/components/ui/button';
import { Sheet, SheetContent, SheetTrigger, SheetClose } from '@/components/ui/sheet';
import { DropdownMenu, DropdownMenuContent, DropdownMenuItem, DropdownMenuTrigger } from "@/components/ui/dropdown-menu";
import { Menu, Truck, Globe } from 'lucide-react';
import { cn } from '@/lib/utils';
import { usePathname, useRouter } from 'next/navigation';

const navLinks = [
  { href: '#inici', label: 'Inici' },
  { href: '#serveis', label: 'Serveis' },
  { href: '#flota', label: 'Flota' },
  { href: '#sobre-nosaltres', label: 'Sobre nosaltres' },
  { href: '#cobertura', label: 'Àrea de cobertura' },
  { href: '#avantatges', label: 'Avantatges' },
  { href: '#contacte', label: 'Contacte' },
];

export default function Header() {
  const [isScrolled, setIsScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 10);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <header className={cn(
      "fixed top-0 left-0 right-0 z-50 transition-all duration-300",
      isScrolled ? "bg-background/80 shadow-md backdrop-blur-sm" : "bg-transparent"
    )}>
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-20">
          <Link href="#inici" className="flex items-center gap-2 text-xl font-bold text-primary">
            <Truck className="h-7 w-7" />
            <span className="hidden sm:inline">Transibèria Logistics</span>
          </Link>

          {/* Desktop Navigation */}
          <nav className="hidden lg:flex items-center gap-1">
            {navLinks.map((link) => (
              <Button key={link.href} variant="ghost" asChild>
                <Link href={link.href} className="text-sm font-medium">{link.label}</Link>
              </Button>
            ))}
          </nav>
          
          <div className="flex items-center gap-2">
            <LanguageSelector />
            
            {/* Mobile Navigation */}
            <div className="lg:hidden">
              <Sheet>
                <SheetTrigger asChild>
                  <Button variant="outline" size="icon">
                    <Menu className="h-6 w-6" />
                    <span className="sr-only">Obrir menú</span>
                  </Button>
                </SheetTrigger>
                <SheetContent side="left">
                  <div className="flex flex-col h-full">
                    <div className="p-4 border-b">
                      <Link href="#inici" className="flex items-center gap-2 text-xl font-bold text-primary">
                         <Truck className="h-7 w-7" />
                         <span>Transibèria</span>
                      </Link>
                    </div>
                    <nav className="flex flex-col gap-2 p-4">
                      {navLinks.map((link) => (
                        <SheetClose asChild key={link.href}>
                          <Link href={link.href} className="block px-3 py-2 rounded-md text-base font-medium text-foreground hover:bg-accent hover:text-accent-foreground">
                            {link.label}
                          </Link>
                        </SheetClose>
                      ))}
                    </nav>
                  </div>
                </SheetContent>
              </Sheet>
            </div>
          </div>
        </div>
      </div>
    </header>
  );
}

function LanguageSelector() {
    const router = useRouter();
    const pathname = usePathname();

    const changeLanguage = (lang: string) => {
        const newPath = `/${lang}${pathname.startsWith('/ca') || pathname.startsWith('/es') || pathname.startsWith('/en') ? pathname.substring(3) : pathname}`;
        router.push(newPath);
    };

    return (
        <DropdownMenu>
            <DropdownMenuTrigger asChild>
                <Button variant="ghost" size="icon">
                    <Globe className="h-5 w-5" />
                    <span className="sr-only">Seleccionar idioma</span>
                </Button>
            </DropdownMenuTrigger>
            <DropdownMenuContent align="end">
                <DropdownMenuItem onSelect={() => changeLanguage('ca')}>
                    Català
                </DropdownMenuItem>
                <DropdownMenuItem onSelect={() => changeLanguage('es')}>
                    Español
                </DropdownMenuItem>
                <DropdownMenuItem onSelect={() => changeLanguage('en')}>
                    English
                </DropdownMenuItem>
            </DropdownMenuContent>
        </DropdownMenu>
    )
}