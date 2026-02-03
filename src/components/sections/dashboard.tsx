
'use client';

import { useState, useEffect } from 'react';
import { useRouter } from 'next/navigation';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Locale } from '@/i18n-config';
import { Loader2 } from 'lucide-react';

type UserProfile = {
  Nom: string;
};

export default function DashboardClient({ dictionary, lang }: { dictionary: any, lang: Locale }) {
  const [user, setUser] = useState<UserProfile | null>(null);
  const [loading, setLoading] = useState(true);
  const router = useRouter();

  useEffect(() => {
    const userProfileData = localStorage.getItem('userProfile');
    if (userProfileData) {
      try {
        const parsedData = JSON.parse(userProfileData);
        setUser(parsedData);
      } catch (error) {
        console.error("Failed to parse user profile from localStorage", error);
        localStorage.removeItem('userProfile');
        router.push(`/${lang}/login`);
      }
    } else {
      router.push(`/${lang}/login`);
    }
    setLoading(false);
  }, [router, lang]);

  const handleLogout = () => {
    localStorage.removeItem('userProfile');
    window.location.href = `/${lang}`;
  };

  if (loading) {
    return <Loader2 className="h-16 w-16 animate-spin text-primary" />;
  }

  if (!user) {
    return null; // The redirect in useEffect should handle this.
  }

  return (
    <Card className="w-full max-w-lg text-center shadow-xl border-none ring-1 ring-border">
      <CardHeader>
        <CardTitle className="text-3xl font-bold text-primary">
          {dictionary.title} {user.Nom}
        </CardTitle>
      </CardHeader>
      <CardContent className="pt-6">
        <Button onClick={handleLogout} size="lg" variant="destructive" className="w-full sm:w-auto px-12">
          {dictionary.logoutButton}
        </Button>
      </CardContent>
    </Card>
  );
}
