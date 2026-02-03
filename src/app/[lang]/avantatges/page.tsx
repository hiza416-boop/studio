
import Header from '@/components/layout/header';
import Footer from '@/components/layout/footer';
import Advantages from '@/components/sections/advantages';
import { getDictionary } from '@/lib/dictionaries';
import { Locale } from '@/i18n-config';

export default async function AdvantagesPage({ params }: { params: Promise<{ lang: Locale }> }) {
  const { lang } = await params;
  const dictionary = await getDictionary(lang);

  return (
    <div className="flex flex-col min-h-screen">
      <Header dictionary={dictionary} lang={lang} />
      <main className="flex-grow pt-32">
        <Advantages dictionary={dictionary.advantages} />
      </main>
      <Footer dictionary={dictionary.footer} lang={lang} />
    </div>
  );
}
