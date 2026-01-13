import Header from '@/components/layout/header';
import Footer from '@/components/layout/footer';
import Hero from '@/components/sections/hero';
import WhatsAppFAB from '@/components/whatsapp-fab';
import { getDictionary } from '@/lib/dictionaries';
import { Locale } from '@/i18n-config';
import BlogPreview from '@/components/sections/blog-preview';


export default async function LangHome({ params: { lang } }: { params: { lang: Locale } }) {
  const dictionary = await getDictionary(lang);

  return (
    <div className="flex flex-col min-h-screen">
      <Header dictionary={dictionary.header} lang={lang} />
      <main className="flex-grow">
        <Hero dictionary={dictionary.hero} lang={lang} />
        <BlogPreview dictionary={dictionary.blogPreview} lang={lang} />
      </main>
      <Footer dictionary={dictionary.footer} lang={lang} />
      <WhatsAppFAB dictionary={dictionary.whatsapp} />
    </div>
  );
}
