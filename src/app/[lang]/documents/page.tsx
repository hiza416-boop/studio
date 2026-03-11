'use client';

import React, { useState, useEffect, useMemo } from 'react';
import { useParams, useRouter } from 'next/navigation';
import Header from '@/components/layout/header';
import Footer from '@/components/layout/footer';
import { getDictionary } from '@/lib/dictionaries';
import { Locale } from '@/i18n-config';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card';
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from '@/components/ui/table';
import { Loader2, Printer, FileText, ArrowLeft, Download, ShieldCheck, CheckCircle2, Clock } from 'lucide-react';
import { Badge } from '@/components/ui/badge';
import { cn } from '@/lib/utils';
import Logo from '@/components/logo';

// --- Interfaces ---
interface InvoiceItem {
  num_factura: string;
  data: string;
  usuari: string;
  fpagament: string;
  concepte: string;
  preu_unitari: string;
  unitats: string;
  iva: string;
  dte: string;
  albara?: string;
  estat?: string; 
}

interface UserProfile {
  Usuari: string;
  Nom: string;
  Empresa: string;
  Fiscalid: string; // Updated key from image
  Adreca: string;   // Updated key from image
  Telèfon: string;
  Rol: string;
}

export default function DocumentsPage() {
  const params = useParams();
  const lang = params.lang as Locale;
  const router = useRouter();

  const [dictionary, setDictionary] = useState<any>(null);
  const [currentUser, setCurrentUser] = useState<UserProfile | null>(null);
  const [invoices, setInvoices] = useState<InvoiceItem[]>([]);
  const [allUsers, setAllUsers] = useState<UserProfile[]>([]);
  const [loading, setLoading] = useState(true);
  const [selectedInvoiceNum, setSelectedInvoiceNum] = useState<string | null>(null);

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

      try {
        // Fetch both invoices and full user list to cross-reference fiscal data
        const [docsRes, usersRes] = await Promise.all([
          fetch('https://sheetdb.io/api/v1/kr9h1r9umeia4?sheet=documents'),
          fetch('https://sheetdb.io/api/v1/kr9h1r9umeia4?sheet=usuaris')
        ]);

        if (!docsRes.ok || !usersRes.ok) throw new Error("Failed to fetch data");

        const docsData = await docsRes.json();
        const usersData = await usersRes.json();

        setInvoices(docsData || []);
        setAllUsers(usersData || []);
      } catch (error) {
        console.error("Error fetching data:", error);
      } finally {
        setLoading(false);
      }
    }
    init();
  }, [lang, router]);

  // --- Logic: Security & Filtering ---
  const filteredInvoices = useMemo(() => {
    if (!currentUser) return [];
    const role = currentUser.Rol?.toLowerCase() || '';
    const isAdmin = ['admin', 'administrador', 'treballador'].includes(role);
    
    if (isAdmin) return invoices;
    return invoices.filter(inv => inv.usuari?.trim().toLowerCase() === currentUser.Usuari?.trim().toLowerCase());
  }, [invoices, currentUser]);

  // Group by invoice number
  const groupedInvoices = useMemo(() => {
    const groups: Record<string, InvoiceItem[]> = {};
    filteredInvoices.forEach(item => {
      if (!groups[item.num_factura]) groups[item.num_factura] = [];
      groups[item.num_factura].push(item);
    });
    return groups;
  }, [filteredInvoices]);

  // Get specific client data for a selected invoice by matching the 'usuari' field
  const getClientForInvoice = (invoiceUser: string) => {
    if (!invoiceUser) return currentUser;
    const found = allUsers.find(u => u.Usuari?.trim().toLowerCase() === invoiceUser.trim().toLowerCase());
    return found || currentUser;
  };

  // --- Calculations ---
  const calculateInvoiceTotals = (items: InvoiceItem[]) => {
    let totalNet = 0;
    const vatBreakdown: Record<string, { base: number; quota: number }> = {};

    items.forEach(item => {
      const price = parseFloat(item.preu_unitari) || 0;
      const units = parseFloat(item.unitats) || 0;
      const discount = parseFloat(item.dte) || 0;
      const vatRate = parseFloat(item.iva) || 0;

      const lineNet = (price * units) * (1 - discount / 100);
      const lineVat = lineNet * (vatRate / 100);

      totalNet += lineNet;

      const rateStr = item.iva || '0';
      if (!vatBreakdown[rateStr]) vatBreakdown[rateStr] = { base: 0, quota: 0 };
      vatBreakdown[rateStr].base += lineNet;
      vatBreakdown[rateStr].quota += lineVat;
    });

    const totalVat = Object.values(vatBreakdown).reduce((acc, curr) => acc + curr.quota, 0);
    const totalFinal = totalNet + totalVat;

    return { totalNet, vatBreakdown, totalVat, totalFinal };
  };

  const handlePrint = () => {
    window.print();
  };

  if (loading || !dictionary) {
    return (
      <div className="flex flex-col min-h-screen items-center justify-center bg-background">
        <Loader2 className="h-12 w-12 animate-spin text-primary" />
        <p className="mt-4 text-muted-foreground animate-pulse">Carregant factures...</p>
      </div>
    );
  }

  const selectedItems = selectedInvoiceNum ? groupedInvoices[selectedInvoiceNum] : null;
  const selectedClient = selectedItems ? getClientForInvoice(selectedItems[0].usuari) : null;
  const totals = selectedItems ? calculateInvoiceTotals(selectedItems) : null;

  const StatusBadge = ({ estat }: { estat?: string }) => {
    if (!estat) return null;
    const e = estat.toLowerCase();
    const isPaid = e === 'pagada' || e === 'cobrada' || e === 'pagado';
    
    return (
      <Badge 
        className={cn(
          "px-3 py-1 text-xs font-bold uppercase tracking-wider",
          isPaid 
            ? "bg-green-500 hover:bg-green-600 text-white border-none" 
            : "bg-destructive hover:bg-destructive/90 text-white border-none"
        )}
      >
        {isPaid ? <CheckCircle2 className="w-3 h-3 mr-1" /> : <Clock className="w-3 h-3 mr-1" />}
        {estat}
      </Badge>
    );
  };

  return (
    <div className="flex flex-col min-h-screen bg-background">
      <div className="print:hidden">
        <Header dictionary={dictionary} lang={lang} />
      </div>

      <main className="flex-grow pt-32 pb-20 container mx-auto px-4">
        <style>{`
          @media print {
            body * { visibility: hidden; }
            #zona-factura, #zona-factura * { visibility: visible; }
            #zona-factura {
              position: absolute;
              left: 0;
              top: 0;
              width: 100%;
              margin: 0;
              padding: 40px !important;
              background: white !important;
              color: black !important;
              box-shadow: none !important;
              border: none !important;
            }
            .print-hidden { display: none !important; }
            @page { margin: 0; size: auto; }
          }
        `}</style>

        {!selectedInvoiceNum ? (
          <div className="space-y-8 animate-in fade-in slide-in-from-bottom-4 duration-500">
            <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4">
              <div>
                <h1 className="text-4xl font-extrabold text-primary tracking-tight">
                  {lang === 'ca' ? 'Els meus Documents' : 'Mis Documentos'}
                </h1>
                <p className="text-muted-foreground mt-1">
                  {lang === 'ca' ? 'Consulta i descarrega les teves factures' : 'Consulta y descarga tus facturas'}
                </p>
              </div>
              <div className="flex items-center gap-2 bg-primary/5 px-4 py-2 rounded-full border border-primary/10">
                <ShieldCheck className="h-4 w-4 text-primary" />
                <span className="text-sm font-semibold text-primary">
                  {lang === 'ca' ? 'Accés Segur' : 'Acceso Seguro'}
                </span>
              </div>
            </div>

            <div className="grid grid-cols-1 gap-4">
              {Object.keys(groupedInvoices).length === 0 ? (
                <Card className="p-12 text-center border-dashed">
                  <FileText className="h-16 w-16 mx-auto text-muted-foreground/20 mb-4" />
                  <h3 className="text-xl font-semibold">No s'han trobat factures</h3>
                  <p className="text-muted-foreground">Encara no hi ha documents disponibles per al teu usuari.</p>
                </Card>
              ) : (
                Object.entries(groupedInvoices).map(([num, items]) => {
                  const itemTotals = calculateInvoiceTotals(items);
                  const invoiceStatus = items[0].estat;
                  return (
                    <Card key={num} className="group hover:shadow-lg transition-all duration-300 border-none ring-1 ring-border overflow-hidden">
                      <div className="flex flex-col sm:flex-row items-center p-6 gap-6">
                        <div className="h-14 w-14 rounded-xl bg-primary/10 flex items-center justify-center text-primary group-hover:bg-primary group-hover:text-white transition-colors shrink-0">
                          <FileText className="h-7 w-7" />
                        </div>
                        <div className="flex-grow text-center sm:text-left">
                          <div className="flex items-center justify-center sm:justify-start gap-3">
                            <h3 className="text-xl font-bold text-primary">Factura #{num}</h3>
                            <div className="hidden sm:block">
                               <StatusBadge estat={invoiceStatus} />
                            </div>
                          </div>
                          <div className="flex flex-wrap justify-center sm:justify-start gap-3 mt-1 text-sm text-muted-foreground">
                            <span>{items[0].data}</span>
                            <span className="hidden sm:inline">•</span>
                            <span>{items.length} {lang === 'ca' ? 'línies' : 'líneas'}</span>
                          </div>
                          <div className="sm:hidden mt-3">
                             <StatusBadge estat={invoiceStatus} />
                          </div>
                        </div>
                        <div className="text-center sm:text-right shrink-0">
                          <p className="text-2xl font-black text-primary">
                            {itemTotals.totalFinal.toLocaleString('ca-ES', { style: 'currency', currency: 'EUR' })}
                          </p>
                          <Button 
                            onClick={() => setSelectedInvoiceNum(num)}
                            variant="outline" 
                            size="sm" 
                            className="mt-2 border-primary/20 hover:bg-primary hover:text-white"
                          >
                            {lang === 'ca' ? 'Veure detall' : 'Ver detalle'}
                          </Button>
                        </div>
                      </div>
                    </Card>
                  );
                })
              )}
            </div>
          </div>
        ) : (
          <div className="max-w-5xl mx-auto animate-in fade-in zoom-in-95 duration-300">
            <div className="flex justify-between items-center mb-8 print-hidden">
              <Button variant="ghost" onClick={() => setSelectedInvoiceNum(null)} className="gap-2">
                <ArrowLeft className="h-4 w-4" /> {lang === 'ca' ? 'Tornar al llistat' : 'Volver al listado'}
              </Button>
              <div className="flex gap-2">
                <Button onClick={handlePrint} className="bg-primary hover:bg-primary/90 gap-2 shadow-lg">
                  <Printer className="h-4 w-4" /> {lang === 'ca' ? 'Imprimir PDF' : 'Imprimir PDF'}
                </Button>
              </div>
            </div>

            <Card id="zona-factura" className="p-8 md:p-12 shadow-2xl border-none ring-1 ring-border min-h-[1120px] flex flex-col">
              <div className="flex flex-col md:flex-row justify-between items-start gap-8 border-b pb-8 mb-8">
                <div className="space-y-4">
                  <div className="scale-125 origin-left">
                    <Logo size={180} />
                  </div>
                  <div className="text-sm text-muted-foreground">
                    <p className="font-bold text-primary">TRANSIBÈRIA LOGISTICS, SL</p>
                    <p>B12345678</p>
                    <p>Carrer de la Logística, 123</p>
                    <p>08040 Barcelona, Espanya</p>
                    <p>Tel: +34 93 123 45 67</p>
                  </div>
                </div>
                <div className="text-right">
                  <h2 className="text-5xl font-black text-primary/10 uppercase tracking-tighter mb-4">Factura</h2>
                  <div className="space-y-1">
                    <p className="text-sm uppercase font-bold text-muted-foreground tracking-widest">Número</p>
                    <p className="text-2xl font-bold">#{selectedInvoiceNum}</p>
                    <div className="mt-2">
                       <StatusBadge estat={selectedItems![0].estat} />
                    </div>
                    <p className="text-sm uppercase font-bold text-muted-foreground tracking-widest mt-4">Data</p>
                    <p className="text-lg">{selectedItems![0].data}</p>
                  </div>
                </div>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-12 mb-12">
                <div className="p-6 bg-primary/5 rounded-2xl border border-primary/10">
                  <h3 className="text-xs font-bold uppercase tracking-[0.2em] text-secondary mb-4">Dades Fiscals del Client</h3>
                  <div className="space-y-1">
                    <p className="text-xl font-bold text-primary">{selectedClient?.Empresa || selectedClient?.Nom || 'Client'}</p>
                    <p className="text-sm font-semibold text-muted-foreground">NIF/CIF: {selectedClient?.Fiscalid || '-'}</p>
                    <p className="text-sm text-muted-foreground">{selectedClient?.Adreca || 'Sense adreça'}</p>
                    <p className="text-sm text-muted-foreground">Tel: {selectedClient?.Telèfon || '-'}</p>
                    <p className="text-sm text-muted-foreground italic mt-2">Atenció: {selectedClient?.Nom}</p>
                  </div>
                </div>
                <div className="flex flex-col justify-end text-right">
                  <p className="text-sm font-bold uppercase tracking-widest text-muted-foreground mb-1">Mètode de pagament</p>
                  <p className="text-lg font-semibold">{selectedItems![0].fpagament}</p>
                </div>
              </div>

              <div className="flex-grow">
                <Table>
                  <TableHeader className="bg-primary/5">
                    <TableRow>
                      <TableHead className="font-bold text-primary">Concepte</TableHead>
                      <TableHead className="text-right font-bold text-primary">Preu Unitari</TableHead>
                      <TableHead className="text-right font-bold text-primary">Unitats</TableHead>
                      <TableHead className="text-right font-bold text-primary">Dte %</TableHead>
                      <TableHead className="text-right font-bold text-primary">IVA</TableHead>
                      <TableHead className="text-right font-bold text-primary">Total</TableHead>
                    </TableRow>
                  </TableHeader>
                  <TableBody>
                    {selectedItems!.map((item, idx) => {
                      const price = parseFloat(item.preu_unitari) || 0;
                      const units = parseFloat(item.unitats) || 0;
                      const discount = parseFloat(item.dte) || 0;
                      const totalLine = (price * units) * (1 - discount / 100);
                      return (
                        <TableRow key={idx}>
                          <TableCell className="font-medium">
                            {item.concepte}
                            {item.albara && <p className="text-[10px] text-muted-foreground italic">Albarà: {item.albara}</p>}
                          </TableCell>
                          <TableCell className="text-right">{price.toFixed(2)}€</TableCell>
                          <TableCell className="text-right">{units}</TableCell>
                          <TableCell className="text-right">{discount > 0 ? `${discount}%` : '-'}</TableCell>
                          <TableCell className="text-right">{item.iva}%</TableCell>
                          <TableCell className="text-right font-bold">{totalLine.toFixed(2)}€</TableCell>
                        </TableRow>
                      );
                    })}
                  </TableBody>
                </Table>
              </div>

              <div className="mt-12 pt-8 border-t flex flex-col md:flex-row justify-between items-start gap-8">
                <div className="w-full md:w-1/2 space-y-4">
                  <div className="p-4 bg-secondary/5 rounded-xl border border-secondary/20">
                    <h3 className="text-xs font-bold uppercase tracking-widest text-secondary mb-2">Resum d'impostos</h3>
                    {Object.entries(totals!.vatBreakdown).map(([rate, data]) => (
                      <div key={rate} className="flex justify-between text-sm py-1 border-b border-secondary/10 last:border-0">
                        <span>Base {rate}%: {data.base.toFixed(2)}€</span>
                        <span className="font-bold text-primary">Quota: {data.quota.toFixed(2)}€</span>
                      </div>
                    ))}
                  </div>
                </div>

                <div className="w-full md:w-1/3 space-y-3">
                  <div className="flex justify-between text-muted-foreground">
                    <span>Base Imposable Total:</span>
                    <span className="font-semibold">{totals!.totalNet.toFixed(2)}€</span>
                  </div>
                  <div className="flex justify-between text-muted-foreground">
                    <span>Total Impostos:</span>
                    <span className="font-semibold">{totals!.totalVat.toFixed(2)}€</span>
                  </div>
                  <div className="flex justify-between items-center py-4 border-t-2 border-primary/20">
                    <span className="text-xl font-bold text-primary">TOTAL FACTURA:</span>
                    <span className="text-3xl font-black text-primary">
                      {totals!.totalFinal.toLocaleString('ca-ES', { style: 'currency', currency: 'EUR' })}
                    </span>
                  </div>
                </div>
              </div>

              <div className="mt-auto pt-12 border-t text-[10px] text-muted-foreground text-center space-y-2 uppercase tracking-tight">
                <p>
                  D'acord amb el Reglament General de Protecció de Dades (RGPD), t'informem que les dades personals contingudes en aquesta factura han estat tractades per TRANSIBÈRIA LOGISTICS, SL per a la gestió administrativa i comptable. Pots exercir els teus drets d'accés, rectificació i supressió enviant un correu a info@transiberia.cat.
                </p>
                <p>
                  TRANSIBÈRIA LOGISTICS, SL | NIF: B12345678 | Inscrita al Registre Mercantil de Barcelona, Tom 12345, Foli 67, Full B-89012, Inscripció 1ª.
                </p>
              </div>
            </Card>
          </div>
        )}
      </main>

      <div className="print-hidden">
        <Footer dictionary={dictionary.footer} lang={lang} />
      </div>
    </div>
  );
}
