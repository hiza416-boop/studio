"use client";

import React, { useState } from 'react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card';
import { Progress } from '@/components/ui/progress';
import { Search, Loader2, Warehouse, Truck, CheckCircle, Shield, Rocket, XCircle } from 'lucide-react';
import { cn } from '@/lib/utils';

type Shipment = {
  id: string;
  tracking_code: string;
  Origen: string;
  Destino: string;
  Eta: string;
  Localización: string;
  Status: 'En magatzem' | 'En trànsit Origen' | 'En aduana' | 'En trànsit Destí' | 'Última milla' | 'Lliurat' | 'No entregat';
};

const statusConfig: { [key in Shipment['Status']]: { progress: number; icon: React.ReactElement; labelKey: keyof any } } = {
  'En magatzem': { progress: 10, icon: <Warehouse className="mx-auto mb-1 h-5 w-5" />, labelKey: 'En magatzem' },
  'En trànsit Origen': { progress: 25, icon: <Truck className="mx-auto mb-1 h-5 w-5" />, labelKey: 'En trànsit Origen' },
  'En aduana': { progress: 50, icon: <Shield className="mx-auto mb-1 h-5 w-5" />, labelKey: 'En aduana' },
  'En trànsit Destí': { progress: 75, icon: <Truck className="mx-auto mb-1 h-5 w-5" />, labelKey: 'En trànsit Destí' },
  'Última milla': { progress: 90, icon: <Rocket className="mx-auto mb-1 h-5 w-5" />, labelKey: 'Última milla' },
  'Lliurat': { progress: 100, icon: <CheckCircle className="mx-auto mb-1 h-5 w-5" />, labelKey: 'Lliurat' },
  'No entregat': { progress: 100, icon: <XCircle className="mx-auto mb-1 h-5 w-5 text-red-500" />, labelKey: 'No entregat' },
};

const timelineSteps: Exclude<Shipment['Status'], 'No entregat'>[] = ['En magatzem', 'En trànsit Origen', 'En aduana', 'En trànsit Destí', 'Última milla', 'Lliurat'];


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
      await new Promise(resolve => setTimeout(resolve, 1000));
      
      const response = await fetch(`https://sheetdb.io/api/v1/kr9h1r9umeia4/search?tracking_code=${trackingCode}`);
      
      if (!response.ok) {
        throw new Error('Network response was not ok');
      }

      const data = await response.json();
      
      if (data && data.length > 0) {
        setResult(data[0] as Shipment);
      } else {
        setError(dictionary.errorNotFound);
      }
    } catch (err) {
      setError(dictionary.errorApi);
    } finally {
      setIsLoading(false);
    }
  };

  const currentStatusInfo = result?.Status ? statusConfig[result.Status] : null;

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

        {result && (
          <Card className="max-w-4xl mx-auto shadow-xl animate-fade-in-up">
            <CardHeader>
              <CardTitle>{dictionary.resultsTitle} {result.tracking_code}</CardTitle>
              {currentStatusInfo && (
                <CardDescription>
                  {dictionary.resultsSubtitle} <strong className={cn(result.Status === 'No entregat' && 'text-red-500')}>{dictionary.statuses[currentStatusInfo.labelKey]}</strong>
                </CardDescription>
              )}
            </CardHeader>
            <CardContent>
              <div className="grid grid-cols-2 md:grid-cols-4 gap-6 mb-8 text-sm">
                <div>
                  <p className="font-semibold text-muted-foreground">{dictionary.origin}</p>
                  <p className="text-lg">{result.Origen}</p>
                </div>
                <div>
                  <p className="font-semibold text-muted-foreground">{dictionary.destination}</p>
                  <p className="text-lg">{result.Destino}</p>
                </div>
                <div>
                  <p className="font-semibold text-muted-foreground">{dictionary.eta}</p>
                  <p className="text-lg">{result.Eta}</p>
                </div>
                <div>
                  <p className="font-semibold text-muted-foreground">{dictionary.currentLocation}</p>
                  <p className="text-lg">{result.Localización}</p>
                </div>
              </div>
              
              {currentStatusInfo && (
                <div className="space-y-4">
                    <h3 className="font-semibold">{dictionary.timelineTitle}</h3>
                    <div className="relative pt-2">
                      <Progress value={currentStatusInfo.progress} className={cn(
                          "h-2",
                          result.Status === 'Lliurat' && '[&>div]:bg-green-500',
                          result.Status === 'No entregat' && '[&>div]:bg-red-500',
                      )} />
                      <div className="flex justify-between mt-2 text-xs text-muted-foreground">
                          {timelineSteps.map(step => {
                              const stepInfo = statusConfig[step];
                              const isCompleted = currentStatusInfo.progress >= stepInfo.progress;
                              const isActive = result.Status === step;

                              return (
                                  <div key={step} className={cn(
                                      "flex-1 text-center",
                                      (isCompleted || isActive) && 'font-bold text-primary',
                                      isActive && 'relative',
                                      result.Status === 'Lliurat' && isCompleted && 'text-green-600',
                                  )}>
                                      {React.cloneElement(stepInfo.icon, { className: cn(stepInfo.icon.props.className, (isCompleted || isActive) ? 'text-primary' : 'text-muted-foreground', result.Status === 'Lliurat' && isCompleted && 'text-green-600' )})}
                                      {dictionary.statuses[stepInfo.labelKey]}
                                  </div>
                              )
                          })}
                      </div>
                    </div>
                </div>
              )}
            </CardContent>
          </Card>
        )}
      </div>
    </section>
  );
}