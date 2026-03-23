import { useState } from "react";
import { Navbar } from "@/components/layout/Navbar";
import { Footer } from "@/components/layout/Footer";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Label } from "@/components/ui/label";
import { Slider } from "@/components/ui/slider";
import { Input } from "@/components/ui/input";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Alert, AlertDescription, AlertTitle } from "@/components/ui/alert";
import { Info, ThumbsUp, TrendingDown, Home, Key, Trash2, PiggyBank } from "lucide-react";
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, Legend, ResponsiveContainer } from "recharts";
import { LeadBanner } from "@/components/sections/LeadBanner";

export default function ComprarVsAlquilar() {
  // Estado para la compra
  const [precioCompra, setPrecioCompra] = useState(250000);
  const [ahorroCompra, setAhorroCompra] = useState(75000);
  const [interesHipoteca, setInteresHipoteca] = useState(2.8);
  const [plazo, setPlazo] = useState(30);
  const [gastosMantenimiento, setGastosMantenimiento] = useState(1500); // IBI, comunidad, seguros por año
  const [revalorizacionAnual, setRevalorizacionAnual] = useState(2.0); // %

  // Estado para el alquiler
  const [alquilerMensual, setAlquilerMensual] = useState(1000);
  const [inflacionAlquiler, setInflacionAlquiler] = useState(2.0); // % aumento anual
  const [rentabilidadAhorros, setRentabilidadAhorros] = useState(4.0); // % retorno de invertir el dinero en vez de comprar

  // Cálculos de Compra
  const impuestosYGastosCompra = precioCompra * 0.10; // 10% de gastos
  const hipoteca = precioCompra - (ahorroCompra - impuestosYGastosCompra);
  
  const interesMensual = interesHipoteca / 100 / 12;
  const numPagos = plazo * 12;
  const cuotaHipoteca = hipoteca > 0 
    ? (hipoteca * interesMensual * Math.pow(1 + interesMensual, numPagos)) / (Math.pow(1 + interesMensual, numPagos) - 1)
    : 0;

  // Variables para resultados finales
  let valorPropiedadFinal = precioCompra;
  let ahorrosInvertidosAlquiler = ahorroCompra; // Si alquilas, no gastas el ahorro inicial, lo inviertes
  
  let totalFondoPerdidoCompra = impuestosYGastosCompra; // Impuestos de compra es dinero perdido
  let totalFondoPerdidoAlquiler = 0;
  
  let alquilerActual = alquilerMensual;
  const proyeccion = [];

  for (let anio = 1; anio <= plazo; anio++) {
    // === ESCENARIO COMPRA ===
    // 1. Revalorización de la vivienda
    valorPropiedadFinal *= (1 + (revalorizacionAnual/100));
    
    // 2. Dinero perdido (Intereses + Mantenimiento)
    // Aproximación de intereses del año: saldo pendiente * interes (simplificado)
    const saldoPendiente = hipoteca * (1 - (anio / plazo)); // Muy simplificado
    const interesesAnio = Math.max(0, saldoPendiente * (interesHipoteca/100));
    totalFondoPerdidoCompra += interesesAnio + gastosMantenimiento;

    // === ESCENARIO ALQUILER ===
    // 1. Dinero perdido (Pagar el alquiler)
    const costeAlquilerAnual = alquilerActual * 12;
    totalFondoPerdidoAlquiler += costeAlquilerAnual;
    
    // 2. Diferencia mensual invertida
    // Comprar = Cuota hipoteca + mantenimiento mensual
    const costeComprarMensual = cuotaHipoteca + (gastosMantenimiento/12);
    const diferenciaAhorro = costeComprarMensual - alquilerActual;
    
    // El capital invertido crece
    ahorrosInvertidosAlquiler *= (1 + (rentabilidadAhorros/100));
    
    // Y le sumamos o restamos la diferencia mensual de flujos de caja
    ahorrosInvertidosAlquiler += (diferenciaAhorro * 12);
    if (ahorrosInvertidosAlquiler < 0) ahorrosInvertidosAlquiler = 0;

    // Actualizamos precio del alquiler para el año que viene
    alquilerActual *= (1 + (inflacionAlquiler/100));

    if (anio % 5 === 0 || anio === plazo) {
      proyeccion.push({
        anio: `Año ${anio}`,
        patrimonioCompra: Math.round(valorPropiedadFinal),
        patrimonioAlquiler: Math.round(ahorrosInvertidosAlquiler),
        perdidoCompra: Math.round(totalFondoPerdidoCompra),
        perdidoAlquiler: Math.round(totalFondoPerdidoAlquiler),
      });
    }
  }
  
  const patrimonioFinalCompra = valorPropiedadFinal;
  const patrimonioFinalAlquiler = ahorrosInvertidosAlquiler;
  const esMejorComprar = patrimonioFinalCompra > patrimonioFinalAlquiler;

  const formatCurrency = (value: number) => {
    return new Intl.NumberFormat("es-ES", { style: "currency", currency: "EUR", maximumFractionDigits: 0 }).format(value);
  };

  return (
    <div className="min-h-screen flex flex-col bg-slate-50 dark:bg-slate-950">
      <Navbar />
      
      <main className="flex-1 py-12">
        <div className="container px-4 mx-auto max-w-7xl">
          <div className="mb-8 max-w-3xl">
            <h1 className="text-3xl md:text-4xl font-bold mb-4">Comprar vs Alquilar</h1>
            <p className="text-muted-foreground text-lg">
              El alquiler es dinero "a fondo perdido", pero comprar también tiene gastos ocultos irrecuperables (intereses, impuestos, IBI). Descubre qué opción te enriquece más a largo plazo.
            </p>
          </div>

          <div className="grid xl:grid-cols-12 gap-8">
            {/* Panel de Configuración */}
            <div className="xl:col-span-4 space-y-6">
              <Tabs defaultValue="basico" className="w-full">
                <TabsList className="grid w-full grid-cols-2">
                  <TabsTrigger value="basico">Datos Principales</TabsTrigger>
                  <TabsTrigger value="avanzado">Mercado (Avanzado)</TabsTrigger>
                </TabsList>
                
                <TabsContent value="basico" className="mt-4 space-y-4">
                  <Card>
                    <CardHeader className="pb-4">
                      <CardTitle className="text-lg flex items-center gap-2">
                        <Home className="h-5 w-5 text-primary" />
                        Escenario de Compra
                      </CardTitle>
                    </CardHeader>
                    <CardContent className="space-y-6">
                      <div className="space-y-3">
                        <div className="flex justify-between items-center">
                          <Label>Precio de la vivienda</Label>
                          <span className="font-semibold">{formatCurrency(precioCompra)}</span>
                        </div>
                        <Slider min={50000} max={1000000} step={5000} value={[precioCompra]} onValueChange={(val) => setPrecioCompra(val[0])} />
                      </div>
                      
                      <div className="space-y-3">
                        <div className="flex justify-between items-center">
                          <Label>Ahorro disponible (Entrada + Gastos)</Label>
                          <span className="font-semibold">{formatCurrency(ahorroCompra)}</span>
                        </div>
                        <Slider min={10000} max={precioCompra} step={5000} value={[ahorroCompra]} onValueChange={(val) => setAhorroCompra(val[0])} />
                      </div>

                      <div className="grid grid-cols-2 gap-4">
                        <div className="space-y-2">
                          <Label>TIN Hipoteca (%)</Label>
                          <Input type="number" step="0.1" value={interesHipoteca} onChange={(e) => setInteresHipoteca(Number(e.target.value))} />
                        </div>
                        <div className="space-y-2">
                          <Label>Plazo (años)</Label>
                          <Input type="number" value={plazo} onChange={(e) => setPlazo(Number(e.target.value))} min={5} max={40}/>
                        </div>
                      </div>
                    </CardContent>
                  </Card>

                  <Card>
                    <CardHeader className="pb-4">
                      <CardTitle className="text-lg flex items-center gap-2">
                        <Key className="h-5 w-5 text-secondary" />
                        Escenario de Alquiler
                      </CardTitle>
                    </CardHeader>
                    <CardContent className="space-y-6">
                      <div className="space-y-3">
                        <div className="flex justify-between items-center">
                          <Label>Alquiler mensual actual</Label>
                          <span className="font-semibold">{formatCurrency(alquilerMensual)}/mes</span>
                        </div>
                        <Slider min={300} max={4000} step={50} value={[alquilerMensual]} onValueChange={(val) => setAlquilerMensual(val[0])} />
                      </div>
                    </CardContent>
                  </Card>
                </TabsContent>
                
                <TabsContent value="avanzado" className="mt-4">
                  <Card>
                    <CardHeader>
                      <CardTitle className="text-lg">Proyecciones Económicas</CardTitle>
                      <CardDescription>Ajusta el crecimiento del mercado</CardDescription>
                    </CardHeader>
                    <CardContent className="space-y-6">
                      <div className="space-y-2">
                        <Label className="flex justify-between">
                          <span>Revalorización vivienda anual</span>
                          <span>{revalorizacionAnual}%</span>
                        </Label>
                        <Slider min={-2} max={8} step={0.5} value={[revalorizacionAnual]} onValueChange={(val) => setRevalorizacionAnual(val[0])} />
                      </div>
                      
                      <div className="space-y-2">
                        <Label className="flex justify-between">
                          <span>Subida anual del alquiler</span>
                          <span>{inflacionAlquiler}%</span>
                        </Label>
                        <Slider min={0} max={5} step={0.5} value={[inflacionAlquiler]} onValueChange={(val) => setInflacionAlquiler(val[0])} />
                      </div>
                      
                      <div className="space-y-2">
                        <Label className="flex justify-between">
                          <span>Rentabilidad de ahorros invertidos</span>
                          <span>{rentabilidadAhorros}%</span>
                        </Label>
                        <Slider min={0} max={10} step={0.5} value={[rentabilidadAhorros]} onValueChange={(val) => setRentabilidadAhorros(val[0])} />
                      </div>

                      <div className="space-y-2">
                        <Label>Gastos de la casa al comprar / año</Label>
                        <div className="flex items-center gap-2">
                          <Input type="number" value={gastosMantenimiento} onChange={(e) => setGastosMantenimiento(Number(e.target.value))} />
                          <span className="text-sm text-muted-foreground">€</span>
                        </div>
                        <p className="text-xs text-muted-foreground">IBI, comunidad, seguros, derramas.</p>
                      </div>
                    </CardContent>
                  </Card>
                </TabsContent>
              </Tabs>
            </div>

            {/* Panel de Resultados */}
            <div className="xl:col-span-8 space-y-6">
              
              <Alert className={esMejorComprar ? "bg-primary/10 border-primary/20" : "bg-secondary/10 border-secondary/20"}>
                <div className="flex gap-4 items-center">
                  <div className={`p-3 rounded-full ${esMejorComprar ? "bg-primary text-white" : "bg-secondary text-white"}`}>
                    <ThumbsUp className="h-6 w-6" />
                  </div>
                  <div>
                    <AlertTitle className="text-xl font-bold">
                      A {plazo} años, es más rentable {esMejorComprar ? "COMPRAR" : "ALQUILAR"}
                    </AlertTitle>
                    <AlertDescription className="text-base mt-1">
                      Terminarás con <strong>{formatCurrency(Math.abs(patrimonioFinalCompra - patrimonioFinalAlquiler))}</strong> más de patrimonio neto {esMejorComprar ? "comprando esta casa" : "alquilando e invirtiendo tus ahorros"}.
                    </AlertDescription>
                  </div>
                </div>
              </Alert>

              {/* Tarjetas de Patrimonio vs Pérdida */}
              <div className="grid md:grid-cols-2 gap-6">
                {/* Lado Compra */}
                <Card className="border-t-4 border-t-primary overflow-hidden">
                  <CardHeader className="bg-primary/5 pb-4">
                    <CardTitle className="flex items-center gap-2">
                      <Home className="h-5 w-5 text-primary" />
                      Balance si Compras
                    </CardTitle>
                  </CardHeader>
                  <CardContent className="pt-6 space-y-6">
                    <div>
                      <p className="text-sm font-medium text-muted-foreground flex items-center gap-2 mb-1">
                        <PiggyBank className="h-4 w-4" /> Tu Patrimonio en Año {plazo}
                      </p>
                      <div className="text-3xl font-display font-bold text-slate-800 dark:text-slate-100">
                        {formatCurrency(patrimonioFinalCompra)}
                      </div>
                      <p className="text-xs text-muted-foreground mt-1">Valor de la casa ya pagada (se ha revalorizado un {revalorizacionAnual}% anual).</p>
                    </div>

                    <div className="bg-red-50 dark:bg-red-950/30 p-4 rounded-xl border border-red-100 dark:border-red-900/50">
                      <p className="text-sm font-medium text-red-800 dark:text-red-400 flex items-center gap-2 mb-1">
                        <Trash2 className="h-4 w-4" /> Dinero "A fondo perdido"
                      </p>
                      <div className="text-xl font-bold text-red-700 dark:text-red-300">
                        {formatCurrency(totalFondoPerdidoCompra)}
                      </div>
                      <p className="text-xs text-red-600/80 dark:text-red-400/80 mt-1">Suma de impuestos de compra (10%), intereses del banco y mantenimiento.</p>
                    </div>
                  </CardContent>
                </Card>
                
                {/* Lado Alquiler */}
                <Card className="border-t-4 border-t-secondary overflow-hidden">
                  <CardHeader className="bg-secondary/5 pb-4">
                    <CardTitle className="flex items-center gap-2">
                      <Key className="h-5 w-5 text-secondary" />
                      Balance si Alquilas
                    </CardTitle>
                  </CardHeader>
                  <CardContent className="pt-6 space-y-6">
                    <div>
                      <p className="text-sm font-medium text-muted-foreground flex items-center gap-2 mb-1">
                        <PiggyBank className="h-4 w-4" /> Tu Patrimonio en Año {plazo}
                      </p>
                      <div className="text-3xl font-display font-bold text-slate-800 dark:text-slate-100">
                        {formatCurrency(patrimonioFinalAlquiler)}
                      </div>
                      <p className="text-xs text-muted-foreground mt-1">Son tus {formatCurrency(ahorroCompra)} iniciales, invertidos al {rentabilidadAhorros}% anual.</p>
                    </div>

                    <div className="bg-red-50 dark:bg-red-950/30 p-4 rounded-xl border border-red-100 dark:border-red-900/50">
                      <p className="text-sm font-medium text-red-800 dark:text-red-400 flex items-center gap-2 mb-1">
                        <Trash2 className="h-4 w-4" /> Dinero "A fondo perdido"
                      </p>
                      <div className="text-xl font-bold text-red-700 dark:text-red-300">
                        {formatCurrency(totalFondoPerdidoAlquiler)}
                      </div>
                      <p className="text-xs text-red-600/80 dark:text-red-400/80 mt-1">Es la suma de todos los alquileres pagados a tu casero durante {plazo} años.</p>
                    </div>
                  </CardContent>
                </Card>
              </div>

              <Card>
                <CardHeader>
                  <CardTitle>Evolución de tu Riqueza Neta</CardTitle>
                  <CardDescription>Compara cómo crece tu patrimonio real a lo largo del tiempo.</CardDescription>
                </CardHeader>
                <CardContent>
                  <div className="h-[350px] w-full mt-4">
                    <ResponsiveContainer width="100%" height="100%">
                      <BarChart data={proyeccion} margin={{ top: 20, right: 30, left: 20, bottom: 5 }}>
                        <CartesianGrid strokeDasharray="3 3" vertical={false} opacity={0.3} />
                        <XAxis dataKey="anio" axisLine={false} tickLine={false} />
                        <YAxis 
                          axisLine={false} 
                          tickLine={false} 
                          tickFormatter={(value) => `${(value/1000).toFixed(0)}k`}
                        />
                        <Tooltip 
                          formatter={(value: any) => formatCurrency(Number(value))}
                          cursor={{fill: 'transparent'}}
                          contentStyle={{ borderRadius: '8px', border: '1px solid hsl(var(--border))', backgroundColor: 'hsl(var(--card))' }}
                        />
                        <Legend />
                        <Bar dataKey="patrimonioCompra" name="Patrimonio Comprando" fill="hsl(var(--primary))" radius={[4, 4, 0, 0]} />
                        <Bar dataKey="patrimonioAlquiler" name="Patrimonio Alquilando" fill="hsl(var(--secondary))" radius={[4, 4, 0, 0]} />
                      </BarChart>
                    </ResponsiveContainer>
                  </div>
                </CardContent>
              </Card>

            </div>
          </div>
          
          <LeadBanner />
        </div>
      </main>
      
      <Footer />
    </div>
  );
}