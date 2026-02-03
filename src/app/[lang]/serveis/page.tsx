
import Header from '@/components/layout/header';
import Footer from '@/components/layout/footer';
import Services from '@/components/sections/services';
import { getDictionary } from '@/lib/dictionaries';
import { Locale } from '@/i18n-config';

export default async function ServicesPage({ params }: { params: Promise<{ lang: Locale }> }) {
  const { lang } = await params;
  const dictionary = await getDictionary(lang);

  return (
    <div className="flex flex-col min-h-screen">
      <Header dictionary={dictionary} lang={lang} />
      <main className="flex-grow pt-32">
        <Services dictionary={dictionary.services} />
      </main>
      <Footer dictionary={dictionary.footer} lang={lang} />
    </div>
  );
}
