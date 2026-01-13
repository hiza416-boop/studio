"use client";

import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card';
import { Phone, Mail, MapPin } from 'lucide-react';

const Contact = ({ dictionary }: { dictionary: any }) => {
  const t = dictionary;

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
                <form action="https://formspree.io/f/xgvgylgv" method="POST" className="space-y-4">
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div className="space-y-1">
                      <label htmlFor="name">{t.form.fields.name.label}</label>
                      <Input id="name" name="name" placeholder={t.form.fields.name.placeholder} required />
                    </div>
                    <div className="space-y-1">
                      <label htmlFor="phone">{t.form.fields.phone.label}</label>
                      <Input id="phone" name="phone" type="tel" placeholder={t.form.fields.phone.placeholder} required />
                    </div>
                  </div>
                  <div className="space-y-1">
                    <label htmlFor="email">{t.form.fields.email.label}</label>
                    <Input id="email" name="email" type="email" placeholder={t.form.fields.email.placeholder} required />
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
                    </div>
                    <div className="space-y-1">
                      <label htmlFor="originDest">{t.form.fields.originDest.label}</label>
                      <Input id="originDest" name="originDest" placeholder={t.form.fields.originDest.placeholder} required />
                    </div>
                  </div>
                  <div className="space-y-1">
                    <label htmlFor="message">{t.form.fields.message.label}</label>
                    <Textarea id="message" name="message" placeholder={t.form.fields.message.placeholder} required />
                  </div>
                  <div>
                    <Button type="submit" className="w-full">
                      {t.form.submitButton.submit}
                    </Button>
                  </div>
                </form>
              </CardContent>
            </Card>
          </div>
          <div className="space-y-6">
            <h3 className="text-2xl font-semibold">{t.otherContact.title}</h3>
            <div className="space-y-4 text-lg">
              <a href={t.otherContact.phone.href} className="flex items-center gap-3 group">
                <Phone className="h-6 w-6 text-primary group-hover:text-secondary transition-colors" />
                <span className="group-hover:underline">{t.otherContact.phone.text}</span>
              </a>
              <a href={t.otherContact.email.href} className="flex items-center gap-3 group">
                <Mail className="h-6 w-6 text-primary group-hover:text-secondary transition-colors" />
                <span className="group-hover:underline">{t.otherContact.email.text}</span>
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
