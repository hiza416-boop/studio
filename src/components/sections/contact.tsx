"use client";

import { useActionState, useEffect } from 'react';
import { useFormStatus } from 'react-dom';
import { submitContactForm } from '@/app/actions';
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card';
import { Phone, Mail, MapPin } from 'lucide-react';
import { useToast } from "@/hooks/use-toast";

function SubmitButton({ dictionary }: { dictionary: any }) {
  const { pending } = useFormStatus();
  return (
    <Button type="submit" className="w-full" disabled={pending}>
      {pending ? dictionary.submitting : dictionary.submit}
    </Button>
  );
}

const Contact = ({ dictionary }: { dictionary: any }) => {
  const [state, formAction] = useActionState(submitContactForm, null);
  const { toast } = useToast();
  const t = dictionary;

  useEffect(() => {
    if (state?.success) {
      toast({
        title: t.form.toast.success.title,
        description: state.message,
      });
      // Optionally reset the form
      (document.getElementById('contact-form') as HTMLFormElement)?.reset();

    } else if (state?.message && !state.success) {
      toast({
        title: t.form.toast.error.title,
        description: state.message,
        variant: 'destructive'
      });
    }
  }, [state, toast, t]);

  return (
    <section id="contacte" className="py-20 lg:py-28 bg-white dark:bg-card">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-12">
          <h2 className="text-3xl md:text-4xl font-bold text-primary">{t.title}</h2>
          <p className="mt-4 text-lg text-muted-foreground max-w-2xl mx-auto">
            {t.subtitle}
          </p>
        </div>
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 lg:gap-12">
          <div className="lg:col-span-2">
            <Card>
              <CardHeader>
                <CardTitle>{t.form.title}</CardTitle>
                <CardDescription>{t.form.description}</CardDescription>
              </CardHeader>
              <CardContent>
                <form id="contact-form" action={formAction} className="space-y-4">
                  <input type="hidden" name="lang" value={t.lang} />
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div className="space-y-1">
                      <label htmlFor="name">{t.form.fields.name.label}</label>
                      <Input id="name" name="name" placeholder={t.form.fields.name.placeholder} required />
                      {state?.errors?.name && <p className="text-red-500 text-sm">{state.errors.name[0]}</p>}
                    </div>
                    <div className="space-y-1">
                      <label htmlFor="phone">{t.form.fields.phone.label}</label>
                      <Input id="phone" name="phone" type="tel" placeholder={t.form.fields.phone.placeholder} required />
                       {state?.errors?.phone && <p className="text-red-500 text-sm">{state.errors.phone[0]}</p>}
                    </div>
                  </div>
                  <div className="space-y-1">
                    <label htmlFor="email">{t.form.fields.email.label}</label>
                    <Input id="email" name="email" type="email" placeholder={t.form.fields.email.placeholder} required />
                     {state?.errors?.email && <p className="text-red-500 text-sm">{state.errors.email[0]}</p>}
                  </div>
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div className="space-y-1">
                      <label htmlFor="serviceType">{t.form.fields.serviceType.label}</label>
                      <Select name="serviceType" required>
                        <SelectTrigger id="serviceType">
                          <SelectValue placeholder={t.form.fields.serviceType.placeholder} />
                        </SelectTrigger>
                        <SelectContent>
                          {t.form.fields.serviceType.options.map((option: any) => (
                            <SelectItem key={option.value} value={option.value}>{option.label}</SelectItem>
                          ))}
                        </SelectContent>
                      </Select>
                       {state?.errors?.serviceType && <p className="text-red-500 text-sm">{state.errors.serviceType[0]}</p>}
                    </div>
                    <div className="space-y-1">
                      <label htmlFor="originDest">{t.form.fields.originDest.label}</label>
                      <Input id="originDest" name="originDest" placeholder={t.form.fields.originDest.placeholder} required />
                       {state?.errors?.originDest && <p className="text-red-500 text-sm">{state.errors.originDest[0]}</p>}
                    </div>
                  </div>
                  <div className="space-y-1">
                    <label htmlFor="message">{t.form.fields.message.label}</label>
                    <Textarea id="message" name="message" placeholder={t.form.fields.message.placeholder} required />
                     {state?.errors?.message && <p className="text-red-500 text-sm">{state.errors.message[0]}</p>}
                  </div>
                  <div>
                    <SubmitButton dictionary={t.form.submitButton} />
                  </div>
                </form>
              </CardContent>
            </Card>
          </div>
          <div className="space-y-6">
            <h3 className="text-2xl font-semibold">{t.otherContact.title}</h3>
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
                  <p>{t.otherContact.address.line1}</p>
                  <p className="text-muted-foreground">{t.otherContact.address.line2}</p>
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
