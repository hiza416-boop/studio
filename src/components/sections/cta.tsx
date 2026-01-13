import Link from 'next/link';
import { Button } from '@/components/ui/button';
import Logo from '@/components/logo';
import { Locale } from '@/i18n-config';

const CtaSection = ({ dictionary, lang }: { dictionary: any, lang: Locale }) => {
  return (
    <section className="py-20 lg:py-28 bg-card">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8 text-center">
        <div className="flex justify-center mb-8">
            <Logo size={64} />
        </div>
        <h2 className="text-3xl md:text-4xl font-bold text-primary">{dictionary.title}</h2>
        <p className="mt-4 text-lg text-muted-foreground max-w-2xl mx-auto">
          {dictionary.subtitle}
        </p>
        <div className="mt-8">
          <Button size="lg" asChild>
            <Link href={`/${lang}/contacte`}>{dictionary.button}</Link>
          </Button>
        </div>
      </div>
    </section>
  );
};

export default CtaSection;
