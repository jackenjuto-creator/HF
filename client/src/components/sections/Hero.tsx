import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Calculator, ArrowRight, TrendingDown, PiggyBank, Home } from "lucide-react";
import { Link } from "wouter";
import heroHomeWebp from "@/assets/images/hero-home.webp";
import heroHomeImg from "@/assets/images/hero-home.png";

export function Hero() {
  return (
    <section className="relative pt-20 pb-24 md:pt-32 md:pb-32 overflow-hidden bg-gradient-to-b from-background via-slate-50/50 to-background dark:from-background dark:via-slate-900/20 dark:to-background">
      {/* Background decoration */}
      <div className="absolute top-0 right-0 -translate-y-12 translate-x-1/3 w-[800px] h-[600px] opacity-10 pointer-events-none">
        <div className="w-full h-full bg-primary/20 blur-[100px] rounded-full mix-blend-multiply" />
      </div>
      <div className="absolute top-40 left-0 -translate-x-1/3 w-[500px] h-[500px] opacity-10 pointer-events-none">
        <div className="w-full h-full bg-secondary/20 blur-[80px] rounded-full mix-blend-multiply" />
      </div>

      <div className="container px-4 mx-auto relative z-10">
        <div className="grid lg:grid-cols-2 gap-12 lg:gap-8 items-center">
          
          <div className="max-w-2xl">
            <div className="inline-flex items-center rounded-full border border-primary/20 bg-primary/5 px-3 py-1 text-sm font-medium text-primary mb-6">
              <span className="flex h-2 w-2 rounded-full bg-primary mr-2"></span>
              Plataforma 100% gratuita y transparente
            </div>
            
            <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold tracking-tight mb-6 leading-tight">
              Acierta con tu hipoteca y {" "}
              <span className="text-gradient">ahorra miles de euros</span>
            </h1>
            
            <p className="text-lg md:text-xl text-muted-foreground mb-8 leading-relaxed">
              Calculadoras avanzadas, comparativas reales del mercado español y educación financiera para tomar la decisión más importante de tu vida con seguridad.
            </p>
            
            <div className="flex flex-col sm:flex-row gap-4 mb-10">
              <Button size="lg" className="h-14 px-8 text-base bg-secondary hover:bg-secondary/90 text-secondary-foreground shadow-lg shadow-secondary/20 rounded-xl" asChild>
                <Link href="/calculadora-hipoteca">
                  <Calculator className="mr-2 h-5 w-5" />
                  Calcular mi hipoteca
                </Link>
              </Button>
              <Button size="lg" variant="outline" className="h-14 px-8 text-base rounded-xl bg-background/50 backdrop-blur-sm" asChild>
                <Link href="/comprar-vs-alquilar">
                  Comprar vs Alquilar
                  <ArrowRight className="ml-2 h-5 w-5" />
                </Link>
              </Button>
            </div>
            
            <div className="flex items-center gap-6 text-sm text-muted-foreground">
              <div className="flex items-center gap-2">
                <TrendingDown className="h-4 w-4 text-secondary" />
                <span>Simulaciones reales</span>
              </div>
              <div className="flex items-center gap-2">
                <PiggyBank className="h-4 w-4 text-secondary" />
                <span>Ahorro garantizado</span>
              </div>
            </div>
          </div>
          
          <div className="relative mx-auto w-full max-w-lg lg:max-w-none">
            {/* Main Image */}
            <div className="relative rounded-2xl overflow-hidden shadow-2xl border border-white/20">
              <div className="aspect-[4/3] w-full">
                <picture>
                  <source srcSet={heroHomeWebp} type="image/webp" />
                  <img
                    src={heroHomeImg}
                    alt="Familia feliz en su nueva casa moderna"
                    className="w-full h-full object-cover"
                    fetchPriority="high"
                    decoding="async"
                  />
                </picture>
              </div>
              <div className="absolute inset-0 bg-gradient-to-t from-black/40 to-transparent"></div>
            </div>
            
            {/* Floating Card 1 */}
            <Card className="absolute -left-6 lg:-left-12 top-10 glass border-0 shadow-xl w-48 animate-in fade-in slide-in-from-bottom-4 duration-700 delay-300">
              <CardContent className="p-4">
                <div className="flex items-center gap-3 mb-2">
                  <div className="h-8 w-8 rounded-full bg-primary/10 flex items-center justify-center">
                    <Home className="h-4 w-4 text-primary" />
                  </div>
                  <span className="font-semibold text-sm">Cuota Mensual</span>
                </div>
                <div className="text-2xl font-bold font-display">645€ <span className="text-sm text-muted-foreground font-normal">/mes</span></div>
                <div className="text-xs text-secondary font-medium mt-1 flex items-center">
                  <TrendingDown className="h-3 w-3 mr-1" />
                  -120€ vs tu banco
                </div>
              </CardContent>
            </Card>

            {/* Floating Card 2 */}
            <Card className="absolute -right-4 lg:-right-8 bottom-10 glass border-0 shadow-xl w-52 animate-in fade-in slide-in-from-bottom-4 duration-700 delay-500">
              <CardContent className="p-4">
                <p className="text-xs font-medium text-muted-foreground mb-1">Ahorro estimado a 30 años</p>
                <div className="text-2xl font-bold font-display text-secondary">+24.500€</div>
                <div className="w-full h-1.5 bg-secondary/20 rounded-full mt-3 overflow-hidden">
                  <div className="h-full bg-secondary w-3/4 rounded-full"></div>
                </div>
              </CardContent>
            </Card>
          </div>
          
        </div>
      </div>
    </section>
  );
}
