import Header from '@/components/layout/header';
import Footer from '@/components/layout/footer';
import DashboardClient from '@/components/sections/dashboard';
import { getDictionary } from '@/lib/dictionaries';
import { Locale } from '@/i18n-config';

export default async function DashboardPage({ params: { lang } }: { params: { lang: Locale } }) {
  const dictionary = await getDictionary(lang);

  return (
    <div className="flex flex-col min-h-screen">
      <Header dictionary={dictionary.header} lang={lang} />
      <main className="flex-grow pt-48 flex items-center justify-center bg-background">
        <DashboardClient dictionary={dictionary.dashboard} lang={lang} />
      </main>
      <Footer dictionary={dictionary.footer} lang={lang} />
    </div>
  );
}

    