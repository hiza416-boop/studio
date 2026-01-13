import Header from '@/components/layout/header';
import Footer from '@/components/layout/footer';
import Coverage from '@/components/sections/coverage';
import { getDictionary } from '@/lib/dictionaries';
import { Locale } from '@/i18n-config';

export default async function CoveragePage({ params: { lang } }: { params: { lang: Locale } }) {
  const dictionary = await getDictionary(lang);

  return (
    <div className="flex flex-col min-h-screen">
      <Header dictionary={dictionary.header} lang={lang} />
      <main className="flex-grow pt-20">
        <Coverage dictionary={dictionary.coverage} lang={lang} />
      </main>
      <Footer dictionary={dictionary.footer} lang={lang} />
    </div>
  );
}
