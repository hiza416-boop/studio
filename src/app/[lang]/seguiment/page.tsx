import Header from '@/components/layout/header';
import Footer from '@/components/layout/footer';
import Tracking from '@/components/sections/tracking';
import { getDictionary } from '@/lib/dictionaries';
import { Locale } from '@/i18n-config';

export default async function TrackingPage({ params: { lang } }: { params: { lang: Locale } }) {
  const dictionary = await getDictionary(lang);

  return (
    <div className="flex flex-col min-h-screen">
      <Header dictionary={dictionary.header} lang={lang} />
      <main className="flex-grow pt-20">
        <Tracking dictionary={dictionary.tracking} />
      </main>
      <Footer dictionary={dictionary.footer} />
    </div>
  );
}
