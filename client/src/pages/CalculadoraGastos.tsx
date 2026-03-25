import { useState } from "react";
import { NumericInput } from "@/components/ui/numeric-input";
import { Navbar } from "@/components/layout/Navbar";
import { Footer } from "@/components/layout/Footer";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Label } from "@/components/ui/label";
import { Input } from "@/components/ui/input";
import { Slider } from "@/components/ui/slider";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { RadioGroup, RadioGroupItem } from "@/components/ui/radio-group";
import { PieChart, Pie, Cell, ResponsiveContainer, Tooltip as RechartsTooltip, Legend } from "recharts";
import { LeadBanner } from "@/components/sections/LeadBanner";
import { Info, FileText, Landmark, Calculator } from "lucide-react";

const ITP_POR_COMUNIDAD = {
  "andalucia": { nombre: "Andalucía", itp: 7 },
  "aragon": { nombre: "Aragón", itp: 8 },
  "asturias": { nombre: "Asturias", itp: 8 },
  "baleares": { nombre: "Baleares", itp: 8 },
  "canarias": { nombre: "Canarias", itp: 8 },
  "cantabria": { nombre: "Cantabria", itp: 8 },
  "castilla-la-mancha": { nombre: "Castilla-La Mancha", itp: 9 },
  "castilla-leon": { nombre: "Castilla y León", itp: 8 },
  "cataluna": { nombre: "Cataluña", itp: 10 },
  "comunidad-valenciana": { nombre: "Comunidad Valenciana", itp: 10 },
  "extremadura": { nombre: "Extremadura", itp: 8 },
  "galicia": { nombre: "Galicia", itp: 10 },
  "madrid": { nombre: "Comunidad de Madrid", itp: 6 },
  "murcia": { nombre: "Región de Murcia", itp: 8 },
  "navarra": { nombre: "Navarra", itp: 6 },
  "pais-vasco": { nombre: "País Vasco", itp: 4 },
  "rioja": { nombre: "La Rioja", itp: 7 },
  "ceuta": { nombre: "Ceuta", itp: 6 },
  "melilla": { nombre: "Melilla", itp: 6 }
};

export default function CalculadoraGastos() {
  const [precio, setPrecio] = useState(250000);
  const [tipoVivienda, setTipoVivienda] = useState("segunda_mano");
  const [comunidad, setComunidad] = useState("madrid");
  const [conHipoteca, setConHipoteca] = useState("si");

  // Cálculos de impuestos
  let impuestos = 0;
  let nombreImpuesto = "";
  let tasaImpuesto = 0;
  
  // AJD (Actos Jurídicos Documentados) para obra nueva (aproximado 1.5% media)
  const tasaAJD = 1.5; 
  let costeAJD = 0;

  if (tipoVivienda === "nueva") {
    tasaImpuesto = 10; // IVA 10%
    nombreImpuesto = "IVA (10%)";
    impuestos = (precio * 10) / 100;
    costeAJD = (precio * tasaAJD) / 100; // El AJD se paga en obra nueva
  } else {
    tasaImpuesto = ITP_POR_COMUNIDAD[comunidad as keyof typeof ITP_POR_COMUNIDAD].itp;
    nombreImpuesto = `ITP (${tasaImpuesto}%)`;
    impuestos = (precio * tasaImpuesto) / 100;
  }

  // Cálculos de gastos fijos/variables
  // Notaría: Arancel por valor de la propiedad (aprox)
  const notaria = Math.round(600 + (precio * 0.001)); 
  
  // Registro: Suele ser algo menos que la notaría
  const registro = Math.round(400 + (precio * 0.0005));
  
  // Gestoría: Tarifa libre, ronda los 400€
  const gestoria = 400;
  
  // Tasación: Sólo si hay hipoteca, depende del valor
  const tasacion = conHipoteca === "si" ? Math.round(300 + (precio * 0.0005)) : 0;

  const totalGastos = impuestos + costeAJD + notaria + registro + gestoria + tasacion;
  const porcentajeTotal = ((totalGastos / precio) * 100).toFixed(1);
  const dineroTotalNecesario = precio + totalGastos;
  
  // Para el gráfico
  const chartData = [
    { name: nombreImpuesto, value: impuestos, color: "hsl(var(--primary))" },
    ...(costeAJD > 0 ? [{ name: "AJD", value: costeAJD, color: "hsl(var(--chart-4))" }] : []),
    { name: "Notaría", value: notaria, color: "hsl(var(--secondary))" },
    { name: "Registro", value: registro, color: "hsl(var(--chart-2))" },
    { name: "Gestoría", value: gestoria, color: "hsl(var(--chart-3))" },
    ...(tasacion > 0 ? [{ name: "Tasación", value: tasacion, color: "hsl(var(--chart-5))" }] : [])
  ];

  const formatCurrency = (value: number) => {
    return new Intl.NumberFormat("es-ES", { style: "currency", currency: "EUR", maximumFractionDigits: 0 }).format(value);
  };

  return (
    <div className="min-h-screen flex flex-col bg-slate-50 dark:bg-slate-950">
      <Navbar />
      
      <main className="flex-1 py-12">
        <div className="container px-4 mx-auto max-w-6xl">
          <div className="mb-8 max-w-3xl">
            <h1 className="text-3xl md:text-4xl font-bold mb-4 font-display">Calculadora de Gastos e Impuestos</h1>
            <p className="text-muted-foreground text-lg">
              Comprar una casa cuesta más que el precio de venta. Descubre exactamente cuánto dinero extra necesitas tener ahorrado para pagar a Hacienda, al notario y al registro.
            </p>
          </div>

          <div className="grid lg:grid-cols-12 gap-8">
            {/* Panel de Configuración */}
            <div className="lg:col-span-5 space-y-6">
              <Card className="shadow-sm">
                <CardHeader className="bg-slate-50/50 dark:bg-slate-900/50 border-b border-border pb-4">
                  <CardTitle className="text-lg flex items-center gap-2">
                    <Calculator className="h-5 w-5 text-primary" />
                    Datos de la Compra
                  </CardTitle>
                </CardHeader>
                <CardContent className="space-y-8 pt-6">
                  
                  {/* Precio */}
                  <div className="space-y-4">
                    <div className="flex justify-between items-center gap-3">
                      <Label className="text-base font-semibold">Precio de la vivienda</Label>
                      <div className="flex items-center gap-1">
                        <NumericInput
                          value={precio}
                          onChange={(v) => setPrecio(v)}
                          min={30000}
                          max={1500000}
                          format="currency"
                          className="w-32 h-8 text-right font-bold text-sm text-primary"
                        />
                        <span className="text-sm text-muted-foreground">€</span>
                      </div>
                    </div>
                    <Slider min={30000} max={1500000} step={5000} value={[precio]} onValueChange={(val) => setPrecio(val[0])} />
                  </div>

                  {/* Estado de la vivienda */}
                  <div className="space-y-3">
                    <Label className="text-base font-semibold">Tipo de vivienda</Label>
                    <RadioGroup value={tipoVivienda} onValueChange={setTipoVivienda} className="flex flex-col space-y-1">
                      <div className="flex items-center space-x-2 border p-3 rounded-lg hover:bg-slate-50 dark:hover:bg-slate-900 transition-colors">
                        <RadioGroupItem value="segunda_mano" id="segunda_mano" />
                        <Label htmlFor="segunda_mano" className="flex-1 cursor-pointer font-medium">Segunda Mano (Paga ITP)</Label>
                      </div>
                      <div className="flex items-center space-x-2 border p-3 rounded-lg hover:bg-slate-50 dark:hover:bg-slate-900 transition-colors">
                        <RadioGroupItem value="nueva" id="nueva" />
                        <Label htmlFor="nueva" className="flex-1 cursor-pointer font-medium">Obra Nueva (Paga IVA + AJD)</Label>
                      </div>
                    </RadioGroup>
                  </div>

                  {/* Comunidad Autónoma (Solo Segunda Mano) */}
                  {tipoVivienda === "segunda_mano" && (
                    <div className="space-y-3 animate-in fade-in slide-in-from-top-2 duration-300">
                      <Label className="text-base font-semibold">Comunidad Autónoma</Label>
                      <Select value={comunidad} onValueChange={setComunidad}>
                        <SelectTrigger className="h-12 bg-white dark:bg-slate-900">
                          <SelectValue placeholder="Selecciona tu comunidad" />
                        </SelectTrigger>
                        <SelectContent className="max-h-72">
                          {Object.entries(ITP_POR_COMUNIDAD).map(([key, data]) => (
                            <SelectItem key={key} value={key}>{data.nombre} ({data.itp}%)</SelectItem>
                          ))}
                        </SelectContent>
                      </Select>
                      <p className="text-xs text-muted-foreground flex items-start gap-1.5 mt-2">
                        <Info className="h-3.5 w-3.5 mt-0.5 shrink-0" />
                        <span>El Impuesto de Transmisiones Patrimoniales (ITP) está cedido a las CCAA y varía entre un 4% y un 10%.</span>
                      </p>
                    </div>
                  )}

                  {/* Hipoteca */}
                  <div className="space-y-3">
                    <Label className="text-base font-semibold">¿Vas a pedir hipoteca?</Label>
                    <RadioGroup value={conHipoteca} onValueChange={setConHipoteca} className="flex gap-4">
                      <div className="flex items-center space-x-2">
                        <RadioGroupItem value="si" id="hipoteca-si" />
                        <Label htmlFor="hipoteca-si" className="cursor-pointer">Sí</Label>
                      </div>
                      <div className="flex items-center space-x-2">
                        <RadioGroupItem value="no" id="hipoteca-no" />
                        <Label htmlFor="hipoteca-no" className="cursor-pointer">No, pago al contado</Label>
                      </div>
                    </RadioGroup>
                  </div>

                </CardContent>
              </Card>
            </div>

            {/* Panel de Resultados */}
            <div className="lg:col-span-7 space-y-6">
              
              <Card className="bg-slate-900 border-none shadow-xl text-white overflow-hidden relative">
                <div className="absolute top-0 right-0 p-8 opacity-10 pointer-events-none">
                  <Landmark className="w-32 h-32" />
                </div>
                <CardContent className="p-8 relative z-10">
                  <p className="text-slate-400 font-medium mb-2">Total Gastos e Impuestos a pagar</p>
                  <div className="text-5xl font-display font-bold mb-4 text-white">
                    {formatCurrency(totalGastos)}
                  </div>
                  <p className="text-slate-300">
                    Esto supone un <strong className="text-emerald-400">{porcentajeTotal}%</strong> extra sobre el precio de compra.
                  </p>
                  
                  <div className="h-px bg-slate-800 w-full my-6"></div>
                  
                  <div className="flex justify-between items-center">
                    <span className="text-slate-400">Coste Total de Adquisición (Precio + Gastos)</span>
                    <span className="text-2xl font-bold">{formatCurrency(dineroTotalNecesario)}</span>
                  </div>
                </CardContent>
              </Card>

              <div className="grid md:grid-cols-2 gap-6">
                <Card className="border-border shadow-sm">
                  <CardHeader className="pb-4">
                    <CardTitle className="text-lg flex items-center gap-2">
                      <FileText className="h-5 w-5 text-muted-foreground" />
                      Desglose Detallado
                    </CardTitle>
                  </CardHeader>
                  <CardContent>
                    <ul className="space-y-4">
                      <li className="flex justify-between items-center pb-3 border-b border-dashed border-border">
                        <div>
                          <span className="font-medium text-slate-800 dark:text-slate-200 block">{nombreImpuesto}</span>
                          <span className="text-xs text-muted-foreground">Impuesto principal</span>
                        </div>
                        <span className="font-bold">{formatCurrency(impuestos)}</span>
                      </li>
                      
                      {costeAJD > 0 && (
                        <li className="flex justify-between items-center pb-3 border-b border-dashed border-border">
                          <div>
                            <span className="font-medium text-slate-800 dark:text-slate-200 block">AJD (~1.5%)</span>
                            <span className="text-xs text-muted-foreground">Actos Jurídicos Doc.</span>
                          </div>
                          <span className="font-bold">{formatCurrency(costeAJD)}</span>
                        </li>
                      )}

                      <li className="flex justify-between items-center pb-3 border-b border-dashed border-border">
                        <div>
                          <span className="font-medium text-slate-800 dark:text-slate-200 block">Notaría</span>
                          <span className="text-xs text-muted-foreground">Aranceles oficiales</span>
                        </div>
                        <span className="font-bold">{formatCurrency(notaria)}</span>
                      </li>
                      
                      <li className="flex justify-between items-center pb-3 border-b border-dashed border-border">
                        <div>
                          <span className="font-medium text-slate-800 dark:text-slate-200 block">Registro de la Propiedad</span>
                          <span className="text-xs text-muted-foreground">Inscripción registral</span>
                        </div>
                        <span className="font-bold">{formatCurrency(registro)}</span>
                      </li>
                      
                      <li className="flex justify-between items-center pb-3 border-b border-dashed border-border">
                        <div>
                          <span className="font-medium text-slate-800 dark:text-slate-200 block">Gestoría</span>
                          <span className="text-xs text-muted-foreground">Tramitación de papeles</span>
                        </div>
                        <span className="font-bold">{formatCurrency(gestoria)}</span>
                      </li>
                      
                      {tasacion > 0 && (
                        <li className="flex justify-between items-center">
                          <div>
                            <span className="font-medium text-slate-800 dark:text-slate-200 block">Tasación</span>
                            <span className="text-xs text-muted-foreground">Obligatorio por hipoteca</span>
                          </div>
                          <span className="font-bold">{formatCurrency(tasacion)}</span>
                        </li>
                      )}
                    </ul>
                  </CardContent>
                </Card>

                <Card className="border-border shadow-sm">
                  <CardHeader className="pb-2">
                    <CardTitle className="text-lg">Distribución Gráfica</CardTitle>
                  </CardHeader>
                  <CardContent className="pt-4">
                    <div className="h-[250px] w-full">
                      <ResponsiveContainer width="100%" height="100%">
                        <PieChart>
                          <Pie
                            data={chartData}
                            cx="50%"
                            cy="50%"
                            innerRadius={50}
                            outerRadius={80}
                            paddingAngle={2}
                            dataKey="value"
                            stroke="none"
                          >
                            {chartData.map((entry, index) => (
                              <Cell key={`cell-${index}`} fill={entry.color} />
                            ))}
                          </Pie>
                          <RechartsTooltip 
                            formatter={(value: number) => formatCurrency(value)}
                            contentStyle={{ borderRadius: '8px', border: '1px solid hsl(var(--border))', backgroundColor: 'hsl(var(--background))' }}
                            itemStyle={{ color: 'hsl(var(--foreground))' }}
                          />
                          <Legend layout="horizontal" verticalAlign="bottom" wrapperStyle={{ paddingTop: '20px', fontSize: '12px' }} />
                        </PieChart>
                      </ResponsiveContainer>
                    </div>
                  </CardContent>
                </Card>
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