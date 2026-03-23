import { Navbar } from "@/components/layout/Navbar";
import { Footer } from "@/components/layout/Footer";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip as RechartsTooltip, Legend, ResponsiveContainer, BarChart, Bar } from "recharts";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { MapPin, TrendingUp, TrendingDown, Euro } from "lucide-react";
import { useState } from "react";

// Datos mockeados del mercado español
const ciudadesData = {
  "madrid": {
    nombre: "Madrid (Capital)",
    precioM2: 4190,
    variacionAnual: 6.2,
    rentabilidadAlquiler: 4.8,
    historicoPrecios: [
      { year: "2019", precio: 3750 },
      { year: "2020", precio: 3820 },
      { year: "2021", precio: 3700 }, // Ligera bajada pandemia
      { year: "2022", precio: 3850 },
      { year: "2023", precio: 4050 },
      { year: "2024", precio: 4190 }
    ],
    distritos: [
      { name: "Salamanca", precio: 7500 },
      { name: "Centro", precio: 5900 },
      { name: "Chamberí", precio: 7200 },
      { name: "Retiro", precio: 6100 },
      { name: "Tetuán", precio: 5800 }
    ]
  },
  "barcelona": {
    nombre: "Barcelona (Capital)",
    precioM2: 4250,
    variacionAnual: 4.5,
    rentabilidadAlquiler: 5.1,
    historicoPrecios: [
      { year: "2019", precio: 3950 },
      { year: "2020", precio: 4000 },
      { year: "2021", precio: 3900 },
      { year: "2022", precio: 4050 },
      { year: "2023", precio: 4150 },
      { year: "2024", precio: 4250 }
    ],
    distritos: [
      { name: "Eixample", precio: 6100 },
      { name: "Sarrià", precio: 5800 },
      { name: "Gràcia", precio: 4900 },
      { name: "Les Corts", precio: 6200 },
      { name: "Ciutat Vella", precio: 4600 }
    ]
  },
  "valencia": {
    nombre: "Valencia (Capital)",
    precioM2: 2450,
    variacionAnual: 11.4,
    rentabilidadAlquiler: 6.2,
    historicoPrecios: [
      { year: "2019", precio: 1750 },
      { year: "2020", precio: 1820 },
      { year: "2021", precio: 1850 },
      { year: "2022", precio: 2050 },
      { year: "2023", precio: 2250 },
      { year: "2024", precio: 2450 }
    ],
    distritos: [
      { name: "Eixample", precio: 3400 },
      { name: "Ciutat Vella", precio: 3200 },
      { name: "El Pla del Real", precio: 2600 },
      { name: "Extramurs", precio: 2800 },
      { name: "Poblats Marítims", precio: 2400 }
    ]
  }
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
              <h1 className="text-3xl md:text-4xl font-bold mb-4">Análisis del Mercado Inmobiliario</h1>
              <p className="text-muted-foreground text-lg">
                Datos actualizados para que sepas si estás pagando un precio justo por tu futura casa.
              </p>
            </div>
            
            <div className="w-full md:w-64 shrink-0">
              <Select value={ciudadSelec} onValueChange={setCiudadSelec}>
                <SelectTrigger className="h-12 bg-white dark:bg-slate-900 shadow-sm text-base">
                  <SelectValue placeholder="Selecciona una ciudad" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="madrid">Madrid</SelectItem>
                  <SelectItem value="barcelona">Barcelona</SelectItem>
                  <SelectItem value="valencia">Valencia</SelectItem>
                </SelectContent>
              </Select>
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-8">
            <Card className="bg-white dark:bg-slate-900 border-none shadow-md">
              <CardContent className="pt-6">
                <div className="flex justify-between items-start">
                  <div>
                    <p className="text-sm font-medium text-muted-foreground mb-1">Precio Medio m²</p>
                    <h3 className="text-3xl font-display font-bold">{data.precioM2}€</h3>
                  </div>
                  <div className="h-10 w-10 bg-primary/10 rounded-full flex items-center justify-center">
                    <MapPin className="h-5 w-5 text-primary" />
                  </div>
                </div>
              </CardContent>
            </Card>
            
            <Card className="bg-white dark:bg-slate-900 border-none shadow-md">
              <CardContent className="pt-6">
                <div className="flex justify-between items-start">
                  <div>
                    <p className="text-sm font-medium text-muted-foreground mb-1">Variación Interanual</p>
                    <h3 className="text-3xl font-display font-bold flex items-center gap-2">
                      {data.variacionAnual > 0 ? "+" : ""}{data.variacionAnual}%
                      {data.variacionAnual > 0 ? <TrendingUp className="h-6 w-6 text-red-500" /> : <TrendingDown className="h-6 w-6 text-green-500" />}
                    </h3>
                  </div>
                  <div className="h-10 w-10 bg-blue-500/10 rounded-full flex items-center justify-center">
                    <TrendingUp className="h-5 w-5 text-blue-600" />
                  </div>
                </div>
              </CardContent>
            </Card>

            <Card className="bg-white dark:bg-slate-900 border-none shadow-md">
              <CardContent className="pt-6">
                <div className="flex justify-between items-start">
                  <div>
                    <p className="text-sm font-medium text-muted-foreground mb-1">Rentabilidad Alquiler Bruta</p>
                    <h3 className="text-3xl font-display font-bold text-emerald-600">{data.rentabilidadAlquiler}%</h3>
                  </div>
                  <div className="h-10 w-10 bg-emerald-500/10 rounded-full flex items-center justify-center">
                    <span className="font-bold text-emerald-600">€</span>
                  </div>
                </div>
              </CardContent>
            </Card>
          </div>

          <div className="grid lg:grid-cols-2 gap-8 mb-8">
            <Card>
              <CardHeader>
                <CardTitle>Evolución Histórica Precio m² ({data.nombre})</CardTitle>
                <CardDescription>Tendencia de los precios de compraventa en los últimos años</CardDescription>
              </CardHeader>
              <CardContent>
                <div className="h-[300px] w-full">
                  <ResponsiveContainer width="100%" height="100%">
                    <LineChart data={data.historicoPrecios} margin={{ top: 20, right: 30, left: 20, bottom: 5 }}>
                      <CartesianGrid strokeDasharray="3 3" vertical={false} opacity={0.3} />
                      <XAxis dataKey="year" axisLine={false} tickLine={false} />
                      <YAxis axisLine={false} tickLine={false} domain={['dataMin - 500', 'dataMax + 500']} />
                      <RechartsTooltip contentStyle={{ borderRadius: '8px', border: '1px solid hsl(var(--border))' }} />
                      <Line type="monotone" dataKey="precio" name="Precio/m² (€)" stroke="hsl(var(--primary))" strokeWidth={3} dot={{ r: 4, strokeWidth: 2 }} activeDot={{ r: 6 }} />
                    </LineChart>
                  </ResponsiveContainer>
                </div>
              </CardContent>
            </Card>

            <Card>
              <CardHeader>
                <CardTitle>Distritos más demandados</CardTitle>
                <CardDescription>Precio por metro cuadrado según la zona</CardDescription>
              </CardHeader>
              <CardContent>
                <div className="h-[300px] w-full">
                  <ResponsiveContainer width="100%" height="100%">
                    <BarChart data={data.distritos} layout="vertical" margin={{ top: 5, right: 30, left: 40, bottom: 5 }}>
                      <CartesianGrid strokeDasharray="3 3" horizontal={false} opacity={0.3} />
                      <XAxis type="number" hide />
                      <YAxis dataKey="name" type="category" axisLine={false} tickLine={false} tick={{fill: 'currentColor'}} width={100} />
                      <RechartsTooltip cursor={{fill: 'transparent'}} contentStyle={{ borderRadius: '8px', border: '1px solid hsl(var(--border))' }} />
                      <Bar dataKey="precio" name="Precio/m² (€)" fill="hsl(var(--secondary))" radius={[0, 4, 4, 0]} barSize={24} />
                    </BarChart>
                  </ResponsiveContainer>
                </div>
              </CardContent>
            </Card>
          </div>
          
        </div>
      </main>
      <Footer />
    </div>
  );
}
