'use client';

import { useState, useEffect } from 'react';
import { useRouter } from 'next/navigation';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import Link from 'next/link';
import { Locale } from '@/i18n-config';
import { Loader2, User, Building, Briefcase } from 'lucide-react';

type UserProfile = {
  Nom: string;
  Empresa: string;
  Rol: string;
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

  if (loading) {
    return <Loader2 className="h-16 w-16 animate-spin text-primary" />;
  }

  if (!user) {
    return (
      <Card className="w-full max-w-lg">
        <CardHeader>
          <CardTitle>{dictionary.noProfile}</CardTitle>
        </CardHeader>
        <CardContent>
          <Button asChild>
            <Link href={`/${lang}/login`}>{dictionary.backToLogin}</Link>
          </Button>
        </CardContent>
      </Card>
    );
  }

  return (
    <Card className="w-full max-w-2xl shadow-xl">
      <CardHeader>
        <CardTitle className="text-3xl font-bold text-primary">{dictionary.title}</CardTitle>
        <CardDescription>{dictionary.welcome} {user.Nom}.</CardDescription>
      </CardHeader>
      <CardContent className="space-y-6">
        <div className="space-y-4">
            <h3 className="text-xl font-semibold">{dictionary.profileInfo}</h3>
            <div className="flex items-center gap-4 p-4 border rounded-lg">
                <User className="h-6 w-6 text-muted-foreground" />
                <div>
                    <p className="text-sm text-muted-foreground">{dictionary.nameLabel}</p>
                    <p className="font-medium">{user.Nom}</p>
                </div>
            </div>
             <div className="flex items-center gap-4 p-4 border rounded-lg">
                <Building className="h-6 w-6 text-muted-foreground" />
                <div>
                    <p className="text-sm text-muted-foreground">{dictionary.companyLabel}</p>
                    <p className="font-medium">{user.Empresa}</p>
                </div>
            </div>
            <div className="flex items-center gap-4 p-4 border rounded-lg">
                <Briefcase className="h-6 w-6 text-muted-foreground" />
                <div>
                    <p className="text-sm text-muted-foreground">{dictionary.roleLabel}</p>
                    <p className="font-medium capitalize">{user.Rol}</p>
                </div>
            </div>
        </div>
        <Button asChild className="w-full">
          <Link href={`/${lang}/seguiment`}>{dictionary.viewTracking}</Link>
        </Button>
      </CardContent>
    </Card>
  );
}

    