
import Header from '@/components/layout/header';
import Footer from '@/components/layout/footer';
import { getDictionary } from '@/lib/dictionaries';
import { Locale } from '@/i18n-config';

export default async function PrivacyPage({ params }: { params: Promise<{ lang: Locale }> }) {
  const { lang } = await params;
  const dictionary = await getDictionary(lang);

  return (
    <div className="flex flex-col min-h-screen">
      <Header dictionary={dictionary} lang={lang} />
      <main className="flex-grow pt-48 pb-20 container mx-auto px-4 max-w-4xl">
        <h1 className="text-4xl font-bold text-primary mb-8">{dictionary.legal.privacyPolicy.title}</h1>
        <div className="prose prose-lg dark:prose-invert">
          <p>{dictionary.legal.privacyPolicy.content}</p>
          <h2 className="text-2xl font-bold mt-8">Tractament de dades</h2>
          <p>
            D'acord amb el Reglament General de Protecció de Dades (RGPD), t'informem que les dades personals que ens facilitis seran tractades amb la finalitat de respondre a les teves consultes i prestar els serveis sol·licitats.
          </p>
          <p className="mt-4">
            Tens dret a accedir, rectificar i suprimir les teves dades, així com altres drets detallats a la informació addicional.
          </p>
        </div>
      </main>
      <Footer dictionary={dictionary} lang={lang} />
    </div>
  );
}
