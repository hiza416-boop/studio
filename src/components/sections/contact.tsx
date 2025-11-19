"use client";

import { useFormState, useFormStatus } from 'react-dom';
import { useEffect } from 'react';
import { submitContactForm } from '@/app/actions';
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card';
import { Phone, Mail, MapPin } from 'lucide-react';
import { useToast } from "@/hooks/use-toast";

function SubmitButton() {
  const { pending } = useFormStatus();
  return (
    <Button type="submit" className="w-full" disabled={pending}>
      {pending ? "Enviant..." : "Enviar sol·licitud"}
    </Button>
  );
}

const Contact = () => {
  const [state, formAction] = useFormState(submitContactForm, null);
  const { toast } = useToast();

  useEffect(() => {
    if (state?.success) {
      toast({
        title: "Enviat!",
        description: state.message,
      });
      // Optionally reset the form
      (document.getElementById('contact-form') as HTMLFormElement)?.reset();

    } else if (state?.message && !state.success) {
      toast({
        title: "Error",
        description: state.message,
        variant: 'destructive'
      });
    }
  }, [state, toast]);

  return (
    <section id="contacte" className="py-20 lg:py-28 bg-white dark:bg-card">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-12">
          <h2 className="text-3xl md:text-4xl font-bold text-primary">Contacta amb nosaltres</h2>
          <p className="mt-4 text-lg text-muted-foreground max-w-2xl mx-auto">
            Tens alguna pregunta o necessites un pressupost? Omple el formulari i et respondrem el més aviat possible.
          </p>
        </div>
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 lg:gap-12">
          <div className="lg:col-span-2">
            <Card>
              <CardHeader>
                <CardTitle>Sol·licita un pressupost</CardTitle>
                <CardDescription>Explica'ns què necessites i et farem una oferta a mida.</CardDescription>
              </CardHeader>
              <CardContent>
                <form id="contact-form" action={formAction} className="space-y-4">
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div className="space-y-1">
                      <label htmlFor="name">Nom</label>
                      <Input id="name" name="name" placeholder="El teu nom complet" required />
                      {state?.errors?.name && <p className="text-red-500 text-sm">{state.errors.name[0]}</p>}
                    </div>
                    <div className="space-y-1">
                      <label htmlFor="phone">Telèfon</label>
                      <Input id="phone" name="phone" type="tel" placeholder="El teu telèfon de contacte" required />
                       {state?.errors?.phone && <p className="text-red-500 text-sm">{state.errors.phone[0]}</p>}
                    </div>
                  </div>
                  <div className="space-y-1">
                    <label htmlFor="email">Email</label>
                    <Input id="email" name="email" type="email" placeholder="El teu correu electrònic" required />
                     {state?.errors?.email && <p className="text-red-500 text-sm">{state.errors.email[0]}</p>}
                  </div>
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div className="space-y-1">
                      <label htmlFor="serviceType">Tipus de servei</label>
                      <Select name="serviceType" required>
                        <SelectTrigger id="serviceType">
                          <SelectValue placeholder="Selecciona un servei" />
                        </SelectTrigger>
                        <SelectContent>
                          <SelectItem value="completa">Càrrega Completa</SelectItem>
                          <SelectItem value="fraccionada">Càrrega Fraccionada</SelectItem>
                          <SelectItem value="urgent">Transport Urgent</SelectItem>
                          <SelectItem value="frigorific">Transport Frigorífic</SelectItem>
                          <SelectItem value="adr">Transport ADR</SelectItem>
                          <SelectItem value="logistica">Logística i Emmagatzematge</SelectItem>
                        </SelectContent>
                      </Select>
                       {state?.errors?.serviceType && <p className="text-red-500 text-sm">{state.errors.serviceType[0]}</p>}
                    </div>
                    <div className="space-y-1">
                      <label htmlFor="originDest">Origen - Destí</label>
                      <Input id="originDest" name="originDest" placeholder="Ex: Barcelona - París" required />
                       {state?.errors?.originDest && <p className="text-red-500 text-sm">{state.errors.originDest[0]}</p>}
                    </div>
                  </div>
                  <div className="space-y-1">
                    <label htmlFor="message">Missatge</label>
                    <Textarea id="message" name="message" placeholder="Descriu la teva mercaderia, mides, pes, etc." required />
                     {state?.errors?.message && <p className="text-red-500 text-sm">{state.errors.message[0]}</p>}
                  </div>
                  <div>
                    <SubmitButton />
                  </div>
                </form>
              </CardContent>
            </Card>
          </div>
          <div className="space-y-6">
            <h3 className="text-2xl font-semibold">Altres vies de contacte</h3>
            <div className="space-y-4 text-lg">
              <a href="tel:+34931234567" className="flex items-center gap-3 group">
                <Phone className="h-6 w-6 text-primary group-hover:text-secondary transition-colors" />
                <span className="group-hover:underline">+34 93 123 45 67</span>
              </a>
              <a href="mailto:info@transiberia.cat" className="flex items-center gap-3 group">
                <Mail className="h-6 w-6 text-primary group-hover:text-secondary transition-colors" />
                <span className="group-hover:underline">info@transiberia.cat</span>
              </a>
              <div className="flex items-start gap-3">
                <MapPin className="h-6 w-6 text-primary mt-1 flex-shrink-0" />
                <div>
                  <p>Carrer de la Logística, 123</p>
                  <p className="text-muted-foreground">08040 Barcelona, Espanya</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Contact;
