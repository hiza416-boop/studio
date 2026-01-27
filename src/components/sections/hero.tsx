"use client";

import Image from 'next/image';
import Link from 'next/link';
import { Button } from '@/components/ui/button';
import { PlaceHolderImages } from '@/lib/placeholder-images';
import { Locale } from '@/i18n-config';
import { useState, useEffect } from 'react';

const Hero = ({ dictionary, lang }: { dictionary: any, lang: Locale }) => {
  const heroImage = PlaceHolderImages.find(p => p.id === 'hero-truck');
  const [user, setUser] = useState<any | null>(null);

  useEffect(() => {
    const userProfile = localStorage.getItem('userProfile');
    if (userProfile) {
      setUser(JSON.parse(userProfile));
    }
  }, []);

  return (
    <section id="inici" className="relative h-screen min-h-[600px] w-full flex items-center justify-center text-center text-white">
      {heroImage && (
        <Image
          src={heroImage.imageUrl}
          alt={heroImage.description}
          data-ai-hint={heroImage.imageHint}
          fill
          priority
          className="object-cover"
        />
      )}
      <div className="absolute inset-0 bg-primary/70"></div>
      <div className="relative z-10 p-4 max-w-4xl mx-auto">
        {user ? (
           <h1 className="text-4xl md:text-6xl font-extrabold tracking-tight leading-tight mb-4 animate-fade-in-down">
            {dictionary.welcomeMessage}, {user.Nom}!
          </h1>
        ) : (
          <h1 className="text-4xl md:text-6xl font-extrabold tracking-tight leading-tight mb-4 animate-fade-in-down">
            {dictionary.h1}
          </h1>
        )}
        <p className="text-lg md:text-xl text-primary-foreground/80 mb-8 max-w-2xl mx-auto">
          {dictionary.p}
        </p>
        <div className="flex flex-col sm:flex-row gap-4 justify-center">
          <Button size="lg" asChild className="bg-secondary hover:bg-secondary/90 text-secondary-foreground">
            <Link href={`/${lang}/contacte`}>{dictionary.button1}</Link>
          </Button>
          <Button size="lg" variant="outline" asChild className="bg-transparent border-white text-white hover:bg-white hover:text-primary">
            <Link href={`/${lang}/serveis`}>{dictionary.button2}</Link>
          </Button>
        </div>
      </div>
    </section>
  );
};

export default Hero;
