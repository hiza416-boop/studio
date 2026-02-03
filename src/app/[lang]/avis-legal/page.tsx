
import Header from '@/components/layout/header';
import Footer from '@/components/layout/footer';
import { getDictionary } from '@/lib/dictionaries';
import { Locale } from '@/i18n-config';

export default async function LegalNoticePage({ params }: { params: Promise<{ lang: Locale }> }) {
  const { lang } = await params;
  const dictionary = await getDictionary(lang);

  return (
    <div className="flex flex-col min-h-screen">
      <Header dictionary={dictionary} lang={lang} />
      <main className="flex-grow pt-48 pb-20 container mx-auto px-4 max-w-4xl">
        <h1 className="text-4xl font-bold text-primary mb-8">{dictionary.legal.legalNotice.title}</h1>
        <div className="prose prose-lg dark:prose-invert">
          <p>{dictionary.legal.legalNotice.content}</p>
          <p className="mt-4">
            Aquest lloc web és propietat de TRANSIBÈRIA LOGISTICS, SL, amb domicili a Carrer de la Logística, 123, 08040 Barcelona, i NIF B12345678.
          </p>
          <h2 className="text-2xl font-bold mt-8">Condicions d'ús</h2>
          <p>
            L'accés i ús d'aquest lloc web atribueix la condició d'usuari i implica l'acceptació plena i sense reserves de totes i cadascuna de les disposicions incloses en aquest Avís Legal.
          </p>
        </div>
      </main>
      <Footer dictionary={dictionary} lang={lang} />
    </div>
  );
}
