
import Header from '@/components/layout/header';
import Footer from '@/components/layout/footer';
import { getDictionary } from '@/lib/dictionaries';
import { Locale } from '@/i18n-config';

export default async function CookiesPage({ params }: { params: Promise<{ lang: Locale }> }) {
  const { lang } = await params;
  const dictionary = await getDictionary(lang);

  // Fallback safe access for dictionary content
  const cookiePolicy = dictionary?.legal?.cookiePolicy ?? { title: 'Política de Cookies', content: '' };

  return (
    <div className="flex flex-col min-h-screen">
      <Header dictionary={dictionary} lang={lang} />
      <main className="flex-grow pt-48 pb-20 container mx-auto px-4 max-w-4xl">
        <h1 className="text-4xl font-bold text-primary mb-8">{cookiePolicy.title}</h1>
        <div className="prose prose-lg dark:prose-invert">
          <p>{cookiePolicy.content}</p>
          <h2 className="text-2xl font-bold mt-8">Què són les cookies?</h2>
          <p>
            Una cookie és un fitxer que es descarrega al seu ordinador en accedir a determinades pàgines web. Les cookies permeten a una pàgina web, entre altres coses, emmagatzemar i recuperar informació sobre els hàbits de navegació d'un usuari.
          </p>
          <h2 className="text-2xl font-bold mt-8">Cookies utilitzades</h2>
          <p>
            Aquest lloc web utilitza exclusivament cookies tècniques i de personalització necessàries per al funcionament de la web i la selecció d'idioma. No utilitzem cookies publicitàries de tercers.
          </p>
        </div>
      </main>
      <Footer dictionary={dictionary?.footer} lang={lang} />
    </div>
  );
}
