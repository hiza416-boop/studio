"use client";

import React, { useState } from 'react';
import { useRouter } from 'next/navigation';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card';
import { Label } from '@/components/ui/label';
import { useToast } from '@/hooks/use-toast';
import { Loader2 } from 'lucide-react';
import { Locale } from '@/i18n-config';

export default function LoginForm({ dictionary, lang }: { dictionary: any, lang: Locale }) {
  const [user, setUser] = useState('');
  const [password, setPassword] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const { toast } = useToast();
  const router = useRouter();

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsLoading(true);
    setError(null);

    try {
      const response = await fetch(`https://sheetdb.io/api/v1/kr9h1r9umeia4/search?Usuari=${encodeURIComponent(user)}&Contrasenya=${encodeURIComponent(password)}&sheet=usuaris`);
      
      if (!response.ok) {
        setError(dictionary.errors.invalidCredentials);
      } else {
        const data = await response.json();

        if (data && data.length > 0) {
          // User found
          localStorage.setItem('userProfile', JSON.stringify(data[0]));
          toast({
            title: dictionary.success.title,
            description: dictionary.success.description,
          });
          // Redirect to dashboard page on successful login
          window.location.href = `/${lang}/dashboard`;
        } else {
          // User not found or wrong password
          setError(dictionary.errors.invalidCredentials);
        }
      }
    } catch (err) {
      console.error(err);
      setError(dictionary.errors.apiError);
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <Card className="w-full max-w-md mx-auto shadow-xl">
      <CardHeader className="text-center">
        <CardTitle className="text-3xl font-bold text-primary">{dictionary.title}</CardTitle>
        <CardDescription>{dictionary.subtitle}</CardDescription>
      </CardHeader>
      <CardContent>
        <form onSubmit={handleSubmit} className="space-y-6">
          <div className="space-y-2">
            <Label htmlFor="user">{dictionary.form.user.label}</Label>
            <Input
              id="user"
              type="text"
              placeholder={dictionary.form.user.placeholder}
              value={user}
              onChange={(e) => setUser(e.target.value)}
              required
            />
          </div>
          <div className="space-y-2">
            <Label htmlFor="password">{dictionary.form.password.label}</Label>
            <Input
              id="password"
              type="password"
              placeholder={dictionary.form.password.placeholder}
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              required
            />
          </div>
          {error && <p className="text-sm font-medium text-destructive">{error}</p>}
          <Button type="submit" className="w-full" disabled={isLoading}>
            {isLoading ? (
              <>
                <Loader2 className="mr-2 h-4 w-4 animate-spin" />
                {dictionary.form.loading}
              </>
            ) : (
              dictionary.form.submit
            )}
          </Button>
        </form>
      </CardContent>
    </Card>
  );
}

    