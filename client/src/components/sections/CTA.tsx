import { Button } from "@/components/ui/button";
import { Calculator } from "lucide-react";
import { Link } from "wouter";

export function CTA() {
  return (
    <section className="py-24 relative overflow-hidden">
      <div className="absolute inset-0 bg-primary z-0"></div>
      
      {/* Pattern background */}
      <div className="absolute inset-0 opacity-10 pattern-dots z-0"></div>
      
      <div className="container px-4 mx-auto relative z-10">
        <div className="max-w-3xl mx-auto text-center">
          <h2 className="text-3xl md:text-5xl font-bold text-white mb-6">
            No dejes que el banco decida por ti
          </h2>
          <p className="text-xl text-primary-foreground/80 mb-10">
            Únete a miles de personas que ya han optimizado su hipoteca. Calcula tus opciones, compara y toma el control de tus finanzas hoy mismo.
          </p>
          
          <div className="flex flex-col sm:flex-row justify-center gap-4">
            <Button size="lg" className="h-14 px-8 text-base bg-secondary hover:bg-secondary/90 text-secondary-foreground shadow-xl rounded-xl" asChild>
              <Link href="/calculadora-hipoteca">
                <Calculator className="mr-2 h-5 w-5" />
                Iniciar Simulador Gratuito
              </Link>
            </Button>
            <Button size="lg" variant="outline" className="h-14 px-8 text-base bg-transparent text-white border-white/30 hover:bg-white/10 rounded-xl" asChild>
              <Link href="/mejor-hipoteca">
                Estudio de hipoteca personalizado
              </Link>
            </Button>
          </div>
          
          <p className="mt-8 text-sm text-primary-foreground/60">
            Sin compromisos. 100% gratuito. No somos una entidad bancaria.
          </p>
        </div>
      </div>
    </section>
  );
}
