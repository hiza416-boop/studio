// This page will be removed in favor of /[lang]/page.tsx by the middleware
// It can be an empty component or redirect, but for now we leave it as is
// so existing structure is not completely broken if middleware fails.
import Header from '@/components/layout/header';
import Footer from '@/components/layout/footer';
import Hero from '@/components/sections/hero';
import Services from '@/components/sections/services';
import Fleet from '@/components/sections/fleet';
import About from '@/components/sections/about';
import Coverage from '@/components/sections/coverage';
import Advantages from '@/components/sections/advantages';
import Contact from '@/components/sections/contact';
import WhatsAppFAB from '@/components/whatsapp-fab';

export default function Home() {
  return (
    <div className="flex flex-col min-h-screen">
      <Header />
      <main className="flex-grow">
        <Hero />
        <Services />
        <Fleet />
        <About />
        <Coverage />
        <Advantages />
        <Contact />
      </main>
      <Footer />
      <WhatsAppFAB />
    </div>
  );
}
