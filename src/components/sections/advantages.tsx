import { Award, Truck, MapPin, ShieldCheck, Users, Leaf } from 'lucide-react';

const advantages = [
  {
    icon: <Award className="h-8 w-8" />,
    title: "+20 anys d'experiència",
    description: "Dues dècades en el sector avalen la nostra professionalitat i coneixement del mercat."
  },
  {
    icon: <Truck className="h-8 w-8" />,
    title: "Flota pròpia i moderna",
    description: "Control total sobre els nostres vehicles per garantir la màxima qualitat i disponibilitat."
  },
  {
    icon: <MapPin className="h-8 w-8" />,
    title: "Seguiment GPS 24h",
    description: "Visibilitat completa de la teva mercaderia en temps real, des de l'origen fins a la destinació."
  },
  {
    icon: <ShieldCheck className="h-8 w-8" />,
    title: "Assegurança de mercaderia",
    description: "La teva càrrega està protegida amb una assegurança a tot risc per a la teva total tranquil·litat."
  },
  {
    icon: <Users className="h-8 w-8" />,
    title: "Conductors professionals",
    description: "Un equip de conductors experts i en formació contínua, compromesos amb la seguretat."
  },
  {
    icon: <Leaf className="h-8 w-8" />,
    title: "Compromís mediambiental",
    description: "La nostra flota compleix amb la normativa Euro 6, reduint emissions i cuidant el planeta."
  }
];

const Advantages = () => {
  return (
    <section id="avantatges" className="py-20 lg:py-28 bg-background">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-12">
          <h2 className="text-3xl md:text-4xl font-bold text-primary">Per què escollir-nos?</h2>
          <p className="mt-4 text-lg text-muted-foreground max-w-2xl mx-auto">
            El nostre compromís és oferir-te un servei que superi les teves expectatives.
          </p>
        </div>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-x-8 gap-y-12">
          {advantages.map((advantage, index) => (
            <div key={index} className="flex gap-4">
              <div className="flex-shrink-0 w-12 h-12 flex items-center justify-center rounded-lg bg-primary text-primary-foreground">
                {advantage.icon}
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
