import { useState } from "react";
import { Navbar } from "@/components/layout/Navbar";
import { Footer } from "@/components/layout/Footer";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Label } from "@/components/ui/label";
import { Input } from "@/components/ui/input";
import { Slider } from "@/components/ui/slider";
import { NumericInput } from "@/components/ui/numeric-input";
import { PieChart, Pie, Cell, ResponsiveContainer, Tooltip as RechartsTooltip, Legend } from "recharts";
import { LeadBanner } from "@/components/sections/LeadBanner";

export default function CalculadoraHipoteca() {
  const [precio, setPrecio] = useState(200000);
  const [ahorro, setAhorro] = useState(60000); // 20% + 10% for a 200k house = 60k
  const [plazo, setPlazo] = useState(30);
  const [interes, setInteres] = useState(2.5);
  const [gastosPct, setGastosPct] = useState(10); // 10% de gastos aproximadamente en España

  // Cálculos
  const gastosEstimados = (precio * gastosPct) / 100;
  // El ahorro va primero a gastos, luego a la entrada
  const entradaAportada = ahorro - gastosEstimados; 
  const entradaEfectiva = Math.max(0, entradaAportada);
  
  const importeHipoteca = Math.max(0, precio - entradaEfectiva);
  const ahorroMinimoRecomendado = (precio * 0.20) + gastosEstimados; // 20% entrada + 10% gastos
  
  const i = interes / 100 / 12; // Interés mensual
  const n = plazo * 12; // Número de pagos
  
  // Fórmula de cuota mensual: M = P [ i(1 + i)^n ] / [ (1 + i)^n - 1 ]
  const cuotaMensual = importeHipoteca > 0 
    ? (i > 0 ? (importeHipoteca * i * Math.pow(1 + i, n)) / (Math.pow(1 + i, n) - 1) : importeHipoteca / n)
    : 0;
    
  const totalPagado = cuotaMensual * n;
  const totalIntereses = Math.max(0, totalPagado - importeHipoteca);

  const chartData = [
    { name: "Principal", value: importeHipoteca, color: "hsl(var(--primary))" },
    { name: "Intereses", value: totalIntereses, color: "hsl(var(--chart-4))" }
  ];

  const formatCurrency = (value: number) => {
    return new Intl.NumberFormat("es-ES", { style: "currency", currency: "EUR", maximumFractionDigits: 0 }).format(value);
  };

  return (
    <div className="min-h-screen flex flex-col bg-slate-50 dark:bg-slate-950">
      <Navbar />
      
      <main className="flex-1 py-12">
        <div className="container px-4 mx-auto max-w-6xl">
          <div className="mb-8">
            <h1 className="text-3xl md:text-4xl font-bold mb-4">Calculadora de Hipoteca</h1>
            <p className="text-muted-foreground text-lg">Descubre cuál será tu cuota mensual y los gastos totales de tu compraventa.</p>
          </div>

          <div className="grid lg:grid-cols-12 gap-8">
            {/* Panel de Configuración */}
            <div className="lg:col-span-7 space-y-6">
              <Card className="shadow-sm">
                <CardHeader>
                  <CardTitle>Datos del Inmueble y Préstamo</CardTitle>
                  <CardDescription>Ajusta los valores para simular diferentes escenarios.</CardDescription>
                </CardHeader>
                <CardContent className="space-y-8">
                  
                  {/* Precio */}
                  <div className="space-y-4">
                    <div className="flex justify-between items-center gap-3">
                      <Label htmlFor="precio" className="text-base">Precio del inmueble</Label>
                      <div className="flex items-center gap-1">
                        <NumericInput
                          value={precio}
                          onChange={(v) => setPrecio(v)}
                          min={50000}
                          max={1000000}
                          format="currency"
                          className="w-32 h-8 text-right font-semibold text-sm"
                        />
                        <span className="text-sm text-muted-foreground">€</span>
                      </div>
                    </div>
                    <Slider
                      id="precio"
                      min={50000}
                      max={1000000}
                      step={1000}
                      value={[precio]}
                      onValueChange={(val) => setPrecio(val[0])}
                      className="py-4"
                    />
                  </div>

                  {/* Ahorro aportado */}
                  <div className="space-y-4">
                    <div className="flex justify-between items-center gap-3">
                      <Label htmlFor="ahorro" className="text-base">Tu ahorro total aportado</Label>
                      <div className="flex items-center gap-1">
                        <NumericInput
                          value={ahorro}
                          onChange={(v) => setAhorro(v)}
                          min={0}
                          max={precio * 1.2}
                          format="currency"
                          className="w-32 h-8 text-right font-semibold text-sm text-primary"
                        />
                        <span className="text-sm text-muted-foreground">€</span>
                      </div>
                    </div>
                    <Slider
                      id="ahorro"
                      min={0}
                      max={precio * 1.2}
                      step={1000}
                      value={[ahorro]}
                      onValueChange={(val) => setAhorro(val[0])}
                      className="py-4"
                    />
                    <p className="text-xs text-muted-foreground mt-1">
                      De tu ahorro, {formatCurrency(gastosEstimados)} irán destinados a pagar los impuestos y gastos de notaría. El resto ({formatCurrency(entradaEfectiva)}) será la entrada para la vivienda.
                    </p>
                  </div>

                  {/* Plazo e Interés */}
                  <div className="grid sm:grid-cols-2 gap-6 pt-4">
                    <div className="space-y-3">
                      <Label htmlFor="plazo">Plazo (años)</Label>
                      <div className="flex items-center gap-2">
                        <Input 
                          id="plazo" 
                          type="number" 
                          value={plazo} 
                          onChange={(e) => setPlazo(Number(e.target.value))}
                          min={5} max={40}
                        />
                        <span className="text-sm text-muted-foreground">años</span>
                      </div>
                    </div>
                    
                    <div className="space-y-3">
                      <Label htmlFor="interes">Tipo de Interés (TIN)</Label>
                      <div className="flex items-center gap-2">
                        <Input 
                          id="interes" 
                          type="number" 
                          step="0.01"
                          value={interes} 
                          onChange={(e) => setInteres(Number(e.target.value))}
                        />
                        <span className="text-sm text-muted-foreground">%</span>
                      </div>
                    </div>
                  </div>

                </CardContent>
              </Card>
            </div>

            {/* Panel de Resultados */}
            <div className="lg:col-span-5 space-y-6">
              <Card className="bg-primary text-primary-foreground shadow-xl border-primary">
                <CardContent className="p-6">
                  <p className="text-primary-foreground/80 font-medium mb-1">Cuota Mensual Estimada</p>
                  <div className="text-5xl font-display font-bold mb-4">
                    {formatCurrency(cuotaMensual)}<span className="text-xl font-normal text-primary-foreground/70">/mes</span>
                  </div>
                  
                  <div className="h-px bg-primary-foreground/20 w-full my-6"></div>
                  
                  <div className="space-y-4">
                    <div className="flex justify-between text-sm">
                      <span className="text-primary-foreground/80">Importe a financiar (Hipoteca)</span>
                      <span className="font-semibold">{formatCurrency(importeHipoteca)}</span>
                    </div>
                    <div className="flex justify-between text-sm">
                      <span className="text-primary-foreground/80">Total intereses a pagar</span>
                      <span className="font-semibold text-red-300">{formatCurrency(totalIntereses)}</span>
                    </div>
                    <div className="flex justify-between font-semibold">
                      <span>Total devuelto al banco</span>
                      <span>{formatCurrency(totalPagado)}</span>
                    </div>
                  </div>
                </CardContent>
              </Card>

              <Card>
                <CardHeader>
                  <CardTitle className="text-lg">Desglose de la Operación</CardTitle>
                  <CardDescription>A dónde va tu dinero inicial</CardDescription>
                </CardHeader>
                <CardContent>
                  <div className="space-y-4">
                    <div className="flex justify-between text-sm">
                      <span className="text-muted-foreground">Impuestos y gastos ({gastosPct}%)</span>
                      <span className="font-medium text-red-600 dark:text-red-400">-{formatCurrency(gastosEstimados)}</span>
                    </div>
                    <div className="flex justify-between text-sm">
                      <span className="text-muted-foreground">Entrada (Se resta a la hipoteca)</span>
                      <span className="font-medium text-emerald-600 dark:text-emerald-400">{formatCurrency(entradaEfectiva)}</span>
                    </div>
                    <div className="h-px bg-border w-full"></div>
                    <div className="flex justify-between font-semibold">
                      <span>Ahorro mínimo ideal (20% + gastos)</span>
                      <span className="text-slate-800 dark:text-slate-200">{formatCurrency(ahorroMinimoRecomendado)}</span>
                    </div>
                    
                    {entradaAportada < 0 && (
                      <div className="mt-4 p-3 bg-red-50 dark:bg-red-900/20 text-red-600 dark:text-red-400 rounded-lg text-sm border border-red-200 dark:border-red-800/30">
                        <strong>Atención:</strong> Tus ahorros ({formatCurrency(ahorro)}) no alcanzan ni para pagar los impuestos y notaría ({formatCurrency(gastosEstimados)}). Necesitas ahorrar más.
                      </div>
                    )}
                    
                    {entradaAportada >= 0 && ahorro < ahorroMinimoRecomendado && (
                      <div className="space-y-4">
                        <div className="mt-4 p-3 bg-amber-50 dark:bg-amber-900/20 text-amber-600 dark:text-amber-400 rounded-lg text-sm border border-amber-200 dark:border-amber-800/30">
                          <strong>Atención:</strong> Estás aportando una entrada del {((entradaEfectiva / precio) * 100).toFixed(1)}%. Los bancos tradicionales suelen exigir un 20% de entrada ({formatCurrency(precio * 0.20)}). Te faltan {formatCurrency(ahorroMinimoRecomendado - ahorro)} para el ahorro ideal.
                        </div>
                        
                        <div className="mt-2 p-4 bg-gradient-to-r from-blue-50 to-indigo-50 dark:from-blue-900/20 dark:to-indigo-900/20 border border-blue-200 dark:border-blue-800/30 rounded-xl relative overflow-hidden">
                          <div className="absolute top-0 left-0 w-1 h-full bg-blue-500"></div>
                          <h4 className="font-bold text-blue-800 dark:text-blue-300 text-sm mb-1 flex items-center gap-2">
                            <span className="bg-blue-100 dark:bg-blue-800 text-blue-700 dark:text-blue-200 text-[10px] uppercase px-2 py-0.5 rounded-full tracking-wide">Oportunidad</span>
                            ¿No llegas al 20% de entrada?
                          </h4>
                          <p className="text-sm text-blue-700/90 dark:text-blue-300/90 mb-3">
                            Si eres menor de 35 años o cumples ciertos requisitos, puedes optar a hipotecas del 95% e incluso del 100% con avales ICO.
                          </p>
                          <a href="/mejor-hipoteca" className="inline-flex items-center justify-center text-sm font-medium bg-blue-600 hover:bg-blue-700 text-white transition-colors h-9 px-4 rounded-lg w-full sm:w-auto">
                            Comprobar si cumplo requisitos
                          </a>
                        </div>
                      </div>
                    )}

                    {ahorro >= ahorroMinimoRecomendado && (
                      <div className="mt-4 p-3 bg-emerald-50 dark:bg-emerald-900/20 text-emerald-700 dark:text-emerald-400 rounded-lg text-sm border border-emerald-200 dark:border-emerald-800/30">
                        <strong>¡Excelente!</strong> Tienes ahorros suficientes para cubrir los gastos y aportar más del 20% de entrada. Podrás conseguir las mejores condiciones del mercado.
                      </div>
                    )}
                  </div>
                </CardContent>
              </Card>

              {importeHipoteca > 0 && totalIntereses > 0 && (
                <Card>
                  <CardHeader className="pb-2">
                    <CardTitle className="text-lg">Distribución de Pagos al Banco</CardTitle>
                  </CardHeader>
                  <CardContent>
                    <div className="h-[200px] w-full">
                      <ResponsiveContainer width="100%" height="100%">
                        <PieChart>
                          <Pie
                            data={chartData}
                            cx="50%"
                            cy="50%"
                            innerRadius={60}
                            outerRadius={80}
                            paddingAngle={5}
                            dataKey="value"
                          >
                            {chartData.map((entry, index) => (
                              <Cell key={`cell-${index}`} fill={entry.color} />
                            ))}
                          </Pie>
                          <RechartsTooltip 
                            formatter={(value: number) => formatCurrency(value)}
                            contentStyle={{ borderRadius: '8px', border: '1px solid hsl(var(--border))' }}
                          />
                          <Legend />
                        </PieChart>
                      </ResponsiveContainer>
                    </div>
                  </CardContent>
                </Card>
              )}
              
            </div>
          </div>
          
          <LeadBanner />
        </div>
      </main>
      
      <Footer />
    </div>
  );
}