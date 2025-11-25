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

// This component will handle language-specific rendering
// For now, it will render the same content as the root page.

export default function LangHome() {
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
