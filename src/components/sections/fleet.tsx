import Image from 'next/image';
import { Card, CardContent } from '@/components/ui/card';
import { PlaceHolderImages } from '@/lib/placeholder-images';

const fleetData = [
  {
    id: 'fleet-tautliner',
    title: "Camions Tautliner",
    description: "8 unitats. Versàtils i perfectes per a càrrega general, paletitzada o a granel.",
  },
  {
    id: 'fleet-frigo',
    title: "Frigorífics",
    description: "5 unitats. Equipats amb tecnologia de control de temperatura per a mercaderies sensibles.",
  },
  {
    id: 'fleet-gondola',
    title: "Góndoles",
    description: "3 unitats. Ideals per a transport especial de maquinària pesant i càrregues voluminoses.",
  },
  {
    id: 'fleet-light',
    title: "Vehicles Lleugers",
    description: "4 unitats. Per a transport urgent i distribució capil·lar de menys de 3.500 kg.",
  },
];

const Fleet = () => {
  return (
    <section id="flota" className="py-20 lg:py-28 bg-white dark:bg-card">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-12">
          <h2 className="text-3xl md:text-4xl font-bold text-primary">La Nostra Flota</h2>
          <p className="mt-4 text-lg text-muted-foreground max-w-2xl mx-auto">
            Disposem d'una flota moderna i diversa per adaptar-nos a qualsevol tipus de mercaderia.
          </p>
        </div>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
          {fleetData.map((vehicle) => {
            const vehicleImage = PlaceHolderImages.find(p => p.id === vehicle.id);
            return (
              <Card key={vehicle.id} className="overflow-hidden group">
                <div className="relative h-48">
                  {vehicleImage && (
                    <Image
                      src={vehicleImage.imageUrl}
                      alt={vehicleImage.description}
                      data-ai-hint={vehicleImage.imageHint}
                      fill
                      className="object-cover group-hover:scale-105 transition-transform duration-300"
                    />
                  )}
                </div>
                <CardContent className="p-6">
                  <h3 className="text-xl font-semibold mb-2">{vehicle.title}</h3>
                  <p className="text-muted-foreground text-sm">{vehicle.description}</p>
                </CardContent>
              </Card>
            );
          })}
        </div>
      </div>
    </section>
  );
};

export default Fleet;
