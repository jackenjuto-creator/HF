import { Button } from "@/components/ui/button";
import { Link } from "wouter";
import { ArrowRight } from "lucide-react";

const banks = [
  "Banco Santander", "BBVA", "CaixaBank", "Banco Sabadell", 
  "Bankinter", "Unicaja Banco", "Abanca", "Ibercaja",
  "Kutxabank", "ING", "Openbank", "EVO Banco",
  "MyInvestor", "Pibank", "Targobank"
];

export function BankLogos() {
  return (
    <section className="py-20 bg-slate-50 dark:bg-slate-900/30 overflow-hidden border-y border-border/50">
      <div className="container px-4 mx-auto mb-10 text-center">
        <h2 className="text-3xl md:text-4xl font-bold font-display max-w-3xl mx-auto tracking-tight">
          Consigue ofertas personalizadas de hasta <span className="text-primary">15 bancos</span> sin tener que solicitarlas una por una
        </h2>
        <p className="text-muted-foreground mt-4 text-lg">Nosotros negociamos por ti para que consigas las mejores condiciones del mercado</p>
      </div>

      <div className="relative flex overflow-x-hidden group">
        <div className="animate-marquee whitespace-nowrap flex items-center space-x-12 py-4">
          {[...banks, ...banks].map((bank, i) => (
            <div 
              key={i} 
              className="text-xl md:text-2xl font-bold text-slate-300 dark:text-slate-700 mx-8 uppercase tracking-widest whitespace-nowrap"
            >
              {bank}
            </div>
          ))}
        </div>

        {/* Gradientes para suavizar los bordes */}
        <div className="absolute top-0 bottom-0 left-0 w-32 bg-gradient-to-r from-slate-50 dark:from-slate-900/30 to-transparent z-10 pointer-events-none"></div>
        <div className="absolute top-0 bottom-0 right-0 w-32 bg-gradient-to-l from-slate-50 dark:from-slate-900/30 to-transparent z-10 pointer-events-none"></div>
      </div>

      <div className="text-center mt-12">
        <Button size="lg" className="h-14 px-8 text-base bg-secondary hover:bg-secondary/90 text-secondary-foreground shadow-lg rounded-xl" asChild>
          <Link href="/mejor-hipoteca">
            Estudio gratuito
            <ArrowRight className="ml-2 h-5 w-5" />
          </Link>
        </Button>
      </div>
    </section>
  );
}
