import Header from '@/components/layout/header';
import Footer from '@/components/layout/footer';
import Services from '@/components/sections/services';
import WhatsAppFAB from '@/components/whatsapp-fab';
import { getDictionary } from '@/lib/dictionaries';
import { Locale } from '@/i18n-config';

export default async function ServicesPage({ params: { lang } }: { params: { lang: Locale } }) {
  const dictionary = await getDictionary(lang);

  return (
    <div className="flex flex-col min-h-screen">
      <Header dictionary={dictionary.header} lang={lang} />
      <main className="flex-grow pt-20">
        <Services dictionary={dictionary.services} />
      </main>
      <Footer dictionary={dictionary.footer} />
      <WhatsAppFAB dictionary={dictionary.whatsapp} />
    </div>
  );
}
