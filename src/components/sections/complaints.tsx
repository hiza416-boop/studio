
"use client";

import React, { useState } from 'react';
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card';
import { Label } from '@/components/ui/label';
import { useToast } from '@/hooks/use-toast';
import { Loader2, Send } from 'lucide-react';

export default function ComplaintsForm({ dictionary }: { dictionary: any }) {
  const [loading, setLoading] = useState(false);
  const { toast } = useToast();
  const t = dictionary.complaints;

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setLoading(true);

    const formData = new FormData(e.currentTarget);
    
    try {
      const response = await fetch("https://formspree.io/f/xgvgylgv", {
        method: "POST",
        body: formData,
        headers: {
          'Accept': 'application/json'
        }
      });

      if (response.ok) {
        toast({
          title: t.form.success,
          variant: "default",
        });
        (e.target as HTMLFormElement).reset();
      } else {
        throw new Error();
      }
    } catch (error) {
      toast({
        title: t.form.error,
        variant: "destructive",
      });
    } finally {
      setLoading(false);
    }
  };

  return (
    <section className="py-20 lg:py-28 bg-background">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8 max-w-3xl">
        <div className="text-center mb-12">
          <h1 className="text-4xl font-bold text-primary tracking-tight mb-4">{t.title}</h1>
          <p className="text-lg text-muted-foreground">
            {t.subtitle}
          </p>
        </div>

        <Card className="shadow-2xl border-none ring-1 ring-border">
          <CardHeader className="bg-primary/5">
            <CardTitle className="text-primary">{t.form.title}</CardTitle>
          </CardHeader>
          <CardContent className="pt-6">
            <form onSubmit={handleSubmit} className="space-y-6">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div className="space-y-2">
                  <Label htmlFor="name">{t.form.fields.name}</Label>
                  <Input 
                    id="name" 
                    name="name" 
                    placeholder={t.form.fields.placeholderName} 
                    required 
                  />
                </div>
                <div className="space-y-2">
                  <Label htmlFor="email">{t.form.fields.email}</Label>
                  <Input 
                    id="email" 
                    name="email" 
                    type="email" 
                    placeholder={t.form.fields.placeholderEmail} 
                    required 
                  />
                </div>
              </div>

              <div className="space-y-2">
                <Label htmlFor="type">{t.form.fields.type}</Label>
                <Select name="type" required>
                  <SelectTrigger id="type">
                    <SelectValue placeholder={t.form.fields.type} />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="complaint">{t.form.fields.types.complaint}</SelectItem>
                    <SelectItem value="suggestion">{t.form.fields.types.suggestion}</SelectItem>
                    <SelectItem value="other">{t.form.fields.types.other}</SelectItem>
                  </SelectContent>
                </Select>
              </div>

              <div className="space-y-2">
                <Label htmlFor="message">{t.form.fields.message}</Label>
                <Textarea 
                  id="message" 
                  name="message" 
                  placeholder={t.form.fields.placeholderMessage} 
                  className="min-h-[150px]" 
                  required 
                />
              </div>

              <Button type="submit" className="w-full h-12 text-lg shadow-lg" disabled={loading}>
                {loading ? (
                  <Loader2 className="mr-2 h-5 w-5 animate-spin" />
                ) : (
                  <Send className="mr-2 h-5 w-5" />
                )}
                {loading ? dictionary.contact.form.submitButton.submitting : t.form.submit}
              </Button>
            </form>
          </CardContent>
        </Card>
      </div>
    </section>
  );
}
