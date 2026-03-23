import { Navbar } from "@/components/layout/Navbar";
import { Footer } from "@/components/layout/Footer";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Scale, ArrowUpDown, ArrowRight } from "lucide-react";
import { Link } from "wouter";

export default function Comparadores() {
  const tools = [
    {
      title: "Comprar vs Alquilar",
      description: "La eterna duda. Compara qué opción te hará más rico a largo plazo según tus números reales.",
      icon: Scale,
      link: "/comprar-vs-alquilar",
      color: "bg-emerald-500/10 text-emerald-600"
    },
    {
      title: "Hipoteca Fija vs Variable",
      description: "Simula diferentes escenarios del Euríbor para ver qué tipo de hipoteca te conviene más.",
      icon: ArrowUpDown,
      link: "/fija-vs-variable",
      color: "bg-amber-500/10 text-amber-600"
    }
  ];

  return (
    <div className="min-h-screen flex flex-col bg-slate-50 dark:bg-slate-950">
      <Navbar />
      
      <main className="flex-1 py-16">
        <div className="container px-4 mx-auto max-w-5xl">
          <div className="text-center mb-12">
            <h1 className="text-4xl font-bold mb-4">Comparadores Inteligentes</h1>
            <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
              Decisiones financieras basadas en matemáticas, no en opiniones de cuñados.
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
                      Abrir comparador <ArrowRight className="ml-2 h-4 w-4 group-hover:translate-x-1 transition-transform" />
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