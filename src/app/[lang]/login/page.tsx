
import Header from '@/components/layout/header';
import Footer from '@/components/layout/footer';
import LoginForm from '@/components/sections/login-form';
import { getDictionary } from '@/lib/dictionaries';
import { Locale } from '@/i18n-config';

export default async function LoginPage({ params }: { params: Promise<{ lang: Locale }> }) {
  const { lang } = await params;
  const dictionary = await getDictionary(lang);

  return (
    <div className="flex flex-col min-h-screen">
      <Header dictionary={dictionary} lang={lang} />
      <main className="flex-grow pt-32 flex items-center justify-center bg-background px-4">
        <LoginForm dictionary={dictionary.login} lang={lang} />
      </main>
      <Footer dictionary={dictionary.footer} lang={lang} />
    </div>
  );
}
