import { Navbar } from "@/components/layout/Navbar";
import { Footer } from "@/components/layout/Footer";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Search } from "lucide-react";
import { useState } from "react";

const terminos = [
  {
    termino: "TIN (Tipo de Interés Nominal)",
    definicion: "Es el porcentaje fijo que el banco te cobra por prestarte el dinero. Solo refleja el coste del dinero, no incluye gastos extra de la hipoteca.",
    categoria: "Tipos de interés"
  },
  {
    termino: "TAE (Tasa Anual Equivalente)",
    definicion: "El indicador más importante para comparar hipotecas. Incluye el TIN más todos los gastos asociados (comisiones, seguros obligatorios, gastos de apertura). Es el coste REAL y total de tu hipoteca.",
    categoria: "Tipos de interés"
  },
  {
    termino: "Euríbor",
    definicion: "Es el índice al que los bancos europeos se prestan dinero entre sí. Si tienes una hipoteca variable, tu cuota subirá o bajará dependiendo de cómo evolucione este indicador.",
    categoria: "Tipos de interés"
  },
  {
    termino: "Diferencial",
    definicion: "En las hipotecas variables (Euríbor + Diferencial), el diferencial es el porcentaje fijo que el banco suma al Euríbor como su margen de beneficio.",
    categoria: "Tipos de interés"
  },
  {
    termino: "Amortización",
    definicion: "El proceso de devolver el dinero prestado al banco. Parte de tu cuota mensual va a pagar intereses, y otra parte a devolver el capital prestado (amortizar).",
    categoria: "Operaciones"
  },
  {
    termino: "Novación",
    definicion: "Cambiar las condiciones de tu hipoteca actual con tu mismo banco (por ejemplo, pasar de tipo variable a fijo, o ampliar el plazo).",
    categoria: "Operaciones"
  },
  {
    termino: "Subrogación (de acreedor)",
    definicion: "Llevarte tu hipoteca a otro banco diferente porque te ofrece mejores condiciones (menor interés). No pagas impuestos por hacerlo, solo gastos de notaría/gestoría limitados por ley.",
    categoria: "Operaciones"
  },
  {
    termino: "Vinculaciones (Bonificaciones)",
    definicion: "Productos extra que el banco te pide contratar (seguro de hogar, vida, domiciliación de nómina) a cambio de bajarte el tipo de interés (TIN).",
    categoria: "Contratos"
  },
  {
    termino: "Comisión de apertura",
    definicion: "Lo que cobra el banco al inicio por las gestiones de formalizar el préstamo. Muchas hipotecas modernas ya no la cobran.",
    categoria: "Gastos"
  },
  {
    termino: "FEIN (Ficha Europea de Información Normalizada)",
    definicion: "El documento oficial que el banco tiene obligación de darte, donde vienen detalladas TODAS las condiciones de tu oferta hipotecaria. Es vinculante durante al menos 10 días.",
    categoria: "Documentos oficiales"
  }
];

export default function Diccionario() {
  const [searchTerm, setSearchTerm] = useState("");

  const terminosFiltrados = terminos.filter(t => 
    t.termino.toLowerCase().includes(searchTerm.toLowerCase()) || 
    t.definicion.toLowerCase().includes(searchTerm.toLowerCase())
  );

  return (
    <div className="min-h-screen flex flex-col bg-slate-50 dark:bg-slate-950">
      <Navbar />
      
      <main className="flex-1 py-12">
        <div className="container px-4 mx-auto max-w-4xl">
          <div className="mb-10 text-center">
            <h1 className="text-3xl md:text-5xl font-bold mb-4">Diccionario Financiero</h1>
            <p className="text-muted-foreground text-lg max-w-2xl mx-auto">
              Traducimos el "lenguaje de los banqueros" a español real. Entiende qué estás firmando sin necesidad de un máster en economía.
            </p>
          </div>

          <div className="relative mb-10 max-w-2xl mx-auto">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-5 w-5 text-muted-foreground" />
            <Input 
              type="text" 
              placeholder="Buscar un término (ej. TAE, Novación, Euríbor)..." 
              className="pl-10 h-14 text-base shadow-sm rounded-xl"
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
            />
          </div>

          <div className="space-y-4">
            {terminosFiltrados.length > 0 ? (
              terminosFiltrados.map((item, index) => (
                <Card key={index} className="border-border hover:border-primary/30 transition-colors">
                  <CardHeader className="pb-2">
                    <div className="flex justify-between items-start">
                      <CardTitle className="text-xl text-primary">{item.termino}</CardTitle>
                      <span className="text-xs bg-slate-100 dark:bg-slate-800 text-slate-600 dark:text-slate-300 px-2 py-1 rounded-full border">
                        {item.categoria}
                      </span>
                    </div>
                  </CardHeader>
                  <CardContent>
                    <p className="text-base leading-relaxed text-slate-700 dark:text-slate-300">
                      {item.definicion}
                    </p>
                  </CardContent>
                </Card>
              ))
            ) : (
              <div className="text-center py-12 text-muted-foreground">
                No se encontraron resultados para "{searchTerm}". Prueba con otra palabra.
              </div>
            )}
          </div>
        </div>
      </main>
      
      <Footer />
    </div>
  );
}
