import { Award, Truck, MapPin, ShieldCheck, Users, Leaf } from 'lucide-react';

const iconMap: { [key: string]: React.ReactElement } = {
  Award: <Award className="h-8 w-8" />,
  Truck: <Truck className="h-8 w-8" />,
  MapPin: <MapPin className="h-8 w-8" />,
  ShieldCheck: <ShieldCheck className="h-8 w-8" />,
  Users: <Users className="h-8 w-8" />,
  Leaf: <Leaf className="h-8 w-8" />,
};

const Advantages = ({ dictionary }: { dictionary: any }) => {
  return (
    <section id="avantatges" className="py-20 lg:py-28 bg-background">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-12">
          <h2 className="text-3xl md:text-4xl font-bold text-primary">{dictionary.title}</h2>
          <p className="mt-4 text-lg text-muted-foreground max-w-2xl mx-auto">
            {dictionary.subtitle}
          </p>
        </div>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-x-8 gap-y-12">
          {dictionary.advantagesList.map((advantage: any, index: number) => (
            <div key={index} className="flex gap-4">
              <div className="flex-shrink-0 w-12 h-12 flex items-center justify-center rounded-lg bg-primary text-primary-foreground">
                {iconMap[advantage.icon]}
              </div>
              <div>
                <h3 className="text-lg font-semibold">{advantage.title}</h3>
                <p className="mt-1 text-muted-foreground">{advantage.description}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Advantages;
