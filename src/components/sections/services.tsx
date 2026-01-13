import { Card, CardHeader, CardTitle, CardContent } from '@/components/ui/card';
import { Box, Boxes, Rocket, Snowflake, ShieldAlert, Warehouse } from 'lucide-react';

const iconMap: { [key: string]: React.ReactElement } = {
  Box: <Box className="h-10 w-10 text-primary" />,
  Boxes: <Boxes className="h-10 w-10 text-primary" />,
  Rocket: <Rocket className="h-10 w-10 text-primary" />,
  Snowflake: <Snowflake className="h-10 w-10 text-primary" />,
  ShieldAlert: <ShieldAlert className="h-10 w-10 text-primary" />,
  Warehouse: <Warehouse className="h-10 w-10 text-primary" />,
};

const Services = ({ dictionary }: { dictionary: any }) => {
  return (
    <section id="serveis" className="py-20 lg:py-28 bg-background">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-12">
          <h2 className="text-3xl md:text-4xl font-bold text-primary">{dictionary.title}</h2>
          <p className="mt-4 text-lg text-muted-foreground max-w-2xl mx-auto">
            {dictionary.subtitle}
          </p>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {dictionary.servicesList.map((service: any, index: number) => (
            <Card key={index} className="text-center shadow-lg hover:shadow-xl hover:-translate-y-2 transition-transform duration-300">
              <CardHeader>
                <div className="mx-auto flex items-center justify-center w-20 h-20 rounded-full bg-blue-100 dark:bg-blue-900/20 mb-4">
                  {iconMap[service.icon]}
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
