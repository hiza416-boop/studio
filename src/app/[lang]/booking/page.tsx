
'use client';

import React, { useState, useEffect } from 'react';
import { useParams, useRouter } from 'next/navigation';
import Header from '@/components/layout/header';
import Footer from '@/components/layout/footer';
import { getDictionary } from '@/lib/dictionaries';
import { Locale } from '@/i18n-config';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Textarea } from '@/components/ui/textarea';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card';
import { Label } from '@/components/ui/label';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { useToast } from '@/hooks/use-toast';
import { Loader2, Package, Clock, CheckCircle2, XCircle, PlusCircle } from 'lucide-react';
import { Badge } from '@/components/ui/badge';
import { cn } from '@/lib/utils';

// --- Interfaces ---
interface BookingRequest {
  id: string;
  data: string;
  usuari: string;
  estat: string;
  detalls: string;
}

interface UserProfile {
  Usuari: string;
  Nom: string;
  Rol: string;
}

export default function BookingPage() {
  const params = useParams();
  const lang = params.lang as Locale;
  const router = useRouter();
  const { toast } = useToast();

  const [dictionary, setDictionary] = useState<any>(null);
  const [currentUser, setCurrentUser] = useState<UserProfile | null>(null);
  const [requests, setRequests] = useState<BookingRequest[]>([]);
  const [loading, setLoading] = useState(true);
  const [submitting, setSubmitting] = useState(false);

  // Form State
  const [service, setService] = useState('');
  const [origin, setOrigin] = useState('');
  const [destination, setDestination] = useState('');
  const [load, setLoad] = useState('');

  // --- Initialization ---
  useEffect(() => {
    async function init() {
      const dict = await getDictionary(lang);
      setDictionary(dict);

      const profileData = localStorage.getItem('userProfile');
      if (!profileData) {
        router.push(`/${lang}/login`);
        return;
      }

      const user = JSON.parse(profileData) as UserProfile;
      setCurrentUser(user);
      fetchHistory(user.Usuari);
    }
    init();
  }, [lang, router]);

  const fetchHistory = async (username: string) => {
    try {
      setLoading(true);
      const res = await fetch(`https://sheetdb.io/api/v1/kr9h1r9umeia4?sheet=solicituds`);
      const data = await res.json();
      
      // Filter by current user
      const filtered = data.filter((req: BookingRequest) => req.usuari === username);
      // Sort by date descending (assuming format dd/mm/yyyy, simplified here)
      setRequests(filtered.reverse());
    } catch (error) {
      console.error("Error fetching history:", error);
    } finally {
      setLoading(false);
    }
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!currentUser) return;

    setSubmitting(true);

    const bookingId = `BK-${Math.floor(1000 + Math.random() * 9000)}`;
    const today = new Date().toLocaleDateString('ca-ES');
    
    // Concatenate details
    const concatenatedDetails = `Servei: ${service} | Origen: ${origin} | Destí: ${destination} | Càrrega: ${load}`;

    const newRequest = {
      id: bookingId,
      data: today,
      usuari: currentUser.Usuari,
      estat: 'Pendent',
      detalls: concatenatedDetails
    };

    try {
      const res = await fetch(`https://sheetdb.io/api/v1/kr9h1r9umeia4?sheet=solicituds`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ data: [newRequest] })
      });

      if (res.ok) {
        toast({
          title: dictionary.booking.success,
          description: `ID: ${bookingId}`,
        });
        
        // Reset form
        setService('');
        setOrigin('');
        setDestination('');
        setLoad('');
        
        // Refresh history
        fetchHistory(currentUser.Usuari);
      } else {
        throw new Error("Failed to post");
      }
    } catch (error) {
      toast({
        variant: "destructive",
        title: dictionary.booking.error,
      });
    } finally {
      setSubmitting(false);
    }
  };

  const StatusBadge = ({ estat }: { estat: string }) => {
    const isPending = estat.toLowerCase().includes('pendent') || estat.toLowerCase().includes('pendiente');
    const isApproved = estat.toLowerCase().includes('aprovat') || estat.toLowerCase().includes('aprobado');
    
    return (
      <Badge 
        className={cn(
          "px-3 py-1 text-xs font-bold uppercase tracking-wider border-none text-white",
          isPending && "bg-amber-500 hover:bg-amber-600",
          isApproved && "bg-green-500 hover:bg-green-600",
          (!isPending && !isApproved) && "bg-destructive"
        )}
      >
        {isPending && <Clock className="w-3 h-3 mr-1" />}
        {isApproved && <CheckCircle2 className="w-3 h-3 mr-1" />}
        {!isPending && !isApproved && <XCircle className="w-3 h-3 mr-1" />}
        {estat}
      </Badge>
    );
  };

  if (!dictionary || !currentUser) {
    return (
      <div className="flex h-screen items-center justify-center">
        <Loader2 className="h-12 w-12 animate-spin text-primary" />
      </div>
    );
  }

  return (
    <div className="flex flex-col min-h-screen bg-background">
      <Header dictionary={dictionary} lang={lang} />

      <main className="flex-grow pt-40 pb-20 container mx-auto px-4 max-w-6xl">
        <div className="mb-12 text-center">
          <h1 className="text-4xl font-black text-primary tracking-tighter mb-2">
            {dictionary.booking.title}
          </h1>
          <p className="text-muted-foreground text-lg">
            {dictionary.booking.subtitle}
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-12">
          {/* Form Section */}
          <div className="lg:col-span-1">
            <Card className="shadow-xl border-none ring-1 ring-border sticky top-32">
              <CardHeader className="bg-primary/5">
                <CardTitle className="flex items-center gap-2 text-primary">
                  <PlusCircle className="h-5 w-5" />
                  {dictionary.booking.formTitle}
                </CardTitle>
                <CardDescription>{dictionary.booking.formSubtitle}</CardDescription>
              </CardHeader>
              <CardContent className="pt-6">
                <form onSubmit={handleSubmit} className="space-y-4">
                  <div className="space-y-2">
                    <Label>{dictionary.booking.fields.service}</Label>
                    <Select onValueChange={setService} value={service} required>
                      <SelectTrigger>
                        <SelectValue placeholder={dictionary.booking.fields.placeholderService} />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value={dictionary.booking.services.maritim}>{dictionary.booking.services.maritim}</SelectItem>
                        <SelectItem value={dictionary.booking.services.aeri}>{dictionary.booking.services.aeri}</SelectItem>
                        <SelectItem value={dictionary.booking.services.terrestre}>{dictionary.booking.services.terrestre}</SelectItem>
                        <SelectItem value={dictionary.booking.services.magatzem}>{dictionary.booking.services.magatzem}</SelectItem>
                      </SelectContent>
                    </Select>
                  </div>

                  <div className="grid grid-cols-2 gap-4">
                    <div className="space-y-2">
                      <Label htmlFor="origin">{dictionary.booking.fields.origin}</Label>
                      <Input 
                        id="origin" 
                        value={origin} 
                        onChange={(e) => setOrigin(e.target.value)} 
                        placeholder={dictionary.booking.fields.placeholderOrigin} 
                        required 
                      />
                    </div>
                    <div className="space-y-2">
                      <Label htmlFor="dest">{dictionary.booking.fields.destination}</Label>
                      <Input 
                        id="dest" 
                        value={destination} 
                        onChange={(e) => setDestination(e.target.value)} 
                        placeholder={dictionary.booking.fields.placeholderDest} 
                        required 
                      />
                    </div>
                  </div>

                  <div className="space-y-2">
                    <Label htmlFor="load">{dictionary.booking.fields.load}</Label>
                    <Textarea 
                      id="load" 
                      value={load} 
                      onChange={(e) => setLoad(e.target.value)} 
                      placeholder={dictionary.booking.fields.placeholderLoad} 
                      className="min-h-[100px]"
                      required 
                    />
                  </div>

                  <Button type="submit" className="w-full bg-primary hover:bg-primary/90 shadow-lg mt-4" disabled={submitting}>
                    {submitting ? <Loader2 className="animate-spin mr-2" /> : <Package className="mr-2 h-4 w-4" />}
                    {submitting ? dictionary.booking.loading : dictionary.booking.submit}
                  </Button>
                </form>
              </CardContent>
            </Card>
          </div>

          {/* History Section */}
          <div className="lg:col-span-2 space-y-6">
            <div className="flex items-center justify-between border-b pb-4">
              <h2 className="text-2xl font-bold text-primary flex items-center gap-2">
                <Clock className="h-6 w-6" />
                {dictionary.booking.historyTitle}
              </h2>
              <Badge variant="outline" className="font-mono">{requests.length} total</Badge>
            </div>

            {loading ? (
              <div className="flex flex-col items-center justify-center py-20 opacity-50">
                <Loader2 className="h-12 w-12 animate-spin text-primary mb-4" />
                <p>Actualitzant històric...</p>
              </div>
            ) : requests.length === 0 ? (
              <div className="text-center py-20 bg-primary/5 rounded-3xl border border-dashed">
                <Package className="h-16 w-16 mx-auto text-muted-foreground/20 mb-4" />
                <p className="text-muted-foreground italic">Encara no has realitzat cap sol·licitud.</p>
              </div>
            ) : (
              <div className="grid gap-4">
                {requests.map((req) => (
                  <Card key={req.id} className="group hover:shadow-md transition-all border-none ring-1 ring-border overflow-hidden">
                    <CardContent className="p-0">
                      <div className="flex flex-col md:flex-row items-stretch">
                        <div className="w-full md:w-48 bg-primary/5 p-6 flex flex-col justify-center items-center text-center border-b md:border-b-0 md:border-r border-border">
                          <span className="text-xs font-bold text-muted-foreground uppercase tracking-widest mb-1">ID Reserva</span>
                          <span className="text-xl font-black text-primary">{req.id}</span>
                          <span className="text-xs text-muted-foreground mt-2">{req.data}</span>
                        </div>
                        <div className="flex-grow p-6">
                          <div className="flex justify-between items-start mb-4">
                            <StatusBadge estat={req.estat} />
                          </div>
                          <div className="grid grid-cols-1 gap-1">
                             {req.detalls.split('|').map((part, i) => (
                               <div key={i} className="flex text-sm">
                                 <span className="text-muted-foreground font-medium mr-2">
                                   {part.trim().split(':')[0]}:
                                 </span>
                                 <span className="font-semibold">
                                   {part.trim().split(':')[1]}
                                 </span>
                               </div>
                             ))}
                          </div>
                        </div>
                      </div>
                    </CardContent>
                  </Card>
                ))}
              </div>
            )}
          </div>
        </div>
      </main>

      <Footer dictionary={dictionary.footer} lang={lang} />
    </div>
  );
}
