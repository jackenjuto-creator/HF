import { Navbar } from "@/components/layout/Navbar";
import { Footer } from "@/components/layout/Footer";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip as RechartsTooltip, Legend, ResponsiveContainer, BarChart, Bar } from "recharts";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { MapPin, TrendingUp, TrendingDown, Info, Home } from "lucide-react";
import { useState } from "react";
import { LeadBanner } from "@/components/sections/LeadBanner";

// Datos completos del mercado español ampliados
const ciudadesData = {
  "madrid": {
    nombre: "Madrid",
    precioM2: 4190,
    variacionAnual: 6.2,
    rentabilidadAlquiler: 4.8,
    historicoPrecios: [
      { year: "2015", precio: 2850 }, { year: "2016", precio: 2980 }, { year: "2017", precio: 3150 },
      { year: "2018", precio: 3450 }, { year: "2019", precio: 3750 }, { year: "2020", precio: 3820 },
      { year: "2021", precio: 3700 }, { year: "2022", precio: 3850 }, { year: "2023", precio: 4050 },
      { year: "2024", precio: 4190 }, { year: "2025", precio: 4280 }, { year: "2026", precio: 4350, proyeccion: true },
      { year: "2027", precio: 4420, proyeccion: true }, { year: "2028", precio: 4500, proyeccion: true }
    ],
    distritos: [
      { name: "Salamanca", precio: 7500 }, { name: "Centro", precio: 5900 }, { name: "Chamberí", precio: 7200 },
      { name: "Retiro", precio: 6100 }, { name: "Tetuán", precio: 5800 }, { name: "Vallecas", precio: 4200 },
      { name: "Carabanchel", precio: 2500 }, { name: "Usera", precio: 2600 }
    ]
  },
  "barcelona": {
    nombre: "Barcelona",
    precioM2: 4250,
    variacionAnual: 4.5,
    rentabilidadAlquiler: 5.1,
    historicoPrecios: [
      { year: "2015", precio: 3250 }, { year: "2016", precio: 3450 }, { year: "2017", precio: 3800 },
      { year: "2018", precio: 3900 }, { year: "2019", precio: 3950 }, { year: "2020", precio: 4000 },
      { year: "2021", precio: 3900 }, { year: "2022", precio: 4050 }, { year: "2023", precio: 4150 },
      { year: "2024", precio: 4250 }, { year: "2025", precio: 4320 }, { year: "2026", precio: 4380, proyeccion: true },
      { year: "2027", precio: 4450, proyeccion: true }, { year: "2028", precio: 4510, proyeccion: true }
    ],
    distritos: [
      { name: "Eixample", precio: 6100 }, { name: "Sarrià", precio: 5800 }, { name: "Gràcia", precio: 4900 },
      { name: "Les Corts", precio: 6200 }, { name: "Ciutat Vella", precio: 4600 }, { name: "Sants", precio: 4400 },
      { name: "Nou Barris", precio: 3100 }, { name: "Sant Andreu", precio: 2900 }
    ]
  },
  "valencia": {
    nombre: "Valencia",
    precioM2: 2450,
    variacionAnual: 11.4,
    rentabilidadAlquiler: 6.2,
    historicoPrecios: [
      { year: "2015", precio: 1350 }, { year: "2016", precio: 1420 }, { year: "2017", precio: 1550 },
      { year: "2018", precio: 1650 }, { year: "2019", precio: 1750 }, { year: "2020", precio: 1820 },
      { year: "2021", precio: 1850 }, { year: "2022", precio: 2050 }, { year: "2023", precio: 2250 },
      { year: "2024", precio: 2450 }, { year: "2025", precio: 2650 }, { year: "2026", precio: 2800, proyeccion: true },
      { year: "2027", precio: 2950, proyeccion: true }, { year: "2028", precio: 3100, proyeccion: true }
    ],
    distritos: [
      { name: "Eixample", precio: 3400 }, { name: "Ciutat Vella", precio: 3200 }, { name: "Pla del Real", precio: 2600 },
      { name: "Extramurs", precio: 2800 }, { name: "P. Marítims", precio: 2400 }, { name: "Camins al Grau", precio: 2100 },
      { name: "Patraix", precio: 1900 }, { name: "Benicalap", precio: 1750 }
    ]
  },
  "malaga": {
    nombre: "Málaga",
    precioM2: 2950,
    variacionAnual: 14.5,
    rentabilidadAlquiler: 5.8,
    historicoPrecios: [
      { year: "2015", precio: 1450 }, { year: "2016", precio: 1550 }, { year: "2017", precio: 1700 },
      { year: "2018", precio: 1850 }, { year: "2019", precio: 1950 }, { year: "2020", precio: 2050 },
      { year: "2021", precio: 2150 }, { year: "2022", precio: 2450 }, { year: "2023", precio: 2750 },
      { year: "2024", precio: 2950 }, { year: "2025", precio: 3150 }, { year: "2026", precio: 3300, proyeccion: true },
      { year: "2027", precio: 3450, proyeccion: true }, { year: "2028", precio: 3600, proyeccion: true }
    ],
    distritos: [
      { name: "Centro", precio: 3800 }, { name: "Este", precio: 3500 }, { name: "Teatinos", precio: 2800 },
      { name: "Carretera Cádiz", precio: 2600 }, { name: "Cruz Humilladero", precio: 2400 }, { name: "Bailén", precio: 2200 },
      { name: "Churriana", precio: 2000 }, { name: "Puerto Torre", precio: 1900 }
    ]
  },
  "alicante": {
    nombre: "Alicante",
    precioM2: 2100,
    variacionAnual: 12.1,
    rentabilidadAlquiler: 6.5,
    historicoPrecios: [
      { year: "2015", precio: 1100 }, { year: "2016", precio: 1150 }, { year: "2017", precio: 1250 },
      { year: "2018", precio: 1350 }, { year: "2019", precio: 1450 }, { year: "2020", precio: 1500 },
      { year: "2021", precio: 1550 }, { year: "2022", precio: 1750 }, { year: "2023", precio: 1950 },
      { year: "2024", precio: 2100 }, { year: "2025", precio: 2250 }, { year: "2026", precio: 2400, proyeccion: true },
      { year: "2027", precio: 2550, proyeccion: true }, { year: "2028", precio: 2700, proyeccion: true }
    ],
    distritos: [
      { name: "Centro", precio: 2900 }, { name: "Playa San Juan", precio: 2700 }, { name: "Ensanche", precio: 2400 },
      { name: "San Blas", precio: 1800 }, { name: "Florida", precio: 1600 }, { name: "Carolinas", precio: 1500 },
      { name: "Los Ángeles", precio: 1400 }, { name: "Virgen Remedio", precio: 1200 }
    ]
  },
  "sevilla": {
    nombre: "Sevilla",
    precioM2: 2350,
    variacionAnual: 7.8,
    rentabilidadAlquiler: 5.5,
    historicoPrecios: [
      { year: "2015", precio: 1500 }, { year: "2016", precio: 1550 }, { year: "2017", precio: 1650 },
      { year: "2018", precio: 1750 }, { year: "2019", precio: 1850 }, { year: "2020", precio: 1900 },
      { year: "2021", precio: 1950 }, { year: "2022", precio: 2100 }, { year: "2023", precio: 2250 },
      { year: "2024", precio: 2350 }, { year: "2025", precio: 2450 }, { year: "2026", precio: 2550, proyeccion: true },
      { year: "2027", precio: 2650, proyeccion: true }, { year: "2028", precio: 2750, proyeccion: true }
    ],
    distritos: [
      { name: "Casco Antiguo", precio: 3400 }, { name: "Triana", precio: 2800 }, { name: "Nervión", precio: 2700 },
      { name: "Los Remedios", precio: 2600 }, { name: "Macarena", precio: 2400 }, { name: "San Pablo", precio: 2100 },
      { name: "Este-Alcosa", precio: 1800 }, { name: "Cerro-Amate", precio: 1500 }
    ]
  },
  "zaragoza": {
    nombre: "Zaragoza",
    precioM2: 1750,
    variacionAnual: 4.2,
    rentabilidadAlquiler: 6.1,
    historicoPrecios: [
      { year: "2015", precio: 1250 }, { year: "2016", precio: 1300 }, { year: "2017", precio: 1350 },
      { year: "2018", precio: 1450 }, { year: "2019", precio: 1550 }, { year: "2020", precio: 1580 },
      { year: "2021", precio: 1600 }, { year: "2022", precio: 1650 }, { year: "2023", precio: 1700 },
      { year: "2024", precio: 1750 }, { year: "2025", precio: 1800 }, { year: "2026", precio: 1850, proyeccion: true },
      { year: "2027", precio: 1900, proyeccion: true }, { year: "2028", precio: 1950, proyeccion: true }
    ],
    distritos: [
      { name: "Centro", precio: 2400 }, { name: "Romareda", precio: 2200 }, { name: "Actur", precio: 2100 },
      { name: "Casco Histórico", precio: 1900 }, { name: "San José", precio: 1600 }, { name: "Delicias", precio: 1500 },
      { name: "Las Fuentes", precio: 1450 }, { name: "Torrero", precio: 1300 }
    ]
  },
  "bilbao": {
    nombre: "Bilbao",
    precioM2: 3250,
    variacionAnual: 3.5,
    rentabilidadAlquiler: 4.9,
    historicoPrecios: [
      { year: "2015", precio: 2550 }, { year: "2016", precio: 2650 }, { year: "2017", precio: 2750 },
      { year: "2018", precio: 2850 }, { year: "2019", precio: 2950 }, { year: "2020", precio: 3000 },
      { year: "2021", precio: 3050 }, { year: "2022", precio: 3100 }, { year: "2023", precio: 3180 },
      { year: "2024", precio: 3250 }, { year: "2025", precio: 3320 }, { year: "2026", precio: 3380, proyeccion: true },
      { year: "2027", precio: 3450, proyeccion: true }, { year: "2028", precio: 3520, proyeccion: true }
    ],
    distritos: [
      { name: "Abando", precio: 4500 }, { name: "Indautxu", precio: 4200 }, { name: "Deusto", precio: 3600 },
      { name: "Casco Viejo", precio: 3200 }, { name: "Begoña", precio: 2800 }, { name: "San Adrián", precio: 2600 },
      { name: "Rekalde", precio: 2500 }, { name: "Otxarkoaga", precio: 2100 }
    ]
  },
  "mallorca": {
    nombre: "Palma de Mallorca",
    precioM2: 4100,
    variacionAnual: 9.8,
    rentabilidadAlquiler: 5.0,
    historicoPrecios: [
      { year: "2015", precio: 1950 }, { year: "2016", precio: 2100 }, { year: "2017", precio: 2350 },
      { year: "2018", precio: 2650 }, { year: "2019", precio: 2900 }, { year: "2020", precio: 3050 },
      { year: "2021", precio: 3150 }, { year: "2022", precio: 3450 }, { year: "2023", precio: 3750 },
      { year: "2024", precio: 4100 }, { year: "2025", precio: 4350 }, { year: "2026", precio: 4600, proyeccion: true },
      { year: "2027", precio: 4850, proyeccion: true }, { year: "2028", precio: 5100, proyeccion: true }
    ],
    distritos: [
      { name: "Centre", precio: 5800 }, { name: "Ponent", precio: 4200 }, { name: "Llevant", precio: 3800 },
      { name: "Nord", precio: 3100 }, { name: "Platja de Palma", precio: 5200 }, { name: "Son Ferriol", precio: 2900 },
      { name: "Arenal", precio: 3500 }, { name: "Son Gotleu", precio: 2400 }
    ]
  }
};

const CustomTooltipLine = ({ active, payload, label }: any) => {
  if (active && payload && payload.length) {
    const data = payload[0].payload;
    return (
      <div className="bg-white dark:bg-slate-900 border border-border shadow-lg rounded-lg p-3">
        <p className="font-bold mb-1">{data.year} {data.proyeccion && <span className="text-xs font-normal text-amber-500 ml-2">(Proyección)</span>}</p>
        <p className="text-primary font-semibold">{data.precio} €/m²</p>
      </div>
    );
  }
  return null;
};

export default function Mercado() {
  const [ciudadSelec, setCiudadSelec] = useState("madrid");
  const data = ciudadesData[ciudadSelec as keyof typeof ciudadesData];

  return (
    <div className="min-h-screen flex flex-col bg-slate-50 dark:bg-slate-950">
      <Navbar />
      
      <main className="flex-1 py-12">
        <div className="container px-4 mx-auto max-w-7xl">
          <div className="mb-8 flex flex-col md:flex-row md:items-end justify-between gap-6">
            <div className="max-w-3xl">
              <h1 className="text-3xl md:text-5xl font-bold mb-4 font-display tracking-tight">Análisis del Mercado Inmobiliario</h1>
              <p className="text-muted-foreground text-lg">
                Histórico desde 2015 y proyecciones hasta 2028 para las principales ciudades españolas.
              </p>
            </div>
            
            <div className="w-full md:w-72 shrink-0">
              <Select value={ciudadSelec} onValueChange={setCiudadSelec}>
                <SelectTrigger className="h-14 bg-white dark:bg-slate-900 shadow-sm text-base rounded-xl font-medium border-primary/20 hover:border-primary/50 transition-colors">
                  <SelectValue placeholder="Selecciona una ciudad" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="madrid">Comunidad de Madrid</SelectItem>
                  <SelectItem value="barcelona">Barcelona Capital</SelectItem>
                  <SelectItem value="valencia">Valencia Capital</SelectItem>
                  <SelectItem value="malaga">Málaga Capital</SelectItem>
                  <SelectItem value="alicante">Alicante Capital</SelectItem>
                  <SelectItem value="sevilla">Sevilla Capital</SelectItem>
                  <SelectItem value="zaragoza">Zaragoza Capital</SelectItem>
                  <SelectItem value="bilbao">Bilbao Capital</SelectItem>
                  <SelectItem value="mallorca">Palma de Mallorca</SelectItem>
                </SelectContent>
              </Select>
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
            <Card className="bg-white dark:bg-slate-900 border-none shadow-sm hover:shadow-md transition-shadow">
              <CardContent className="pt-6">
                <div className="flex justify-between items-start">
                  <div>
                    <p className="text-sm font-medium text-muted-foreground mb-1 uppercase tracking-wider">Precio Medio m² (Actual)</p>
                    <h3 className="text-4xl font-display font-bold text-slate-800 dark:text-slate-100">{data.precioM2}€</h3>
                  </div>
                  <div className="h-12 w-12 bg-primary/10 rounded-xl flex items-center justify-center">
                    <MapPin className="h-6 w-6 text-primary" />
                  </div>
                </div>
              </CardContent>
            </Card>
            
            <Card className="bg-white dark:bg-slate-900 border-none shadow-sm hover:shadow-md transition-shadow">
              <CardContent className="pt-6">
                <div className="flex justify-between items-start">
                  <div>
                    <p className="text-sm font-medium text-muted-foreground mb-1 uppercase tracking-wider">Variación Interanual</p>
                    <h3 className="text-4xl font-display font-bold flex items-center gap-2 text-slate-800 dark:text-slate-100">
                      {data.variacionAnual > 0 ? "+" : ""}{data.variacionAnual}%
                      {data.variacionAnual > 0 ? <TrendingUp className="h-7 w-7 text-rose-500" /> : <TrendingDown className="h-7 w-7 text-emerald-500" />}
                    </h3>
                  </div>
                  <div className="h-12 w-12 bg-blue-500/10 rounded-xl flex items-center justify-center">
                    <TrendingUp className="h-6 w-6 text-blue-600" />
                  </div>
                </div>
              </CardContent>
            </Card>

            <Card className="bg-white dark:bg-slate-900 border-none shadow-sm hover:shadow-md transition-shadow">
              <CardContent className="pt-6">
                <div className="flex justify-between items-start">
                  <div>
                    <p className="text-sm font-medium text-muted-foreground mb-1 uppercase tracking-wider">Rentabilidad Alquiler Bruta</p>
                    <h3 className="text-4xl font-display font-bold text-emerald-600">{data.rentabilidadAlquiler}%</h3>
                  </div>
                  <div className="h-12 w-12 bg-emerald-500/10 rounded-xl flex items-center justify-center">
                    <Home className="h-6 w-6 text-emerald-600" />
                  </div>
                </div>
              </CardContent>
            </Card>
          </div>

          <div className="grid lg:grid-cols-12 gap-8 mb-8">
            <Card className="lg:col-span-8 shadow-sm">
              <CardHeader className="border-b border-border pb-6 bg-slate-50/50 dark:bg-slate-900/50">
                <CardTitle className="text-xl">Evolución Histórica y Proyección a 2028 ({data.nombre})</CardTitle>
                <CardDescription>
                  Basado en datos del Colegio de Registradores e idealista, con proyecciones algorítmicas basadas en inflación, escasez de oferta y demanda estructural.
                </CardDescription>
              </CardHeader>
              <CardContent className="pt-8">
                <div className="h-[350px] w-full">
                  <ResponsiveContainer width="100%" height="100%">
                    <LineChart data={data.historicoPrecios} margin={{ top: 20, right: 30, left: 0, bottom: 5 }}>
                      <CartesianGrid strokeDasharray="3 3" vertical={false} opacity={0.3} />
                      <XAxis 
                        dataKey="year" 
                        axisLine={false} 
                        tickLine={false} 
                        tick={{fill: 'hsl(var(--muted-foreground))', fontSize: 12}}
                        dy={10}
                      />
                      <YAxis 
                        axisLine={false} 
                        tickLine={false} 
                        domain={['dataMin - 300', 'dataMax + 300']} 
                        tick={{fill: 'hsl(var(--muted-foreground))', fontSize: 12}}
                        tickFormatter={(val) => `${val}€`}
                      />
                      <RechartsTooltip content={<CustomTooltipLine />} />
                      
                      {/* Línea principal hasta la actualidad */}
                      <Line 
                        type="monotone" 
                        dataKey={(d) => d.proyeccion ? null : d.precio} 
                        name="Histórico Real" 
                        stroke="hsl(var(--primary))" 
                        strokeWidth={3} 
                        dot={{ r: 4, strokeWidth: 2, fill: "white" }} 
                        activeDot={{ r: 6 }} 
                        connectNulls={true}
                      />
                      
                      {/* Línea de proyección (punteada/diferente color) */}
                      <Line 
                        type="monotone" 
                        dataKey={(d) => (parseInt(d.year) >= 2025 ? d.precio : null)} 
                        name="Proyección Estimada" 
                        stroke="hsl(var(--secondary))" 
                        strokeWidth={3} 
                        strokeDasharray="5 5"
                        dot={{ r: 4, strokeWidth: 2, fill: "white" }} 
                        activeDot={{ r: 6 }} 
                        connectNulls={true}
                      />
                      <Legend wrapperStyle={{paddingTop: '20px'}} />
                    </LineChart>
                  </ResponsiveContainer>
                </div>
                
                <div className="mt-6 p-4 bg-amber-50 dark:bg-amber-950/20 border border-amber-100 dark:border-amber-900/30 rounded-lg flex gap-3 text-sm text-amber-800 dark:text-amber-400">
                  <Info className="h-5 w-5 shrink-0" />
                  <p>
                    <strong>Nota sobre proyecciones:</strong> Los datos a partir de 2025 son estimaciones basadas en la tensión actual entre la falta de obra nueva y el aumento poblacional neto en grandes urbes. No constituyen asesoramiento financiero garantizado.
                  </p>
                </div>
              </CardContent>
            </Card>

            <Card className="lg:col-span-4 shadow-sm">
              <CardHeader className="border-b border-border pb-6 bg-slate-50/50 dark:bg-slate-900/50">
                <CardTitle className="text-xl">Distritos más demandados</CardTitle>
                <CardDescription>Precio €/m² por zona</CardDescription>
              </CardHeader>
              <CardContent className="pt-6">
                <div className="h-[380px] w-full">
                  <ResponsiveContainer width="100%" height="100%">
                    <BarChart data={data.distritos} layout="vertical" margin={{ top: 5, right: 30, left: 30, bottom: 5 }}>
                      <CartesianGrid strokeDasharray="3 3" horizontal={false} opacity={0.3} />
                      <XAxis type="number" hide />
                      <YAxis 
                        dataKey="name" 
                        type="category" 
                        axisLine={false} 
                        tickLine={false} 
                        tick={{fill: 'hsl(var(--foreground))', fontSize: 13, fontWeight: 500}} 
                        width={100} 
                      />
                      <RechartsTooltip 
                        cursor={{fill: 'hsl(var(--muted)/0.3)'}} 
                        formatter={(val: number) => [`${val} €/m²`, 'Precio medio']}
                        contentStyle={{ borderRadius: '8px', border: '1px solid hsl(var(--border))' }} 
                      />
                      <Bar 
                        dataKey="precio" 
                        fill="hsl(var(--primary))" 
                        radius={[0, 4, 4, 0]} 
                        barSize={20} 
                        label={{ position: 'right', fill: 'hsl(var(--muted-foreground))', fontSize: 12, formatter: (val: number) => `${val}€` }}
                      />
                    </BarChart>
                  </ResponsiveContainer>
                </div>
              </CardContent>
            </Card>
          </div>
          
          <LeadBanner />
        </div>
      </main>
      <Footer />
    </div>
  );
}