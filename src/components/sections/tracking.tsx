"use client";

import React, { useState } from 'react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card';
import { Progress } from '@/components/ui/progress';
import { Search, Loader2, Warehouse, Truck, CheckCircle } from 'lucide-react';
import { cn } from '@/lib/utils';

type Shipment = {
  id: string;
  tracking_code: string;
  origin: string;
  destination: string;
  eta: string;
  current_location: string;
  status: 'En magatzem' | 'En trànsit' | 'Lliurat';
};

const statusConfig: { [key in Shipment['status']]: { progress: number; color: string; icon: React.ReactElement } } = {
  'En magatzem': { progress: 10, color: 'bg-yellow-500', icon: <Warehouse /> },
  'En trànsit': { progress: 50, color: 'bg-blue-500', icon: <Truck /> },
  'Lliurat': { progress: 100, color: 'bg-green-500', icon: <CheckCircle /> },
};

export default function Tracking({ dictionary }: { dictionary: any }) {
  const [trackingCode, setTrackingCode] = useState('');
  const [result, setResult] = useState<Shipment | null>(null);
  const [error, setError] = useState<string | null>(null);
  const [isLoading, setIsLoading] = useState(false);

  const handleSearch = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!trackingCode) return;

    setIsLoading(true);
    setError(null);
    setResult(null);

    try {
      const response = await fetch(`https://sheetdb.io/api/v1/kr9h1r9umeia4/search?tracking_code=${trackingCode}`);
      if (!response.ok) {
        throw new Error('Network response was not ok');
      }
      const data = await response.json();
      
      if (data.length > 0) {
        setResult(data[0]);
      } else {
        setError(dictionary.errorNotFound);
      }
    } catch (err) {
      setError(dictionary.errorApi);
    } finally {
      setIsLoading(false);
    }
  };

  const currentStatusInfo = result?.status ? statusConfig[result.status] : null;

  return (
    <section id="tracking" className="py-20 lg:py-28 bg-background">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8 max-w-4xl">
        <div className="text-center mb-12">
          <h1 className="text-4xl md:text-5xl font-bold text-primary">{dictionary.title}</h1>
          <p className="mt-4 text-lg text-muted-foreground">{dictionary.subtitle}</p>
        </div>

        <form onSubmit={handleSearch} className="flex gap-2 mb-8 max-w-lg mx-auto">
          <Input
            type="text"
            value={trackingCode}
            onChange={(e) => setTrackingCode(e.target.value)}
            placeholder={dictionary.inputPlaceholder}
            className="flex-grow"
            aria-label={dictionary.inputPlaceholder}
          />
          <Button type="submit" disabled={isLoading || !trackingCode}>
            {isLoading ? <Loader2 className="animate-spin" /> : <Search />}
            <span className="hidden sm:inline ml-2">{dictionary.buttonText}</span>
          </Button>
        </form>

        {isLoading && (
            <div className="flex justify-center">
                <Loader2 className="h-8 w-8 animate-spin text-primary" />
            </div>
        )}

        {error && (
          <div className="text-center text-red-600 dark:text-red-500 font-medium p-4 bg-red-100 dark:bg-red-900/20 rounded-md max-w-lg mx-auto">
            {error}
          </div>
        )}

        {result && currentStatusInfo && (
          <Card className="max-w-4xl mx-auto shadow-xl animate-fade-in-up">
            <CardHeader>
              <CardTitle>{dictionary.resultsTitle} {result.tracking_code}</CardTitle>
              <CardDescription>{dictionary.resultsSubtitle} <strong>{dictionary.statuses[result.status]}</strong></CardDescription>
            </CardHeader>
            <CardContent>
              <div className="grid grid-cols-2 md:grid-cols-4 gap-6 mb-8 text-sm">
                <div>
                  <p className="font-semibold text-muted-foreground">{dictionary.origin}</p>
                  <p className="text-lg">{result.origin}</p>
                </div>
                <div>
                  <p className="font-semibold text-muted-foreground">{dictionary.destination}</p>
                  <p className="text-lg">{result.destination}</p>
                </div>
                <div>
                  <p className="font-semibold text-muted-foreground">{dictionary.eta}</p>
                  <p className="text-lg">{result.eta}</p>
                </div>
                <div>
                  <p className="font-semibold text-muted-foreground">{dictionary.currentLocation}</p>
                  <p className="text-lg">{result.current_location}</p>
                </div>
              </div>

              <div className="space-y-4">
                  <h3 className="font-semibold">{dictionary.timelineTitle}</h3>
                  <div className="relative pt-2">
                    <Progress value={currentStatusInfo.progress} className={cn("h-2")} style={{
                        '--progress-color': currentStatusInfo.progress === 100 ? 'hsl(var(--chart-2))' : 'hsl(var(--primary))'
                    } as React.CSSProperties} />
                    <div className="flex justify-between mt-2 text-xs text-muted-foreground">
                        <div className={cn("flex-1 text-left", currentStatusInfo.progress >= 10 && 'font-bold text-primary')}>
                            <Warehouse className="mx-auto mb-1 h-5 w-5" />
                            {dictionary.statuses['En magatzem']}
                        </div>
                        <div className={cn("flex-1 text-center", currentStatusInfo.progress >= 50 && 'font-bold text-primary')}>
                            <Truck className="mx-auto mb-1 h-5 w-5" />
                            {dictionary.statuses['En trànsit']}
                        </div>
                        <div className={cn("flex-1 text-right", currentStatusInfo.progress === 100 && 'font-bold text-primary')}>
                            <CheckCircle className="mx-auto mb-1 h-5 w-5" />
                            {dictionary.statuses['Lliurat']}
                        </div>
                    </div>
                  </div>
              </div>
            </CardContent>
          </Card>
        )}
      </div>
    </section>
  );
}
