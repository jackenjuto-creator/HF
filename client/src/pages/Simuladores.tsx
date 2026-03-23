import { Navbar } from "@/components/layout/Navbar";
import { Footer } from "@/components/layout/Footer";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Calculator, Percent, ArrowRight } from "lucide-react";
import { Link } from "wouter";

export default function Simuladores() {
  const tools = [
    {
      title: "Calculadora de Hipoteca",
      description: "Calcula tu cuota mensual y el cuadro de amortización completo de tu hipoteca.",
      icon: Calculator,
      link: "/calculadora-hipoteca",
      color: "bg-blue-500/10 text-blue-600"
    },
    {
      title: "Calculadora de Gastos de Compraventa",
      description: "Descubre exactamente cuánto dinero necesitas tener ahorrado para los impuestos y notaría.",
      icon: Percent,
      link: "/calculadora-hipoteca", // Usamos la misma página por ahora
      color: "bg-purple-500/10 text-purple-600"
    }
  ];

  return (
    <div className="min-h-screen flex flex-col bg-slate-50 dark:bg-slate-950">
      <Navbar />
      
      <main className="flex-1 py-16">
        <div className="container px-4 mx-auto max-w-5xl">
          <div className="text-center mb-12">
            <h1 className="text-4xl font-bold mb-4">Simuladores Financieros</h1>
            <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
              Haz los números antes de ir al banco. Nuestras calculadoras te dan resultados exactos al céntimo.
            </p>
          </div>

          <div className="grid md:grid-cols-2 gap-6">
            {tools.map((tool, idx) => (
              <Link key={idx} href={tool.link}>
                <Card className="h-full border-border/50 hover:border-primary/50 transition-all duration-300 hover:shadow-lg hover:-translate-y-1 cursor-pointer group bg-white dark:bg-slate-900">
                  <CardHeader>
                    <div className={`w-12 h-12 rounded-xl flex items-center justify-center mb-4 ${tool.color} group-hover:scale-110 transition-transform`}>
                      <tool.icon className="h-6 w-6" />
                    </div>
                    <CardTitle className="text-2xl">{tool.title}</CardTitle>
                  </CardHeader>
                  <CardContent className="flex flex-col justify-between flex-1">
                    <CardDescription className="text-base mb-6">
                      {tool.description}
                    </CardDescription>
                    <div className="flex items-center text-primary font-medium">
                      Probar simulador <ArrowRight className="ml-2 h-4 w-4 group-hover:translate-x-1 transition-transform" />
                    </div>
                  </CardContent>
                </Card>
              </Link>
            ))}
          </div>
        </div>
      </main>
      
      <Footer />
    </div>
  );
}