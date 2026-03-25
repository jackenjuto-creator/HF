import { useState } from "react";
import { Navbar } from "@/components/layout/Navbar";
import { Footer } from "@/components/layout/Footer";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Label } from "@/components/ui/label";
import { Slider } from "@/components/ui/slider";
import { Input } from "@/components/ui/input";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Alert, AlertDescription, AlertTitle } from "@/components/ui/alert";
import { Badge } from "@/components/ui/badge";
import { Info, ThumbsUp, TrendingDown, Home, Key, Trash2, PiggyBank, Calculator as CalcIcon } from "lucide-react";
import { AreaChart, Area, XAxis, YAxis, CartesianGrid, Tooltip, Legend, ResponsiveContainer } from "recharts";
import { LeadBanner } from "@/components/sections/LeadBanner";

export default function ComprarVsAlquilar() {
  // Estado para la compra
  const [precioCompra, setPrecioCompra] = useState(250000);
  const [ahorroCompra, setAhorroCompra] = useState(75000);
  const [interesHipoteca, setInteresHipoteca] = useState(2.8);
  const [plazoHipoteca, setPlazoHipoteca] = useState(30);
  const [gastosMantenimientoAnual, setGastosMantenimientoAnual] = useState(1500);
  const [revalorizacionAnual, setRevalorizacionAnual] = useState(2.5); // %

  // Estado para el alquiler e Inversión
  const [alquilerMensual, setAlquilerMensual] = useState(1000);
  const [inflacionAlquiler, setInflacionAlquiler] = useState(2.0); // % aumento anual
  const [rentabilidadAhorros, setRentabilidadAhorros] = useState(5.0); // % retorno 
  
  const [aniosSimulacion, setAniosSimulacion] = useState(30);

  // === CÁLCULOS INICIALES (MOMENTO CERO) ===
  const impuestosYGastosCompra = precioCompra * 0.10; // 10% ITP/AJD/Notaría
  const entradaEfectiva = ahorroCompra - impuestosYGastosCompra; // Lo que realmente se pone para la casa
  let hipotecaInicial = precioCompra - Math.max(0, entradaEfectiva);
  if (hipotecaInicial < 0) hipotecaInicial = 0;
  
  // Cálculo de cuota sistema francés
  const interesMensual = interesHipoteca / 100 / 12;
  const numPagosHipoteca = plazoHipoteca * 12;
  
  let cuotaHipoteca = 0;
  if (hipotecaInicial > 0 && interesMensual > 0) {
    cuotaHipoteca = (hipotecaInicial * interesMensual * Math.pow(1 + interesMensual, numPagosHipoteca)) / (Math.pow(1 + interesMensual, numPagosHipoteca) - 1);
  } else if (hipotecaInicial > 0 && interesMensual === 0) {
    cuotaHipoteca = hipotecaInicial / numPagosHipoteca;
  }

  // === VARIABLES EVOLUTIVAS PARA EL BUCLE MENSUAL ===
  let saldoPendiente = hipotecaInicial;
  let valorPropiedad = precioCompra;
  let ahorrosInvertidosInquilino = ahorroCompra; // El inquilino invierte el 100% de su ahorro inicial
  
  let alquilerMensualActual = alquilerMensual;
  let mantenimientoMensualActual = gastosMantenimientoAnual / 12;
  
  // Acumuladores de "Dinero Quemado"
  let totalInteresesPagados = 0;
  let totalMantenimientoPagado = 0;
  let totalAlquilerPagado = 0;
  
  const tasaInversionMensual = rentabilidadAhorros / 100 / 12;
  const proyeccionAnual = [];

  // === BUCLE PRINCIPAL DE SIMULACIÓN MES A MES ===
  for (let anio = 1; anio <= aniosSimulacion; anio++) {
    let interesesDelAnio = 0;
    
    for (let mes = 1; mes <= 12; mes++) {
      let mesGlobal = (anio - 1) * 12 + mes;
      
      // -- 1. ESCENARIO COMPRA --
      let cuotaPagadaEsteMes = 0;
      let interesEsteMes = 0;
      
      // Si la hipoteca sigue activa
      if (saldoPendiente > 0 && mesGlobal <= numPagosHipoteca) {
        interesEsteMes = saldoPendiente * interesMensual;
        let amortizacionMes = cuotaHipoteca - interesEsteMes;
        
        saldoPendiente -= amortizacionMes;
        if (saldoPendiente < 0) { // Ajuste último mes
          amortizacionMes += saldoPendiente; 
          saldoPendiente = 0;
        }
        
        cuotaPagadaEsteMes = amortizacionMes + interesEsteMes;
        interesesDelAnio += interesEsteMes;
        totalInteresesPagados += interesEsteMes;
      }
      
      totalMantenimientoPagado += mantenimientoMensualActual;
      const desembolsoPropietarioMensual = cuotaPagadaEsteMes + mantenimientoMensualActual;

      // -- 2. ESCENARIO ALQUILER --
      totalAlquilerPagado += alquilerMensualActual;
      
      // -- 3. FLUJOS DE CAJA DE INVERSIÓN (LA CLAVE DEL COMPARADOR) --
      // Si el propietario gasta 1200 al mes (hipoteca+gastos) y el inquilino paga 1000 de alquiler.
      // El inquilino dispone de 200€ "extra" en su bolsillo ese mes para invertir.
      // Si el propietario gasta 800 y el inquilino paga 1000, el inquilino "desahorra" -200€.
      const ahorroMensualDelInquilino = desembolsoPropietarioMensual - alquilerMensualActual;
      
      // El capital del inquilino renta un % de interés compuesto cada mes
      ahorrosInvertidosInquilino *= (1 + tasaInversionMensual);
      // El inquilino inyecta o retira la diferencia de flujo de caja
      ahorrosInvertidosInquilino += ahorroMensualDelInquilino;
      
      if (ahorrosInvertidosInquilino < 0) ahorrosInvertidosInquilino = 0; // Bancarrota del fondo del inquilino
    }

    // Actualizaciones de inflación al terminar el año
    alquilerMensualActual *= (1 + (inflacionAlquiler/100));
    mantenimientoMensualActual *= (1 + (inflacionAlquiler/100)); // IBI y seguros suben
    valorPropiedad *= (1 + (revalorizacionAnual/100));

    // Guardar fotografía de fin de año
    proyeccionAnual.push({
      anio: `A${anio}`,
      patrimonioCompra: Math.round(Math.max(0, valorPropiedad - saldoPendiente)),
      patrimonioAlquiler: Math.round(ahorrosInvertidosInquilino),
      perdidaCompra: Math.round(impuestosYGastosCompra + totalInteresesPagados + totalMantenimientoPagado),
      perdidaAlquiler: Math.round(totalAlquilerPagado)
    });
  }
  
  // Resultados finales
  const patrimonioFinalCompra = Math.max(0, valorPropiedad - saldoPendiente);
  const patrimonioFinalAlquiler = ahorrosInvertidosInquilino;
  const esMejorComprar = patrimonioFinalCompra > patrimonioFinalAlquiler;
  const diferenciaAFavor = Math.abs(patrimonioFinalCompra - patrimonioFinalAlquiler);
  
  const dineroQuemadoCompra = impuestosYGastosCompra + totalInteresesPagados + totalMantenimientoPagado;
  const dineroQuemadoAlquiler = totalAlquilerPagado;

  const formatCurrency = (value: number) => {
    return new Intl.NumberFormat("es-ES", { style: "currency", currency: "EUR", maximumFractionDigits: 0 }).format(value);
  };

  const entradaEfectivaInsuficiente = entradaEfectiva < 0;

  return (
    <div className="min-h-screen flex flex-col bg-slate-50 dark:bg-slate-950">
      <Navbar />
      
      <main className="flex-1 py-12">
        <div className="container px-4 mx-auto max-w-7xl">
          <div className="mb-10 max-w-4xl">
            <Badge variant="secondary" className="mb-4 bg-primary/10 text-primary hover:bg-primary/20 transition-colors">
              Simulador Financiero Avanzado
            </Badge>
            <h1 className="text-4xl md:text-5xl font-bold mb-4 font-display tracking-tight text-slate-900 dark:text-white">Comprar vs Alquilar</h1>
            <p className="text-muted-foreground text-lg md:text-xl leading-relaxed">
              El análisis más preciso para descubrir qué opción engorda tu <strong>Patrimonio Neto real</strong> a largo plazo. 
              Calculamos milimétricamente inflación, interés compuesto, amortizaciones, revalorizaciones e impuestos.
            </p>
          </div>

          <div className="grid xl:grid-cols-12 gap-8">
            {/* PANEL DE CONFIGURACIÓN Y PARÁMETROS */}
            <div className="xl:col-span-4 space-y-6">
              <Tabs defaultValue="basico" className="w-full">
                <TabsList className="grid w-full grid-cols-2 p-1 bg-slate-200/50 dark:bg-slate-800 rounded-xl">
                  <TabsTrigger value="basico" className="rounded-lg">Datos Principales</TabsTrigger>
                  <TabsTrigger value="avanzado" className="rounded-lg">Economía (Avanzado)</TabsTrigger>
                </TabsList>
                
                <TabsContent value="basico" className="mt-4 space-y-4">
                  <Card className="border-border shadow-sm">
                    <CardHeader className="pb-4 bg-slate-50/50 dark:bg-slate-900/50 border-b border-border">
                      <CardTitle className="text-lg flex items-center gap-2">
                        <Home className="h-5 w-5 text-primary" />
                        Escenario de Compra
                      </CardTitle>
                    </CardHeader>
                    <CardContent className="space-y-6 pt-6">
                      <div className="space-y-3">
                        <div className="flex justify-between items-center gap-2">
                          <Label className="text-sm font-semibold">Precio vivienda</Label>
                          <div className="flex items-center gap-1">
                            <Input type="number" value={precioCompra} onChange={(e) => setPrecioCompra(Math.min(1000000, Math.max(50000, Number(e.target.value) || 50000)))} className="w-28 h-7 text-right font-bold text-xs" />
                            <span className="text-xs text-muted-foreground">€</span>
                          </div>
                        </div>
                        <Slider min={50000} max={1000000} step={5000} value={[precioCompra]} onValueChange={(val) => setPrecioCompra(val[0])} className="py-2" />
                      </div>
                      
                      <div className="space-y-3">
                        <div className="flex justify-between items-center gap-2">
                          <Label className="text-sm font-semibold">Tus ahorros en el banco</Label>
                          <div className="flex items-center gap-1">
                            <Input type="number" value={ahorroCompra} onChange={(e) => setAhorroCompra(Math.min(precioCompra, Math.max(0, Number(e.target.value) || 0)))} className="w-28 h-7 text-right font-bold text-xs text-primary" />
                            <span className="text-xs text-muted-foreground">€</span>
                          </div>
                        </div>
                        <Slider min={10000} max={precioCompra} step={5000} value={[ahorroCompra]} onValueChange={(val) => setAhorroCompra(val[0])} className="py-2" />
                        <div className="bg-amber-50 dark:bg-amber-950/30 p-3 rounded-lg border border-amber-100 dark:border-amber-900/50 flex gap-2 items-start mt-2">
                          <Info className="w-4 h-4 text-amber-600 dark:text-amber-500 mt-0.5 shrink-0" />
                          <p className="text-xs text-amber-800 dark:text-amber-400/90 leading-tight">
                            De aquí se restarán {formatCurrency(impuestosYGastosCompra)} (10%) para impuestos y notaría. El resto será la entrada.
                          </p>
                        </div>
                        {entradaEfectivaInsuficiente && (
                          <p className="text-xs text-red-600 font-medium mt-1">
                            ⚠️ Ahorro insuficiente para cubrir los gastos de formalización.
                          </p>
                        )}
                      </div>

                      <div className="grid grid-cols-2 gap-4">
                        <div className="space-y-2">
                          <Label className="text-sm">TIN Hipoteca (%)</Label>
                          <Input type="number" step="0.1" value={interesHipoteca} onChange={(e) => setInteresHipoteca(Number(e.target.value))} className="bg-slate-50 dark:bg-slate-900" />
                        </div>
                        <div className="space-y-2">
                          <Label className="text-sm">Plazo (años)</Label>
                          <Input type="number" value={plazoHipoteca} onChange={(e) => setPlazoHipoteca(Number(e.target.value))} min={5} max={40} className="bg-slate-50 dark:bg-slate-900"/>
                        </div>
                      </div>
                    </CardContent>
                  </Card>

                  <Card className="border-border shadow-sm">
                    <CardHeader className="pb-4 bg-slate-50/50 dark:bg-slate-900/50 border-b border-border">
                      <CardTitle className="text-lg flex items-center gap-2">
                        <Key className="h-5 w-5 text-secondary" />
                        Escenario de Alquiler
                      </CardTitle>
                    </CardHeader>
                    <CardContent className="space-y-6 pt-6">
                      <div className="space-y-3">
                        <div className="flex justify-between items-center gap-2">
                          <Label className="text-sm font-semibold">Alquiler mensual equivalente</Label>
                          <div className="flex items-center gap-1">
                            <Input type="number" value={alquilerMensual} onChange={(e) => setAlquilerMensual(Math.min(4000, Math.max(300, Number(e.target.value) || 300)))} className="w-24 h-7 text-right font-bold text-xs" />
                            <span className="text-xs text-muted-foreground">€/mes</span>
                          </div>
                        </div>
                        <Slider min={300} max={4000} step={50} value={[alquilerMensual]} onValueChange={(val) => setAlquilerMensual(val[0])} className="py-2" />
                      </div>
                    </CardContent>
                  </Card>
                </TabsContent>
                
                <TabsContent value="avanzado" className="mt-4">
                  <Card className="border-border shadow-sm">
                    <CardHeader className="bg-slate-50/50 dark:bg-slate-900/50 border-b border-border">
                      <CardTitle className="text-lg">Proyecciones Económicas</CardTitle>
                      <CardDescription>Ajusta el comportamiento de los mercados</CardDescription>
                    </CardHeader>
                    <CardContent className="space-y-8 pt-6">
                      <div className="space-y-3">
                        <div className="flex justify-between items-center gap-2">
                          <Label className="font-semibold text-sm">Revalorización vivienda anual</Label>
                          <div className="flex items-center gap-1">
                            <Input type="number" step="0.5" value={revalorizacionAnual} onChange={(e) => setRevalorizacionAnual(Math.min(8, Math.max(-2, Number(e.target.value))))} className="w-20 h-7 text-right font-bold text-xs text-primary" />
                            <span className="text-xs text-muted-foreground">%</span>
                          </div>
                        </div>
                        <Slider min={-2} max={8} step={0.5} value={[revalorizacionAnual]} onValueChange={(val) => setRevalorizacionAnual(val[0])} />
                      </div>
                      
                      <div className="space-y-3">
                        <div className="flex justify-between items-center gap-2">
                          <Label className="font-semibold text-sm">Subida anual del alquiler e IBI</Label>
                          <div className="flex items-center gap-1">
                            <Input type="number" step="0.5" value={inflacionAlquiler} onChange={(e) => setInflacionAlquiler(Math.min(5, Math.max(0, Number(e.target.value))))} className="w-20 h-7 text-right font-bold text-xs text-secondary" />
                            <span className="text-xs text-muted-foreground">%</span>
                          </div>
                        </div>
                        <Slider min={0} max={5} step={0.5} value={[inflacionAlquiler]} onValueChange={(val) => setInflacionAlquiler(val[0])} />
                      </div>
                      
                      <div className="space-y-3">
                        <div className="flex justify-between items-center gap-2">
                          <Label className="font-semibold text-sm">Rentabilidad de inversiones (S&P500)</Label>
                          <div className="flex items-center gap-1">
                            <Input type="number" step="0.5" value={rentabilidadAhorros} onChange={(e) => setRentabilidadAhorros(Math.min(12, Math.max(0, Number(e.target.value))))} className="w-20 h-7 text-right font-bold text-xs text-blue-600" />
                            <span className="text-xs text-muted-foreground">%</span>
                          </div>
                        </div>
                        <Slider min={0} max={12} step={0.5} value={[rentabilidadAhorros]} onValueChange={(val) => setRentabilidadAhorros(val[0])} />
                        <p className="text-xs text-muted-foreground leading-snug">El interés compuesto anual estimado al invertir tus ahorros en bolsa en lugar de comprar.</p>
                      </div>

                      <div className="w-full h-px bg-border"></div>

                      <div className="grid grid-cols-2 gap-4">
                        <div className="space-y-2">
                          <Label className="text-xs">Gastos anuales casa</Label>
                          <div className="flex items-center gap-2">
                            <Input type="number" value={gastosMantenimientoAnual} onChange={(e) => setGastosMantenimientoAnual(Number(e.target.value))} className="bg-slate-50 dark:bg-slate-900 h-9" />
                            <span className="text-xs text-muted-foreground">€</span>
                          </div>
                        </div>
                        <div className="space-y-2">
                          <Label className="text-xs">Años de simulación</Label>
                          <Input type="number" value={aniosSimulacion} onChange={(e) => setAniosSimulacion(Number(e.target.value))} className="bg-slate-50 dark:bg-slate-900 h-9" />
                        </div>
                      </div>
                    </CardContent>
                  </Card>
                </TabsContent>
              </Tabs>
            </div>

            {/* PANEL PRINCIPAL DE RESULTADOS MATEMÁTICOS */}
            <div className="xl:col-span-8 space-y-6">
              
              {!entradaEfectivaInsuficiente ? (
                <Alert className={`border-2 ${esMejorComprar ? "bg-primary/5 border-primary/30" : "bg-secondary/5 border-secondary/30"} shadow-sm`}>
                  <div className="flex gap-5 items-center">
                    <div className={`p-4 rounded-full shadow-inner ${esMejorComprar ? "bg-primary text-white" : "bg-secondary text-white"}`}>
                      <ThumbsUp className="h-8 w-8" />
                    </div>
                    <div>
                      <AlertTitle className="text-xl md:text-2xl font-bold tracking-tight text-slate-800 dark:text-white">
                        El veredicto matemático: a {aniosSimulacion} años es mejor {esMejorComprar ? "COMPRAR" : "ALQUILAR"}
                      </AlertTitle>
                      <AlertDescription className="text-base md:text-lg mt-2 text-slate-600 dark:text-slate-300">
                        Terminarás siendo <strong className="font-bold px-1">{formatCurrency(diferenciaAFavor)}</strong> más rico 
                        {esMejorComprar ? " habiendo comprado tu casa" : " quedándote de alquiler e invirtiendo la diferencia en los mercados financieros"}.
                      </AlertDescription>
                    </div>
                  </div>
                </Alert>
              ) : (
                <Alert className="bg-red-50 border-2 border-red-200 dark:bg-red-950/30 dark:border-red-900/50">
                  <AlertTitle className="text-red-800 dark:text-red-400 font-bold text-xl">Operación Inviable</AlertTitle>
                  <AlertDescription className="text-red-700 dark:text-red-300 text-base mt-2">
                    Tus ahorros de {formatCurrency(ahorroCompra)} no alcanzan para cubrir ni siquiera los impuestos de compra obligatorios ({formatCurrency(impuestosYGastosCompra)}). Aumenta tu ahorro inicial o reduce el precio de la vivienda para poder realizar la simulación.
                  </AlertDescription>
                </Alert>
              )}

              {/* TARJETAS DE DESGLOSE FINANCIERO */}
              <div className="grid md:grid-cols-2 gap-6">
                
                {/* LADO COMPRA */}
                <Card className={`relative overflow-hidden border-2 transition-all duration-300 ${esMejorComprar ? "border-primary shadow-xl scale-[1.02] z-10" : "border-border shadow-sm"}`}>
                  {esMejorComprar && <div className="absolute top-0 w-full h-1.5 bg-gradient-to-r from-primary to-emerald-400"></div>}
                  <CardHeader className={`${esMejorComprar ? "bg-primary/5" : "bg-slate-50 dark:bg-slate-900/40"} pb-5`}>
                    <CardTitle className="flex items-center justify-between text-xl">
                      <span className="flex items-center gap-2 font-display">
                        <Home className={`h-6 w-6 ${esMejorComprar ? "text-primary" : "text-slate-400"}`} />
                        Si decides Comprar
                      </span>
                      {esMejorComprar && <span className="bg-primary text-white text-xs font-bold px-3 py-1 rounded-full uppercase tracking-wider shadow-sm">Ganador</span>}
                    </CardTitle>
                  </CardHeader>
                  
                  <CardContent className="pt-6 space-y-6">
                    {/* El Patrimonio (Lo Bueno) */}
                    <div className="p-5 bg-white dark:bg-slate-950 rounded-xl border border-slate-100 dark:border-slate-800 shadow-sm relative">
                      <div className="absolute top-3 right-3 bg-emerald-100 dark:bg-emerald-900/30 text-emerald-700 dark:text-emerald-400 text-[10px] font-bold px-2 py-1 rounded">TU RIQUEZA</div>
                      <p className="text-sm font-medium text-slate-500 dark:text-slate-400 flex items-center gap-2 mb-2">
                        <PiggyBank className="h-4 w-4" /> Patrimonio Neto Final (Año {aniosSimulacion})
                      </p>
                      <div className={`text-4xl font-display font-bold mb-3 ${esMejorComprar ? "text-slate-900 dark:text-white" : "text-slate-700 dark:text-slate-300"}`}>
                        {formatCurrency(patrimonioFinalCompra)}
                      </div>
                      
                      <div className="space-y-1.5 pt-3 border-t border-dashed border-slate-200 dark:border-slate-800 text-sm">
                        <div className="flex justify-between text-slate-600 dark:text-slate-400">
                          <span>Valor de la vivienda:</span>
                          <span className="font-medium text-slate-800 dark:text-slate-200">+{formatCurrency(valorPropiedad)}</span>
                        </div>
                        <div className="flex justify-between text-slate-600 dark:text-slate-400">
                          <span>Deuda hipotecaria pendiente:</span>
                          <span className="font-medium text-red-600/80 dark:text-red-400/80">-{formatCurrency(saldoPendiente)}</span>
                        </div>
                      </div>
                    </div>

                    {/* El Dinero Quemado (Lo Malo) */}
                    <div className="bg-red-50/50 dark:bg-red-950/10 p-5 rounded-xl border border-red-100 dark:border-red-900/30">
                      <p className="text-sm font-semibold text-red-800/80 dark:text-red-400/80 flex items-center gap-2 mb-1">
                        <Trash2 className="h-4 w-4" /> Dinero "Quemado" (Irrecuperable)
                      </p>
                      <div className="text-2xl font-bold text-red-700 dark:text-red-400 mb-3">
                        {formatCurrency(dineroQuemadoCompra)}
                      </div>
                      
                      <ul className="space-y-1 text-xs text-red-800/70 dark:text-red-300/70 list-disc list-inside">
                        <li>Impuestos y Notaría: <strong>{formatCurrency(impuestosYGastosCompra)}</strong></li>
                        <li>Intereses al banco: <strong>{formatCurrency(totalInteresesPagados)}</strong></li>
                        <li>IBI, seguros, comunidad: <strong>{formatCurrency(totalMantenimientoPagado)}</strong></li>
                      </ul>
                    </div>
                  </CardContent>
                </Card>
                
                {/* LADO ALQUILER */}
                <Card className={`relative overflow-hidden border-2 transition-all duration-300 ${!esMejorComprar ? "border-secondary shadow-xl scale-[1.02] z-10" : "border-border shadow-sm"}`}>
                  {!esMejorComprar && <div className="absolute top-0 w-full h-1.5 bg-gradient-to-r from-secondary to-teal-400"></div>}
                  <CardHeader className={`${!esMejorComprar ? "bg-secondary/5" : "bg-slate-50 dark:bg-slate-900/40"} pb-5`}>
                    <CardTitle className="flex items-center justify-between text-xl">
                      <span className="flex items-center gap-2 font-display">
                        <Key className={`h-6 w-6 ${!esMejorComprar ? "text-secondary" : "text-slate-400"}`} />
                        Si decides Alquilar
                      </span>
                      {!esMejorComprar && <span className="bg-secondary text-white text-xs font-bold px-3 py-1 rounded-full uppercase tracking-wider shadow-sm">Ganador</span>}
                    </CardTitle>
                  </CardHeader>
                  
                  <CardContent className="pt-6 space-y-6">
                    {/* El Patrimonio (Lo Bueno) */}
                    <div className="p-5 bg-white dark:bg-slate-950 rounded-xl border border-slate-100 dark:border-slate-800 shadow-sm relative">
                      <div className="absolute top-3 right-3 bg-emerald-100 dark:bg-emerald-900/30 text-emerald-700 dark:text-emerald-400 text-[10px] font-bold px-2 py-1 rounded">TU RIQUEZA</div>
                      <p className="text-sm font-medium text-slate-500 dark:text-slate-400 flex items-center gap-2 mb-2">
                        <PiggyBank className="h-4 w-4" /> Patrimonio Neto Final (Año {aniosSimulacion})
                      </p>
                      <div className={`text-4xl font-display font-bold mb-3 ${!esMejorComprar ? "text-slate-900 dark:text-white" : "text-slate-700 dark:text-slate-300"}`}>
                        {formatCurrency(patrimonioFinalAlquiler)}
                      </div>
                      
                      <div className="space-y-1.5 pt-3 border-t border-dashed border-slate-200 dark:border-slate-800 text-sm">
                        <div className="flex justify-between text-slate-600 dark:text-slate-400">
                          <span>Ahorro base inyectado:</span>
                          <span className="font-medium text-slate-800 dark:text-slate-200">+{formatCurrency(ahorroCompra)}</span>
                        </div>
                        <div className="flex justify-between text-slate-600 dark:text-slate-400">
                          <span>Beneficios de inversión y flujos:</span>
                          <span className="font-medium text-emerald-600 dark:text-emerald-400">+{formatCurrency(patrimonioFinalAlquiler - ahorroCompra)}</span>
                        </div>
                      </div>
                    </div>

                    {/* El Dinero Quemado (Lo Malo) */}
                    <div className="bg-red-50/50 dark:bg-red-950/10 p-5 rounded-xl border border-red-100 dark:border-red-900/30">
                      <p className="text-sm font-semibold text-red-800/80 dark:text-red-400/80 flex items-center gap-2 mb-1">
                        <Trash2 className="h-4 w-4" /> Dinero "Quemado" (Irrecuperable)
                      </p>
                      <div className="text-2xl font-bold text-red-700 dark:text-red-400 mb-3">
                        {formatCurrency(dineroQuemadoAlquiler)}
                      </div>
                      
                      <ul className="space-y-1 text-xs text-red-800/70 dark:text-red-300/70 list-disc list-inside">
                        <li>Rentas de alquiler pagadas al casero a lo largo de {aniosSimulacion} años asumiendo un {inflacionAlquiler}% de subida anual por IPC.</li>
                      </ul>
                    </div>
                  </CardContent>
                </Card>
              </div>

              {/* GRÁFICO PROFESIONAL */}
              <Card className="border-border shadow-sm overflow-hidden">
                <CardHeader className="bg-slate-50/50 dark:bg-slate-900/50 border-b border-border">
                  <CardTitle className="text-xl flex items-center gap-2">
                    <TrendingDown className="h-5 w-5 text-primary" />
                    Proyección Gráfica del Patrimonio Neto
                  </CardTitle>
                  <CardDescription>
                    Observa el cruce de las líneas. Las primeras décadas alquilar puede parecer mejor debido a los enormes costes de compra e impuestos, pero a largo plazo la adquisición de un activo apalancado suele despegar.
                  </CardDescription>
                </CardHeader>
                <CardContent className="pt-8">
                  <div className="h-[400px] w-full">
                    <ResponsiveContainer width="100%" height="100%">
                      <AreaChart data={proyeccionAnual} margin={{ top: 10, right: 10, left: -20, bottom: 0 }}>
                        <defs>
                          <linearGradient id="colorCompra" x1="0" y1="0" x2="0" y2="1">
                            <stop offset="5%" stopColor="hsl(var(--primary))" stopOpacity={0.3}/>
                            <stop offset="95%" stopColor="hsl(var(--primary))" stopOpacity={0}/>
                          </linearGradient>
                          <linearGradient id="colorAlquiler" x1="0" y1="0" x2="0" y2="1">
                            <stop offset="5%" stopColor="hsl(var(--secondary))" stopOpacity={0.3}/>
                            <stop offset="95%" stopColor="hsl(var(--secondary))" stopOpacity={0}/>
                          </linearGradient>
                        </defs>
                        <CartesianGrid strokeDasharray="3 3" vertical={false} opacity={0.4} stroke="hsl(var(--muted-foreground))" />
                        <XAxis 
                          dataKey="anio" 
                          axisLine={false} 
                          tickLine={false} 
                          tick={{ fontSize: 12, fill: 'hsl(var(--muted-foreground))' }}
                          dy={10}
                          minTickGap={30}
                        />
                        <YAxis 
                          axisLine={false} 
                          tickLine={false} 
                          tickFormatter={(value) => `${(value/1000).toFixed(0)}k€`}
                          tick={{ fontSize: 12, fill: 'hsl(var(--muted-foreground))' }}
                          dx={-10}
                        />
                        <Tooltip 
                          formatter={(value: any, name: string) => [formatCurrency(Number(value)), name === 'patrimonioCompra' ? 'Compra' : 'Alquiler']}
                          labelFormatter={(label) => `Final del ${label.replace('A', 'Año ')}`}
                          contentStyle={{ borderRadius: '12px', border: '1px solid hsl(var(--border))', backgroundColor: 'hsl(var(--card))', boxShadow: '0 10px 15px -3px rgb(0 0 0 / 0.1)', fontWeight: '500' }}
                          itemStyle={{ fontSize: '15px' }}
                        />
                        <Legend wrapperStyle={{ paddingTop: '20px' }} iconType="circle" />
                        <Area 
                          type="monotone" 
                          dataKey="patrimonioCompra" 
                          name="Patrimonio Neto Comprando" 
                          stroke="hsl(var(--primary))" 
                          strokeWidth={3}
                          fillOpacity={1} 
                          fill="url(#colorCompra)" 
                          activeDot={{ r: 6, strokeWidth: 0, fill: "hsl(var(--primary))" }}
                        />
                        <Area 
                          type="monotone" 
                          dataKey="patrimonioAlquiler" 
                          name="Patrimonio Neto Alquilando" 
                          stroke="hsl(var(--secondary))" 
                          strokeWidth={3}
                          fillOpacity={1} 
                          fill="url(#colorAlquiler)" 
                          activeDot={{ r: 6, strokeWidth: 0, fill: "hsl(var(--secondary))" }}
                        />
                      </AreaChart>
                    </ResponsiveContainer>
                  </div>
                </CardContent>
              </Card>

              {/* EXPLICACIÓN MATEMÁTICA PARA LOS MÁS GEEKS */}
              <div className="bg-slate-100 dark:bg-slate-900 rounded-xl p-6 border border-slate-200 dark:border-slate-800 text-sm text-slate-600 dark:text-slate-400 mt-6">
                <h4 className="font-bold flex items-center gap-2 text-slate-800 dark:text-slate-200 mb-3 text-base">
                  <CalcIcon className="w-5 h-5" /> ¿Cómo llegamos a estos números?
                </h4>
                <p className="mb-2"><strong>Matemática pura, cero sesgos.</strong> Calculamos tu patrimonio cada mes simulando flujos de caja reales:</p>
                <ul className="list-disc pl-5 space-y-2 mb-4">
                  <li><strong>Si Compras:</strong> En el mes 1, pierdes tu "Ahorro Inicial" y ganas una casa que vale 250k€, pero adquieres una deuda de 200k€. Tu patrimonio neto baja instantáneamente 25k€ por los impuestos tirados a la basura (ITP). Cada mes, pagas la hipoteca ({formatCurrency(cuotaHipoteca)}) y gastos; parte va al banco (intereses perdidos) y parte amortiza tu deuda (ahorro forzoso).</li>
                  <li><strong>Si Alquilas:</strong> Mantienes intacto tu ahorro inicial y lo inviertes en un fondo conservador que da un {rentabilidadAhorros}% de interés compuesto. Además, calculamos la diferencia mensual entre lo que le cuesta mantener la casa al propietario vs el alquiler que pagas tú. Si el propietario gasta más que tú cada mes, inyectas ese sobrante a tu fondo de inversión, haciéndote rico más deprisa.</li>
                </ul>
                <p className="italic">Nota: El alquiler sube un {inflacionAlquiler}% anual por la inflación, lo que hará que en la última década de simulación, el alquiler sea una carga mensual mucho más pesada que tu cuota fija de hipoteca.</p>
              </div>

            </div>
          </div>
          
          <div className="mt-12">
            <LeadBanner />
          </div>
        </div>
      </main>
      
      <Footer />
    </div>
  );
}