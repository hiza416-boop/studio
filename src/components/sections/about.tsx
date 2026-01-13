import Image from 'next/image';
import { PlaceHolderImages } from '@/lib/placeholder-images';

const About = ({ dictionary }: { dictionary: any }) => {
  const aboutImage = PlaceHolderImages.find(p => p.id === 'about-us-office');

  return (
    <section id="sobre-nosaltres" className="py-20 lg:py-28 bg-background">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
          <div>
            <h2 className="text-3xl md:text-4xl font-bold text-primary">{dictionary.title}</h2>
            <p className="mt-4 text-lg text-muted-foreground">
              {dictionary.p1}
            </p>
            <p className="mt-4 text-muted-foreground">
              {dictionary.p2}
            </p>
          </div>
          <div className="relative h-80 lg:h-96 rounded-lg overflow-hidden shadow-xl">
            {aboutImage && (
              <Image
                src={aboutImage.imageUrl}
                alt={aboutImage.description}
                data-ai-hint={aboutImage.imageHint}
                fill
                className="object-cover"
              />
            )}
          </div>
        </div>
      </div>
    </section>
  );
};

export default About;
