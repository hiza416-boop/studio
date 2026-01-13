import Header from '@/components/layout/header';
import Footer from '@/components/layout/footer';
import Hero from '@/components/sections/hero';
import WhatsAppFAB from '@/components/whatsapp-fab';
import { getDictionary } from '@/lib/dictionaries';
import { Locale } from '@/i18n-config';
import CtaSection from '@/components/sections/cta';
import Services from '@/components/sections/services';
import Fleet from '@/components/sections/fleet';
import About from '@/components/sections/about';
import Coverage from '@/components/sections/coverage';
import Advantages from '@/components/sections/advantages';
import BlogPreview from '@/components/sections/blog-preview';
import Contact from '@/components/sections/contact';

export default async function LangHome({ params: { lang } }: { params: { lang: Locale } }) {
  const dictionary = await getDictionary(lang);

  return (
    <div className="flex flex-col min-h-screen">
      <Header dictionary={dictionary.header} lang={lang} />
      <main className="flex-grow">
        <Hero dictionary={dictionary.hero} lang={lang} />
        <Services dictionary={dictionary.services} />
        <Fleet dictionary={dictionary.fleet} />
        <About dictionary={dictionary.about} />
        <Coverage dictionary={dictionary.coverage} lang={lang} />
        <Advantages dictionary={dictionary.advantages} />
        <BlogPreview dictionary={dictionary.blogPreview} lang={lang} />
        <Contact dictionary={dictionary.contact} />
        <CtaSection dictionary={dictionary.cta} lang={lang} />
      </main>
      <Footer dictionary={dictionary.footer} />
      <WhatsAppFAB dictionary={dictionary.whatsapp} />
    </div>
  );
}
