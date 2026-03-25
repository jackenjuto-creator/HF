import { useState } from "react";
import { Navbar } from "@/components/layout/Navbar";
import { Footer } from "@/components/layout/Footer";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Label } from "@/components/ui/label";
import { Slider } from "@/components/ui/slider";
import { Input } from "@/components/ui/input";
import { NumericInput } from "@/components/ui/numeric-input";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Info, Lock, ArrowUpDown } from "lucide-react";
import { LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip as RechartsTooltip, Legend, ResponsiveContainer } from "recharts";
import { LeadBanner } from "@/components/sections/LeadBanner";

export default function FijaVsVariable() {
  const [importeHipoteca, setImporteHipoteca] = useState(150000);
  const [plazo, setPlazo] = useState(30);
  
  // Hipoteca Fija
  const [interesFijo, setInteresFijo] = useState(2.8);
  
  // Hipoteca Variable
  const [diferencialVariable, setDiferencialVariable] = useState(0.7);
  const [euriborActual, setEuriborActual] = useState(2.71); // Euribor actual actualizado a marzo 2026 aprox
  
  // Escenarios Euribor futuro (simulados)
  const [escenarioEuribor, setEscenarioEuribor] = useState("medio"); // bajo, medio, alto

  // Calculamos las cuotas de la hipoteca fija
  const iFijo = interesFijo / 100 / 12;
  const numPagos = plazo * 12;
  const cuotaFija = (importeHipoteca * iFijo * Math.pow(1 + iFijo, numPagos)) / (Math.pow(1 + iFijo, numPagos) - 1);

  // Proyección
  const proyeccion = [];
  let capitalPendienteFija = importeHipoteca;
  let capitalPendienteVariable = importeHipoteca;
  let totalPagadoFija = 0;
  let totalPagadoVariable = 0;
  
  // Simulador de euribor por año según escenario
  const getEuriborSimulado = (anio: number) => {
    // Escenario simplificado para demostración
    const base = euriborActual;
    if (escenarioEuribor === "bajo") return Math.max(0, base - (anio * 0.2));
    if (escenarioEuribor === "alto") return Math.min(5, base + (anio * 0.15));
    return base + (Math.sin(anio) * 0.5) - (anio * 0.05); // Medio fluctuante con ligera bajada
  };

  for (let anio = 1; anio <= plazo; anio++) {
    // Fija (cuota constante)
    const interesPagadoFijaAnual = capitalPendienteFija * (interesFijo/100);
    const capitalAmortizadoFijoAnual = (cuotaFija * 12) - interesPagadoFijaAnual;
    capitalPendienteFija -= capitalAmortizadoFijoAnual;
    totalPagadoFija += (cuotaFija * 12);

    // Variable (cuota cambia cada año)
    const euriborAnio = getEuriborSimulado(anio);
    const interesVariableTotal = euriborAnio + diferencialVariable;
    const iVarAnual = interesVariableTotal / 100 / 12;
    const pagosRestantes = (plazo - anio + 1) * 12;
    
    // Recalcular cuota variable anual sobre capital pendiente
    const cuotaVariableAnual = (capitalPendienteVariable * iVarAnual * Math.pow(1 + iVarAnual, pagosRestantes)) / (Math.pow(1 + iVarAnual, pagosRestantes) - 1);
    
    const interesPagadoVarAnual = capitalPendienteVariable * (interesVariableTotal/100);
    const capitalAmortizadoVarAnual = (cuotaVariableAnual * 12) - interesPagadoVarAnual;
    capitalPendienteVariable -= capitalAmortizadoVarAnual;
    totalPagadoVariable += (cuotaVariableAnual * 12);

    if (anio % 3 === 0 || anio === 1 || anio === plazo) {
        proyeccion.push({
            anio: `Año ${anio}`,
            cuotaFija: Math.round(cuotaFija),
            cuotaVariable: Math.round(cuotaVariableAnual),
            euriborProyectado: euriborAnio.toFixed(2),
            tipoVariableProyectado: interesVariableTotal.toFixed(2)
        });
    }
  }

  const esMejorFija = totalPagadoFija < totalPagadoVariable;

  const formatCurrency = (value: number) => {
    return new Intl.NumberFormat("es-ES", { style: "currency", currency: "EUR", maximumFractionDigits: 0 }).format(value);
  };

  return (
    <div className="min-h-screen flex flex-col bg-slate-50 dark:bg-slate-950">
      <Navbar />
      
      <main className="flex-1 py-12">
        <div className="container px-4 mx-auto max-w-7xl">
          <div className="mb-8 max-w-3xl">
            <h1 className="text-3xl md:text-4xl font-bold mb-4">Hipoteca Fija vs Variable</h1>
            <p className="text-muted-foreground text-lg">
              Compara cómo evolucionará tu cuota con un tipo de interés fijo garantizado frente a las fluctuaciones del Euríbor.
            </p>
          </div>

          <div className="grid lg:grid-cols-12 gap-8">
            {/* Panel de Configuración */}
            <div className="lg:col-span-4 space-y-6">
              <Card>
                <CardHeader>
                  <CardTitle>Datos del Préstamo</CardTitle>
                </CardHeader>
                <CardContent className="space-y-6">
                  <div className="space-y-3">
                    <div className="flex justify-between items-center gap-3">
                      <Label>Importe Hipoteca</Label>
                      <div className="flex items-center gap-1">
                        <NumericInput
                          value={importeHipoteca}
                          onChange={(v) => setImporteHipoteca(v)}
                          min={50000}
                          max={800000}
                          format="currency"
                          className="w-32 h-8 text-right font-semibold text-sm"
                        />
                        <span className="text-sm text-muted-foreground">€</span>
                      </div>
                    </div>
                    <Slider min={50000} max={800000} step={5000} value={[importeHipoteca]} onValueChange={(val) => setImporteHipoteca(val[0])} />
                  </div>
                  <div className="space-y-3">
                    <Label>Plazo (años)</Label>
                    <Input type="number" value={plazo} onChange={(e) => setPlazo(Number(e.target.value))} min={5} max={40}/>
                  </div>
                </CardContent>
              </Card>

              <Card className="border-t-4 border-t-primary">
                <CardHeader className="pb-4">
                  <CardTitle className="text-lg flex items-center gap-2">
                    <Lock className="h-5 w-5 text-primary" />
                    Hipoteca Fija
                  </CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="space-y-2">
                    <Label>Tipo de Interés Fijo (%)</Label>
                    <Input type="number" step="0.1" value={interesFijo} onChange={(e) => setInteresFijo(Number(e.target.value))} />
                  </div>
                </CardContent>
              </Card>

              <Card className="border-t-4 border-t-secondary">
                <CardHeader className="pb-4">
                  <CardTitle className="text-lg flex items-center gap-2">
                    <ArrowUpDown className="h-5 w-5 text-secondary" />
                    Hipoteca Variable
                  </CardTitle>
                </CardHeader>
                <CardContent className="space-y-4">
                  <div className="grid grid-cols-2 gap-4">
                    <div className="space-y-2">
                      <Label className="text-xs">Diferencial (%)</Label>
                      <Input type="number" step="0.1" value={diferencialVariable} onChange={(e) => setDiferencialVariable(Number(e.target.value))} />
                    </div>
                    <div className="space-y-2">
                      <Label className="text-xs">Euríbor Actual (%)</Label>
                      <Input type="number" step="0.1" value={euriborActual} onChange={(e) => setEuriborActual(Number(e.target.value))} />
                    </div>
                  </div>
                  
                  <div className="space-y-2 pt-2 border-t">
                    <Label>Proyección Futura del Euríbor</Label>
                    <Tabs value={escenarioEuribor} onValueChange={setEscenarioEuribor} className="w-full">
                      <TabsList className="grid w-full grid-cols-3">
                        <TabsTrigger value="bajo">Baja</TabsTrigger>
                        <TabsTrigger value="medio">Sube/Baja</TabsTrigger>
                        <TabsTrigger value="alto">Sube</TabsTrigger>
                      </TabsList>
                    </Tabs>
                    <p className="text-xs text-muted-foreground mt-2">
                      Simulamos cómo cambiaría tu cuota si el Euríbor hace lo seleccionado durante los {plazo} años.
                    </p>
                  </div>
                </CardContent>
              </Card>
            </div>

            {/* Panel de Resultados */}
            <div className="lg:col-span-8 space-y-6">
              
              <div className="grid md:grid-cols-2 gap-4">
                <Card className={esMejorFija ? "ring-2 ring-primary bg-primary/5" : ""}>
                  <CardContent className="pt-6">
                    <h3 className="font-semibold text-muted-foreground mb-2 flex items-center gap-2">
                      Hipoteca Fija
                    </h3>
                    <div className="text-4xl font-display font-bold">{formatCurrency(cuotaFija)}<span className="text-lg text-muted-foreground font-normal">/mes</span></div>
                    <p className="text-sm mt-2 text-primary font-medium">Cuota garantizada {plazo} años</p>
                    <div className="mt-4 pt-4 border-t space-y-2 text-sm">
                      <div className="flex justify-between">
                        <span>Total a pagar:</span>
                        <span className="font-bold">{formatCurrency(totalPagadoFija)}</span>
                      </div>
                    </div>
                  </CardContent>
                </Card>
                
                <Card className={!esMejorFija ? "ring-2 ring-secondary bg-secondary/5" : ""}>
                  <CardContent className="pt-6">
                    <h3 className="font-semibold text-muted-foreground mb-2 flex items-center gap-2">
                      Hipoteca Variable (Año 1)
                    </h3>
                    <div className="text-4xl font-display font-bold">{formatCurrency(proyeccion[0]?.cuotaVariable || 0)}<span className="text-lg text-muted-foreground font-normal">/mes</span></div>
                    <p className="text-sm mt-2 text-secondary font-medium">Cuota revisable anualmente</p>
                    <div className="mt-4 pt-4 border-t space-y-2 text-sm">
                      <div className="flex justify-between">
                        <span>Total estimado a pagar*:</span>
                        <span className="font-bold">{formatCurrency(totalPagadoVariable)}</span>
                      </div>
                    </div>
                  </CardContent>
                </Card>
              </div>

              <Card>
                <CardHeader>
                  <CardTitle>Evolución de la Cuota Mensual a {plazo} años</CardTitle>
                  <CardDescription>
                    Comparativa de lo que pagarías cada mes. La línea azul es inamovible (fija), la verde oscila con el Euríbor según el escenario '{escenarioEuribor}'.
                  </CardDescription>
                </CardHeader>
                <CardContent>
                  <div className="h-[400px] w-full mt-4">
                    <ResponsiveContainer width="100%" height="100%">
                      <LineChart data={proyeccion} margin={{ top: 20, right: 30, left: 20, bottom: 5 }}>
                        <CartesianGrid strokeDasharray="3 3" vertical={false} opacity={0.3} />
                        <XAxis dataKey="anio" axisLine={false} tickLine={false} />
                        <YAxis 
                          axisLine={false} 
                          tickLine={false} 
                          tickFormatter={(value) => `${value}€`}
                          domain={['auto', 'auto']}
                        />
                        <RechartsTooltip 
                          formatter={(value: any, name: any) => {
                            if (name === "cuotaFija" || name === "cuotaVariable") return [formatCurrency(Number(value)), name === "cuotaFija" ? "Cuota Fija" : "Cuota Variable"];
                            return [`${value}%`, name === "euriborProyectado" ? "Euríbor Estimado" : "Tipo Total Aplicado"];
                          }}
                          contentStyle={{ borderRadius: '8px', border: '1px solid hsl(var(--border))' }}
                        />
                        <Legend />
                        <Line type="monotone" dataKey="cuotaFija" name="Cuota Fija" stroke="hsl(var(--primary))" strokeWidth={3} dot={false} />
                        <Line type="monotone" dataKey="cuotaVariable" name="Cuota Variable" stroke="hsl(var(--secondary))" strokeWidth={3} dot={{ r: 4 }} />
                      </LineChart>
                    </ResponsiveContainer>
                  </div>
                </CardContent>
              </Card>

              <div className="bg-blue-50 dark:bg-blue-900/20 p-4 rounded-xl border border-blue-100 dark:border-blue-800/30 flex gap-4">
                <Info className="h-6 w-6 text-blue-500 shrink-0 mt-1" />
                <div className="text-sm text-blue-800 dark:text-blue-300">
                  <p className="font-semibold mb-1">El factor psicológico importa</p>
                  <p>
                    Más allá de los números exactos (es imposible predecir el Euríbor a {plazo} años), la decisión depende de tu tolerancia al riesgo. Si las subidas de cuota no te dejarían dormir por las noches, la hipoteca fija es tu opción, incluso si históricamente pudieras terminar pagando un poco más. Si tienes margen financiero mes a mes para absorber subidas, la variable suele ser más barata en los primeros años de la hipoteca.
                  </p>
                </div>
              </div>

            </div>
          </div>
          
          <LeadBanner />
        </div>
      </main>
      
      <Footer />
    </div>
  );
}