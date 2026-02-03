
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
} from "@/components/ui/dialog";
import ProfileModal from '@/components/sections/profile-modal';
import { Menu, Globe, User, ChevronDown } from 'lucide-react';
import { cn } from '@/lib/utils';
import { usePathname, useRouter } from 'next/navigation';
import { i18n, type Locale } from '@/i18n-config';
import { DialogTitle } from '@radix-ui/react-dialog';
import Logo from '@/components/logo';
import { useState, useEffect } from 'react';


export default function Header({ dictionary, lang }: { dictionary: any, lang: Locale }) {
  const [user, setUser] = useState<any | null>(null);
  const [isProfileOpen, setIsProfileOpen] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);
  const router = useRouter();

  useEffect(() => {
    const userProfile = localStorage.getItem('userProfile');
    if (userProfile) {
      setUser(JSON.parse(userProfile));
    }

    const handleScroll = () => {
      setIsScrolled(window.scrollY > 50);
    };

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);
  
  const handleLogout = () => {
    localStorage.removeItem('userProfile');
    setUser(null);
    window.location.href = `/${lang}`;
  };

  const getLinkHref = (href: string) => {
    if (href.startsWith('/#')) {
        return `/${lang}${href.substring(1)}`;
    }
    return `/${lang}${href}`;
  }

  // Filter protected links
  const filterLinks = (links: any[]) => {
    return links.filter((link: any) => {
      // Protected routes that REQUIRE login
      const protectedRoutes = ['seguiment', 'seguimiento', 'dashboard', 'escritorio', 'blog'];
      const isProtectedRoute = protectedRoutes.some(route => link.href.includes(route));

      // If it's a protected route and user is not logged in, hide it
      if (isProtectedRoute && !user) {
        return false;
      }

      // Hide login link if user is already logged in (it's handled by the profile dropdown)
      if ((link.href.includes('login') || link.href.includes('acceso')) && user) {
        return false; 
      }
      
      // Home link is usually the logo, but if it's in nav we keep it
      return true;
    });
  };

  const allNavLinks = filterLinks(dictionary.header.navLinks);
  
  // Define Direct Access Links (Always visible and outside "More" dropdown)
  const directAccessHrefs = ['/serveis', '/servicios', '/sobre-nosaltres', '/sobre-nosotros'];
  const directLinks = allNavLinks.filter(link => directAccessHrefs.some(href => link.href.includes(href)));
  
  // Define More Links (everything else that is not direct and not Inici)
  const moreLinks = allNavLinks.filter(link => 
    !directAccessHrefs.some(href => link.href.includes(href)) && 
    link.href !== '/' &&
    link.href !== '/#' &&
    !link.href.includes('login') && 
    !link.href.includes('acceso')
  );

  const loginLink = dictionary.header.navLinks.find((link: any) => link.href.includes('login') || link.href.includes('acceso'));

  return (
    <header className={cn(
      "fixed top-0 left-0 right-0 z-50 transition-all duration-500",
      isScrolled 
        ? "bg-background/80 backdrop-blur-md shadow-md h-20" 
        : "bg-background shadow-lg h-24"
    )}>
      <div className="container mx-auto px-4 sm:px-6 lg:px-8 h-full">
        <div className="flex items-center justify-between h-full">
          <Link href={`/${lang}`} className="flex items-center gap-2 transition-transform duration-300 hover:scale-105">
            <Logo size={isScrolled ? 150 : 180} />
          </Link>

          {/* Desktop Navigation */}
          <nav className="hidden lg:flex items-center gap-1">
            {/* Direct Links (Serveis, Sobre Nosaltres) */}
            {directLinks.map((link: any) => (
              <Button key={link.href} variant="ghost" asChild className="hover:text-primary transition-colors">
                <Link href={getLinkHref(link.href)} className="text-sm font-semibold">{link.label}</Link>
              </Button>
            ))}

            {/* More Links Dropdown (Blog, Tracking, Fleet, etc.) */}
            {moreLinks.length > 0 && (
              <DropdownMenu>
                <DropdownMenuTrigger asChild>
                  <Button variant="ghost" className="hover:text-primary transition-colors text-sm font-semibold">
                    {dictionary.header.moreLabel} <ChevronDown className="ml-1 h-4 w-4" />
                  </Button>
                </DropdownMenuTrigger>
                <DropdownMenuContent align="start" className="w-48">
                  {moreLinks.map((link: any) => (
                    <DropdownMenuItem key={link.href} asChild>
                      <Link href={getLinkHref(link.href)} className="cursor-pointer w-full">
                        {link.label}
                      </Link>
                    </DropdownMenuItem>
                  ))}
                </DropdownMenuContent>
              </DropdownMenu>
            )}
          </nav>
          
          <div className="flex items-center gap-2">
            <LanguageSelector lang={lang} dictionary={dictionary.header.languageSelector} />
            
            <div className="hidden lg:flex">
              {user ? (
                <Dialog open={isProfileOpen} onOpenChange={setIsProfileOpen}>
                  <DropdownMenu>
                    <DropdownMenuTrigger asChild>
                      <Button variant="outline" className="border-primary text-primary hover:bg-primary hover:text-white transition-all">
                        <User className="mr-2 h-4 w-4" />
                        <span>{user.Nom}</span>
                      </Button>
                    </DropdownMenuTrigger>
                    <DropdownMenuContent align="end" className="w-56 mt-2">
                      <DialogTrigger asChild>
                        <DropdownMenuItem onSelect={(e) => e.preventDefault()} className="cursor-pointer">
                          {dictionary.header.myProfile}
                        </DropdownMenuItem>
                      </DialogTrigger>
                      <DropdownMenuSeparator />
                      <DropdownMenuItem onClick={handleLogout} className="cursor-pointer text-destructive focus:text-destructive">
                        {dictionary.header.logoutLabel}
                      </DropdownMenuItem>
                    </DropdownMenuContent>
                  </DropdownMenu>
                  <ProfileModal dictionary={dictionary.profileModal} user={user} />
                </Dialog>
              ) : (
                loginLink && (
                  <Button asChild className="shadow-md hover:shadow-lg transition-all">
                    <Link href={getLinkHref(loginLink.href)}>{loginLink.label}</Link>
                  </Button>
                )
              )}
            </div>
            
            {/* Mobile Navigation */}
            <div className="lg:hidden">
              <Sheet>
                <SheetTrigger asChild>
                  <Button variant="outline" size="icon" className="border-primary text-primary">
                    <Menu className="h-6 w-6" />
                    <span className="sr-only">{dictionary.header.openMenu}</span>
                  </Button>
                </SheetTrigger>
                <SheetContent side="left" className="p-0">
                   <SheetHeader className="p-6 border-b">
                    <DialogTitle className="sr-only">{dictionary.header.mobileMenuTitle}</DialogTitle>
                     <Link href={`/${lang}`} className="flex items-center gap-2">
                        <Logo size={120} />
                    </Link>
                  </SheetHeader>
                  <nav className="flex flex-col gap-2 p-6">
                    {/* On mobile we keep a flat list for better accessibility */}
                    {allNavLinks.map((link: any) => (
                      <SheetClose asChild key={link.href}>
                        <Link href={getLinkHref(link.href)} className="block px-4 py-3 rounded-lg text-lg font-medium text-foreground hover:bg-accent hover:text-accent-foreground transition-all">
                          {link.label}
                        </Link>
                      </SheetClose>
                    ))}
                    {user ? (
                      <>
                        <SheetClose asChild>
                           <button
                             onClick={() => setIsProfileOpen(true)}
                             className="block w-full text-left px-4 py-3 rounded-lg text-lg font-medium text-foreground hover:bg-accent hover:text-accent-foreground transition-all"
                           >
                             {dictionary.header.myProfile}
                           </button>
                        </SheetClose>
                        <SheetClose asChild>
                           <button onClick={handleLogout} className="block w-full text-left px-4 py-3 rounded-lg text-lg font-medium text-destructive hover:bg-destructive/10 transition-all">
                            {dictionary.header.logoutLabel}
                          </button>
                        </SheetClose>
                      </>
                    ) : (
                       loginLink &&
                      <SheetClose asChild>
                         <Link href={getLinkHref(loginLink.href)} className="block px-4 py-3 rounded-lg text-lg font-medium text-foreground hover:bg-accent hover:text-accent-foreground transition-all">
                          {loginLink.label}
                        </Link>
                      </SheetClose>
                    )}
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
        
        const currentLang = i18n.locales.find(locale => locale === segments[1]);
        const restOfPath = currentLang ? segments.slice(2).join('/') : segments.slice(1).join('/');

        let newPath;

        const routeMappings: { [key: string]: { [key: string]: string } } = {
            'dashboard': { 'es': 'escritorio' },
            'escritorio': { 'ca': 'dashboard' },
            'seguiment': { 'es': 'seguimiento' },
            'seguimiento': { 'ca': 'seguiment' },
             'login': { 'es': 'acceso' },
             'acceso': { 'ca': 'login' },
             'serveis': { 'es': 'servicios' },
             'servicios': { 'ca': 'serveis' },
             'sobre-nosaltres': { 'es': 'sobre-nosotros' },
             'sobre-nosotros': { 'ca': 'sobre-nosaltres' },
             'avantatges': { 'es': 'ventajas' },
             'ventajas': { 'ca': 'avantatges' },
             'contacte': { 'es': 'contacto' },
             'contacto': { 'ca': 'contacte' },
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
                <Button variant="ghost" size="icon" className="hover:text-primary">
                    <Globe className="h-5 w-5" />
                    <span className="sr-only">{dictionary.selectLanguage}</span>
                </Button>
            </DropdownMenuTrigger>
            <DropdownMenuContent align="end" className="mt-2">
                {i18n.locales.map((locale) => (
                    <DropdownMenuItem key={locale} onSelect={() => changeLanguage(locale)} disabled={lang === locale} className="cursor-pointer">
                        {dictionary.languages[locale]}
                    </DropdownMenuItem>
                ))}
            </DropdownMenuContent>
        </DropdownMenu>
    )
}
