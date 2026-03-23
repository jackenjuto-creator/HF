import { Button } from "@/components/ui/button";
import { Calculator, ArrowRight } from "lucide-react";
import { Link } from "wouter";

export function LeadBanner() {
  return (
    <div className="bg-gradient-to-r from-primary to-blue-600 dark:from-primary/20 dark:to-blue-900/20 rounded-2xl p-8 shadow-xl border border-primary/20 mt-12 mb-8 relative overflow-hidden">
      {/* Elementos decorativos */}
      <div className="absolute top-0 right-0 -translate-y-1/2 translate-x-1/3 w-64 h-64 bg-white/10 rounded-full blur-3xl pointer-events-none"></div>
      <div className="absolute bottom-0 left-0 translate-y-1/2 -translate-x-1/3 w-48 h-48 bg-secondary/20 rounded-full blur-2xl pointer-events-none"></div>
      
      <div className="relative z-10 flex flex-col md:flex-row items-center justify-between gap-6">
        <div className="text-center md:text-left text-white max-w-2xl">
          <div className="inline-flex items-center rounded-full bg-white/20 px-3 py-1 text-xs font-medium text-white mb-3 backdrop-blur-sm">
            <span className="flex h-2 w-2 rounded-full bg-secondary mr-2"></span>
            Análisis gratuito y sin compromiso
          </div>
          <h3 className="text-2xl md:text-3xl font-bold mb-2 font-display">
            ¿Quieres saber si el banco te daría la hipoteca?
          </h3>
          <p className="text-primary-foreground/90 text-lg">
            Respondemos en 24h. Buscamos entre más de 15 bancos para conseguirte las mejores condiciones del mercado.
          </p>
        </div>
        
        <div className="w-full md:w-auto shrink-0 flex flex-col gap-3">
          <Button size="lg" className="w-full md:w-auto h-14 px-8 text-base bg-secondary hover:bg-secondary/90 text-secondary-foreground shadow-lg shadow-secondary/20 rounded-xl" asChild>
            <Link href="/mejor-hipoteca">
              Estudio gratuito
              <ArrowRight className="ml-2 h-5 w-5" />
            </Link>
          </Button>
          <p className="text-xs text-center text-white/60">Tardarás menos de 2 minutos</p>
        </div>
      </div>
    </div>
  );
}
