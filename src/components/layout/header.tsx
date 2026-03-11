"use client";

import Link from 'next/link';
import { Button } from '@/components/ui/button';
import { Sheet, SheetContent, SheetTrigger, SheetClose, SheetHeader } from '@/components/ui/sheet';
import { 
  DropdownMenu, 
  DropdownMenuContent, 
  DropdownMenuItem, 
  DropdownMenuTrigger,
  DropdownMenuSeparator
} from "@/components/ui/dropdown-menu";
import { 
  Dialog,
  DialogTrigger,
  DialogTitle,
} from "@/components/ui/dialog";
import ProfileModal from '@/components/sections/profile-modal';
import { Menu, Globe, User, ChevronDown, LogOut, Settings, FileText, Package } from 'lucide-react';
import { cn } from '@/lib/utils';
import { usePathname, useRouter } from 'next/navigation';
import { i18n, type Locale } from '@/i18n-config';
import Logo from '@/components/logo';
import { useState, useEffect } from 'react';

export default function Header({ dictionary, lang }: { dictionary: any, lang: Locale }) {
  const [user, setUser] = useState<any | null>(null);
  const [isProfileOpen, setIsProfileOpen] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);
  const router = useRouter();

  useEffect(() => {
    if (typeof window !== 'undefined') {
      const userProfile = localStorage.getItem('userProfile');
      if (userProfile) {
        try {
          setUser(JSON.parse(userProfile));
        } catch (e) {
          console.error("Failed to parse user profile", e);
        }
      }

      const handleScroll = () => {
        setIsScrolled(window.scrollY > 20);
      };

      window.addEventListener('scroll', handleScroll);
      return () => window.removeEventListener('scroll', handleScroll);
    }
  }, []);
  
  const handleLogout = () => {
    localStorage.removeItem('userProfile');
    setUser(null);
    router.push(`/${lang}`);
    router.refresh();
  };

  const getLinkHref = (href: string) => {
    if (!href) return `/${lang}`;
    if (href.startsWith('/#')) {
        return `/${lang}${href.substring(1)}`;
    }
    return `/${lang}${href}`;
  }

  const navLinks = dictionary?.header?.navLinks ?? [];

  // Order: Sobre nosaltres (About us), Serveis (Services), Contacte (Contact)
  const directLinks = navLinks.filter((link: any) => {
    const href = link?.href?.toLowerCase() ?? '';
    return (
      href.includes('/sobre-nosaltres') || href.includes('/sobre-nosotros') || href.includes('/about-us') ||
      href.includes('/serveis') || href.includes('/servicios') || href.includes('/services') ||
      href.includes('/contacte') || href.includes('/contacto') || href.includes('/contact')
    );
  }).sort((a: any, b: any) => {
    const order = [
      'sobre-nosaltres', 'sobre-nosotros', 'about-us',
      'serveis', 'servicios', 'services',
      'contacte', 'contacto', 'contact'
    ];
    const aIdx = order.findIndex(o => a?.href?.toLowerCase().includes(o));
    const bIdx = order.findIndex(o => b?.href?.toLowerCase().includes(o));
    return aIdx - bIdx;
  });

  const moreLinks = navLinks.filter((link: any) => {
    if (!link?.href) return false;
    const isDirect = directLinks.some((dl: any) => dl.href === link.href);
    const isLogin = link.href.includes('login') || link.href.includes('acceso');
    const isHome = link.href === '/' || link.href === '/#';
    
    const isPrivateManagement = 
      link.href.includes('documents') || 
      link.href.includes('booking') || 
      link.href.includes('dashboard') || 
      link.href.includes('escritorio');
    
    return !isDirect && !isLogin && !isHome && !isPrivateManagement;
  });

  const loginLink = navLinks.find((link: any) => link?.href?.includes('login') || link?.href?.includes('acceso'));

  return (
    <header className={cn(
      "fixed top-0 left-0 right-0 z-50 transition-all duration-500 ease-in-out px-4 sm:px-6 lg:px-8 pt-4",
      isScrolled ? "pt-2" : "pt-4"
    )}>
      <div className={cn(
        "container mx-auto transition-all duration-500 ease-in-out rounded-2xl border border-white/10 shadow-lg",
        isScrolled 
          ? "bg-background/80 backdrop-blur-xl h-16" 
          : "bg-background h-20"
      )}>
        <div className="flex items-center justify-between h-full px-6">
          <Link href={`/${lang}`} className="flex items-center gap-2 transition-transform duration-300 hover:scale-105 active:scale-95 flex-shrink-0">
            <Logo size={isScrolled ? 110 : 140} />
          </Link>

          <nav className="hidden lg:flex items-center justify-center gap-1 flex-grow">
            {directLinks.map((link: any) => (
              <Button 
                key={link.href} 
                variant="ghost" 
                asChild 
                className="relative overflow-hidden group hover:bg-transparent"
              >
                <Link href={getLinkHref(link.href)} className="text-sm font-bold tracking-tight px-4">
                  <span className="relative z-10 transition-colors duration-300 group-hover:text-primary">
                    {link.label}
                  </span>
                  <span className="absolute bottom-1 left-2 right-2 h-0.5 bg-primary transform scale-x-0 transition-transform duration-300 group-hover:scale-x-100 origin-left" />
                </Link>
              </Button>
            ))}

            {moreLinks.length > 0 && (
              <DropdownMenu>
                <DropdownMenuTrigger asChild>
                  <Button variant="ghost" className="hover:text-primary transition-all text-sm font-bold group px-4">
                    {dictionary?.header?.moreLabel ?? 'Més'} 
                    <ChevronDown className="ml-1 h-4 w-4 transition-transform duration-300 group-data-[state=open]:rotate-180" />
                  </Button>
                </DropdownMenuTrigger>
                <DropdownMenuContent align="center" className="w-56 p-2 rounded-xl backdrop-blur-xl bg-background/95 border border-white/10 shadow-2xl animate-in fade-in zoom-in-95 duration-200">
                  {moreLinks.map((link: any) => (
                    <DropdownMenuItem key={link.href} asChild className="rounded-lg focus:bg-primary/10 focus:text-primary cursor-pointer py-2.5">
                      <Link href={getLinkHref(link.href)} className="w-full font-medium">
                        {link.label}
                      </Link>
                    </DropdownMenuItem>
                  ))}
                </DropdownMenuContent>
              </DropdownMenu>
            )}
          </nav>
          
          <div className="flex items-center gap-3 flex-shrink-0">
            <LanguageSelector lang={lang} dictionary={dictionary?.header?.languageSelector} />
            
            <div className="hidden lg:flex">
              {user ? (
                <Dialog open={isProfileOpen} onOpenChange={setIsProfileOpen}>
                  <DropdownMenu>
                    <DropdownMenuTrigger asChild>
                      <Button 
                        variant="default" 
                        className="rounded-full px-6 h-10 bg-primary text-primary-foreground shadow-lg hover:shadow-primary/40 hover:-translate-y-0.5 transition-all active:scale-95"
                      >
                        <User className="mr-2 h-4 w-4 text-secondary" />
                        <span className="font-bold tracking-tight">{user.Nom}</span>
                      </Button>
                    </DropdownMenuTrigger>
                    <DropdownMenuContent align="end" className="w-64 p-2 mt-2 rounded-xl backdrop-blur-xl bg-background/95 border border-white/10 shadow-2xl animate-in slide-in-from-top-2 duration-200">
                      <div className="px-3 py-2 text-xs font-semibold text-muted-foreground uppercase tracking-widest">
                        {dictionary?.header?.myProfile ?? 'El Meu Perfil'}
                      </div>
                      <DialogTrigger asChild>
                        <DropdownMenuItem onSelect={(e) => e.preventDefault()} className="rounded-lg focus:bg-primary/10 focus:text-primary cursor-pointer py-2.5">
                          <Settings className="mr-2 h-4 w-4" />
                          <span>{dictionary?.profileModal?.title ?? 'Perfil'}</span>
                        </DropdownMenuItem>
                      </DialogTrigger>
                      <DropdownMenuItem asChild className="rounded-lg focus:bg-primary/10 focus:text-primary cursor-pointer py-2.5">
                        <Link href={`/${lang}/documents`}>
                          <FileText className="mr-2 h-4 w-4" />
                          <span>{lang === 'ca' ? 'Factures' : lang === 'es' ? 'Facturas' : 'Invoices'}</span>
                        </Link>
                      </DropdownMenuItem>
                      <DropdownMenuItem asChild className="rounded-lg focus:bg-primary/10 focus:text-primary cursor-pointer py-2.5">
                        <Link href={`/${lang}/booking`}>
                          <Package className="mr-2 h-4 w-4" />
                          <span>{lang === 'ca' ? 'Comandes' : lang === 'es' ? 'Reservas' : 'Bookings'}</span>
                        </Link>
                      </DropdownMenuItem>
                      <DropdownMenuSeparator className="my-2 bg-white/10" />
                      <DropdownMenuItem onClick={handleLogout} className="rounded-lg text-destructive focus:bg-destructive/10 focus:text-destructive cursor-pointer py-2.5">
                        <LogOut className="mr-2 h-4 w-4" />
                        <span>{dictionary?.header?.logoutLabel ?? 'Tancar sessió'}</span>
                      </DropdownMenuItem>
                    </DropdownMenuContent>
                  </DropdownMenu>
                  <ProfileModal dictionary={dictionary?.profileModal} user={user} />
                </Dialog>
              ) : (
                loginLink && (
                  <Button asChild className="rounded-full px-8 h-10 shadow-lg bg-primary hover:bg-primary/90 text-primary-foreground hover:-translate-y-0.5 transition-all active:scale-95 font-bold border-none">
                    <Link href={getLinkHref(loginLink.href)}>{loginLink.label}</Link>
                  </Button>
                )
              )}
            </div>
            
            <div className="lg:hidden">
              <Sheet>
                <SheetTrigger asChild>
                  <Button variant="outline" size="icon" className="rounded-xl border-white/10 text-primary bg-background/50 backdrop-blur-sm">
                    <Menu className="h-6 w-6" />
                    <span className="sr-only">{dictionary?.header?.openMenu ?? 'Obrir'}</span>
                  </Button>
                </SheetTrigger>
                <SheetContent side="top" className="p-0 border-b-white/10 bg-background/95 backdrop-blur-xl rounded-b-3xl max-h-[90vh] overflow-y-auto">
                   <SheetHeader className="p-6 border-b border-white/10">
                    <DialogTitle className="sr-only">{dictionary?.header?.mobileMenuTitle ?? 'Menú'}</DialogTitle>
                     <div className="flex items-center justify-between">
                        <Link href={`/${lang}`} className="flex items-center gap-2">
                            <Logo size={120} />
                        </Link>
                     </div>
                  </SheetHeader>
                  <nav className="flex flex-col gap-1 p-6">
                    {navLinks.length > 0 && (
                      <SheetClose asChild>
                          <Link href={`/${lang}`} className="px-4 py-3 rounded-xl text-lg font-bold text-foreground hover:bg-primary/10 hover:text-primary transition-all">
                              {navLinks[0].label}
                          </Link>
                      </SheetClose>
                    )}
                    {directLinks.map((link: any) => (
                      <SheetClose asChild key={link.href}>
                        <Link href={getLinkHref(link.href)} className="block px-4 py-3 rounded-xl text-lg font-bold text-foreground hover:bg-primary/10 hover:text-primary transition-all">
                          {link.label}
                        </Link>
                      </SheetClose>
                    ))}
                    {moreLinks.map((link: any) => (
                      <SheetClose asChild key={link.href}>
                        <Link href={getLinkHref(link.href)} className="block px-4 py-3 rounded-xl text-lg font-bold text-foreground hover:bg-primary/10 hover:text-primary transition-all">
                          {link.label}
                        </Link>
                      </SheetClose>
                    ))}
                    <div className="mt-4 pt-4 border-t border-white/10">
                    {user ? (
                      <div className="space-y-1">
                        <div className="px-4 py-2 text-xs font-bold text-muted-foreground uppercase tracking-widest">{user.Nom}</div>
                        <SheetClose asChild>
                           <button
                             onClick={() => {
                               setIsProfileOpen(true);
                             }}
                             className="flex items-center w-full text-left px-4 py-3 rounded-xl text-lg font-bold text-foreground hover:bg-primary/10 hover:text-primary transition-all"
                           >
                             <Settings className="mr-3 h-5 w-5" />
                             {dictionary?.profileModal?.title ?? 'Perfil'}
                           </button>
                        </SheetClose>
                        <SheetClose asChild>
                           <Link href={`/${lang}/documents`} className="flex items-center w-full text-left px-4 py-3 rounded-xl text-lg font-bold text-foreground hover:bg-primary/10 hover:text-primary transition-all">
                             <FileText className="mr-3 h-5 w-5" />
                             {lang === 'ca' ? 'Factures' : lang === 'es' ? 'Facturas' : 'Invoices'}
                           </Link>
                        </SheetClose>
                        <SheetClose asChild>
                           <Link href={`/${lang}/booking`} className="flex items-center w-full text-left px-4 py-3 rounded-xl text-lg font-bold text-foreground hover:bg-primary/10 hover:text-primary transition-all">
                             <Package className="mr-3 h-5 w-5" />
                             {lang === 'ca' ? 'Comandes' : lang === 'es' ? 'Reservas' : 'Bookings'}
                           </Link>
                        </SheetClose>
                        <SheetClose asChild>
                           <button onClick={handleLogout} className="flex items-center w-full text-left px-4 py-3 rounded-xl text-lg font-bold text-destructive hover:bg-destructive/10 transition-all">
                            <LogOut className="mr-3 h-5 w-5" />
                            {dictionary?.header?.logoutLabel ?? 'Sortir'}
                          </button>
                        </SheetClose>
                      </div>
                    ) : (
                       loginLink &&
                      <SheetClose asChild>
                         <Link href={getLinkHref(loginLink.href)} className="block px-4 py-3 rounded-xl text-lg font-bold bg-primary text-primary-foreground text-center shadow-lg active:scale-95 transition-all">
                          {loginLink.label}
                        </Link>
                      </SheetClose>
                    )}
                    </div>
                  </nav>
                </SheetContent>
              </Sheet>
            </div>
          </div>
        </div>
      </div>
      {user && (
         <Dialog open={isProfileOpen} onOpenChange={setIsProfileOpen}>
            <ProfileModal dictionary={dictionary?.profileModal} user={user} />
         </Dialog>
      )}
    </header>
  );
}

function LanguageSelector({ lang, dictionary }: { lang: Locale, dictionary: any }) {
    const router = useRouter();
    const pathname = usePathname();

    const changeLanguage = (newLocale: Locale) => {
        if (!pathname) return '/';
        
        const segments = pathname.split('/');
        const currentLang = i18n.locales.find(locale => locale === segments[1]);
        const restOfPath = currentLang ? segments.slice(2).join('/') : segments.slice(1).join('/');

        let newPath;

        const routeMappings: { [key: string]: { [key: string]: string } } = {
            'dashboard': { 'es': 'escritorio', 'en': 'dashboard' },
            'escritorio': { 'ca': 'dashboard', 'en': 'dashboard' },
            'seguiment': { 'es': 'seguimiento', 'en': 'tracking' },
            'seguimiento': { 'ca': 'seguiment', 'en': 'tracking' },
            'tracking': { 'ca': 'seguiment', 'es': 'seguimiento' },
            'login': { 'es': 'acceso', 'en': 'login' },
            'acceso': { 'ca': 'login', 'en': 'login' },
            'serveis': { 'es': 'servicios', 'en': 'services' },
            'servicios': { 'ca': 'serveis', 'en': 'services' },
            'services': { 'ca': 'serveis', 'es': 'servicios' },
            'sobre-nosaltres': { 'es': 'sobre-nosotros', 'en': 'about-us' },
            'sobre-nosotros': { 'ca': 'sobre-nosaltres', 'en': 'about-us' },
            'about-us': { 'ca': 'sobre-nosaltres', 'es': 'sobre-nosotros' },
            'avantatges': { 'es': 'ventajas', 'en': 'advantages' },
            'ventajas': { 'ca': 'avantatges', 'en': 'advantages' },
            'advantages': { 'ca': 'avantatges', 'es': 'ventajas' },
            'contacte': { 'es': 'contacto', 'en': 'contact' },
            'contacto': { 'ca': 'contacte', 'en': 'contact' },
            'contact': { 'ca': 'contacte', 'es': 'contacto' },
            'flota': { 'es': 'flota', 'en': 'fleet' },
            'fleet': { 'ca': 'flota', 'es': 'flota' },
            'cobertura': { 'es': 'cobertura', 'en': 'coverage' },
            'coverage': { 'ca': 'cobertura', 'es': 'cobertura' },
            'avis-legal': { 'es': 'aviso-legal', 'en': 'legal-notice' },
            'aviso-legal': { 'ca': 'avis-legal', 'en': 'legal-notice' },
            'legal-notice': { 'ca': 'avis-legal', 'es': 'aviso-legal' },
            'privacitat': { 'es': 'privacidad', 'en': 'privacy-policy' },
            'privacidad': { 'ca': 'privacitat', 'en': 'privacy-policy' },
            'privacy-policy': { 'ca': 'privacitat', 'es': 'privacidad' },
            'cookies': { 'es': 'politica-cookies', 'en': 'cookie-policy' },
            'politica-cookies': { 'ca': 'cookies', 'en': 'cookie-policy' },
            'cookie-policy': { 'ca': 'cookies', 'es': 'politica-cookies' }
        };

        const firstSegment = restOfPath.split('/')[0];
        if (routeMappings[firstSegment] && routeMappings[firstSegment][newLocale]) {
             const newFirstSegment = routeMappings[firstSegment][newLocale];
             const remainingPath = restOfPath.substring(firstSegment.length);
             newPath = `/${newLocale}/${newFirstSegment}${remainingPath}`;
        } else {
             newPath = `/${newLocale}/${restOfPath}`;
        }

        router.push(newPath);
    };

    return (
        <DropdownMenu>
            <DropdownMenuTrigger asChild>
                <Button variant="ghost" size="icon" className="rounded-xl hover:bg-primary/10 transition-all border-none">
                    <Globe className="h-5 w-5 text-foreground/70" />
                    <span className="sr-only">{dictionary?.selectLanguage ?? 'Idioma'}</span>
                </Button>
            </DropdownMenuTrigger>
            <DropdownMenuContent align="end" className="mt-2 p-2 rounded-xl backdrop-blur-xl bg-background/95 border border-white/10 shadow-2xl animate-in slide-in-from-top-2 duration-200">
                {i18n.locales.map((locale) => (
                    <DropdownMenuItem 
                      key={locale} 
                      onSelect={() => changeLanguage(locale)} 
                      disabled={lang === locale} 
                      className={cn(
                        "rounded-lg cursor-pointer py-2 px-4 transition-all",
                        lang === locale ? "bg-primary/20 text-primary font-bold" : "hover:bg-primary/10"
                      )}
                    >
                        {dictionary?.languages?.[locale] ?? locale}
                    </DropdownMenuItem>
                ))}
            </DropdownMenuContent>
        </DropdownMenu>
    )
}
