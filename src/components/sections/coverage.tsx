import Image from 'next/image';
import { PlaceHolderImages } from '@/lib/placeholder-images';
import { CheckCircle } from 'lucide-react';

const coverageAreas = [
  "Península Ibèrica (Espanya i Portugal)",
  "França",
  "Itàlia",
  "Benelux (Bèlgica, Països Baixos, Luxemburg)",
  "Alemanya"
];

const Coverage = () => {
  const mapImage = PlaceHolderImages.find(p => p.id === 'coverage-map');

  return (
    <section id="cobertura" className="py-20 lg:py-28 bg-white dark:bg-card">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-12">
          <h2 className="text-3xl md:text-4xl font-bold text-primary">La Nostra Àrea de Cobertura</h2>
          <p className="mt-4 text-lg text-muted-foreground max-w-3xl mx-auto">
            Connectem la Península Ibèrica amb els principals mercats europeus, oferint una cobertura àmplia i fiable.
          </p>
        </div>
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
          <div className="relative h-80 lg:h-[450px] rounded-lg overflow-hidden shadow-lg">
            {mapImage && (
              <Image
                src={mapImage.imageUrl}
                alt={mapImage.description}
                data-ai-hint={mapImage.imageHint}
                fill
                className="object-contain"
              />
            )}
          </div>
          <div>
            <h3 className="text-2xl font-semibold mb-6">Principals destinacions:</h3>
            <ul className="space-y-4">
              {coverageAreas.map((area, index) => (
                <li key={index} className="flex items-center gap-3">
                  <CheckCircle className="h-6 w-6 text-secondary flex-shrink-0" />
                  <span className="text-lg text-foreground">{area}</span>
                </li>
              ))}
            </ul>
            <p className="mt-6 text-muted-foreground">
              Necessites transportar a una altra destinació? <a href="#contacte" className="text-primary font-semibold hover:underline">Contacta'ns</a> per a solucions personalitzades.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Coverage;
