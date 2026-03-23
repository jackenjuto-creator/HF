import { Calculator, Scale, BookOpen, LineChart, ShieldCheck, Zap } from "lucide-react";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Link } from "wouter";

const features = [
  {
    title: "Calculadora de Hipoteca",
    description: "Simula tu cuota, cuadro de amortización y gastos de compraventa en minutos. Adaptado a la ley hipotecaria española.",
    icon: Calculator,
    color: "bg-blue-500/10 text-blue-600",
    link: "/calculadora-hipoteca"
  },
  {
    title: "Comparador de Opciones",
    description: "¿Fija, mixta o variable? ¿Comprar o alquilar? Toma decisiones basadas en números, no en intuiciones.",
    icon: Scale,
    color: "bg-emerald-500/10 text-emerald-600",
    link: "/comprar-vs-alquilar"
  },
  {
    title: "Análisis de Mercado",
    description: "Datos actualizados de precios por metro cuadrado y rentabilidad en las principales ciudades de España.",
    icon: LineChart,
    color: "bg-purple-500/10 text-purple-600",
    link: "/mercado"
  },
  {
    title: "Glosario y Educación",
    description: "TIN, TAE, Euríbor, novación... Traducimos la jerga bancaria a español fácil de entender.",
    icon: BookOpen,
    color: "bg-amber-500/10 text-amber-600",
    link: "/glosario"
  }
];

export function Features() {
  return (
    <section className="py-24 bg-slate-50 dark:bg-slate-900/50">
      <div className="container px-4 mx-auto">
        <div className="text-center max-w-3xl mx-auto mb-16">
          <h2 className="text-3xl md:text-4xl font-bold mb-4">Todo lo que necesitas para tu casa</h2>
          <p className="text-lg text-muted-foreground">
            Herramientas financieras avanzadas simplificadas para que entiendas la letra pequeña de tu futura hipoteca.
          </p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
          {features.map((feature, index) => (
            <Link key={index} href={feature.link}>
              <Card className="h-full border-border/50 hover:border-primary/50 transition-all duration-300 hover:shadow-lg hover:-translate-y-1 cursor-pointer bg-card group">
                <CardHeader>
                  <div className={`w-12 h-12 rounded-xl flex items-center justify-center mb-4 ${feature.color} group-hover:scale-110 transition-transform`}>
                    <feature.icon className="h-6 w-6" />
                  </div>
                  <CardTitle className="text-xl">{feature.title}</CardTitle>
                </CardHeader>
                <CardContent>
                  <CardDescription className="text-sm md:text-base">
                    {feature.description}
                  </CardDescription>
                </CardContent>
              </Card>
            </Link>
          ))}
        </div>
        
        <div className="mt-20 grid md:grid-cols-3 gap-8 border-t border-border pt-12">
          <div className="flex flex-col items-center text-center">
            <ShieldCheck className="h-10 w-10 text-primary mb-4" />
            <h3 className="font-semibold text-lg mb-2">Imparcialidad Total</h3>
            <p className="text-sm text-muted-foreground">No somos un banco. Nuestros cálculos son objetivos y transparentes.</p>
          </div>
          <div className="flex flex-col items-center text-center">
            <Zap className="h-10 w-10 text-secondary mb-4" />
            <h3 className="font-semibold text-lg mb-2">Resultados Rápidos</h3>
            <p className="text-sm text-muted-foreground">Obtén escenarios completos y cuadros de amortización en segundos.</p>
          </div>
          <div className="flex flex-col items-center text-center">
            <LineChart className="h-10 w-10 text-purple-500 mb-4" />
            <h3 className="font-semibold text-lg mb-2">Datos Actualizados</h3>
            <p className="text-sm text-muted-foreground">Tipos de interés, Euríbor y precios medios de vivienda al día.</p>
          </div>
        </div>
      </div>
    </section>
  );
}
