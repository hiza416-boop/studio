import { Card, CardHeader, CardTitle, CardContent } from '@/components/ui/card';
import { Box, Boxes, Rocket, Snowflake, ShieldAlert, Warehouse } from 'lucide-react';

const services = [
  {
    icon: <Box className="h-10 w-10 text-primary" />,
    title: "Càrrega Completa (FTL)",
    description: "Transport exclusiu per a la teva mercaderia, optimitzant temps i seguretat."
  },
  {
    icon: <Boxes className="h-10 w-10 text-primary" />,
    title: "Càrrega Fraccionada (LTL)",
    description: "Solucions de grupaje flexibles i econòmiques per a enviaments més petits."
  },
  {
    icon: <Rocket className="h-10 w-10 text-primary" />,
    title: "Transport Urgent / Express",
    description: "Lliuraments ràpids i puntuals per a les teves necessitats més urgents, 24/7."
  },
  {
    icon: <Snowflake className="h-10 w-10 text-primary" />,
    title: "Transport Frigorífic",
    description: "Cadena de fred garantida per a productes peribles i sensibles a la temperatura."
  },
  {
    icon: <ShieldAlert className="h-10 w-10 text-primary" />,
    title: "Transport ADR",
    description: "Manipulació i transport segur de mercaderies perilloses amb personal qualificat."
  },
  {
    icon: <Warehouse className="h-10 w-10 text-primary" />,
    title: "Logística i Emmagatzematge",
    description: "Serveis integrals de logística, gestió d'estocs i emmagatzematge segur."
  }
];

const Services = () => {
  return (
    <section id="serveis" className="py-20 lg:py-28 bg-background">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-12">
          <h2 className="text-3xl md:text-4xl font-bold text-primary">Els Nostres Serveis</h2>
          <p className="mt-4 text-lg text-muted-foreground max-w-2xl mx-auto">
            Oferim una gamma completa de solucions de transport per satisfer totes les teves necessitats logístiques.
          </p>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {services.map((service, index) => (
            <Card key={index} className="text-center shadow-lg hover:shadow-xl hover:-translate-y-2 transition-transform duration-300">
              <CardHeader>
                <div className="mx-auto flex items-center justify-center w-20 h-20 rounded-full bg-blue-100 dark:bg-blue-900/20 mb-4">
                  {service.icon}
                </div>
                <CardTitle className="text-xl font-semibold">{service.title}</CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-muted-foreground">{service.description}</p>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Services;
