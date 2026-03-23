import { Button } from "@/components/ui/button";
import { Link } from "wouter";
import { ArrowRight } from "lucide-react";

import santanderImg from "@/assets/images/banks/santander.png";
import bbvaImg from "@/assets/images/banks/bbva.png";
import caixabankImg from "@/assets/images/banks/caixabank.png";
import sabadellImg from "@/assets/images/banks/sabadell.png";
import bankinterImg from "@/assets/images/banks/bankinter.png";
import unicajaImg from "@/assets/images/banks/unicaja.png";
import abancaImg from "@/assets/images/banks/abanca.png";
import ibercajaImg from "@/assets/images/banks/ibercaja.png";
import kutxabankImg from "@/assets/images/banks/kutxabank.png";
import ingImg from "@/assets/images/banks/ing.png";

const banks = [
  { name: "Santander", img: santanderImg },
  { name: "BBVA", img: bbvaImg },
  { name: "CaixaBank", img: caixabankImg },
  { name: "Sabadell", img: sabadellImg },
  { name: "Bankinter", img: bankinterImg },
  { name: "Unicaja", img: unicajaImg },
  { name: "Abanca", img: abancaImg },
  { name: "Ibercaja", img: ibercajaImg },
  { name: "Kutxabank", img: kutxabankImg },
  { name: "ING", img: ingImg }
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

      <div className="relative w-full overflow-hidden mt-16 group flex">
        {/* Usamos dos contenedores duplicados para el scroll infinito perfecto */}
        <div className="flex animate-marquee shrink-0 items-center space-x-16 px-8">
          {banks.map((bank, i) => (
            <div 
              key={`b1-${i}`} 
              className="flex items-center justify-center h-16 w-32 shrink-0 transition-transform hover:scale-110"
              title={bank.name}
            >
              <img src={bank.img} alt={`Logo de ${bank.name}`} className="h-full w-full object-contain drop-shadow-sm" />
            </div>
          ))}
        </div>
        <div className="flex animate-marquee shrink-0 items-center space-x-16 px-8">
          {banks.map((bank, i) => (
            <div 
              key={`b2-${i}`} 
              className="flex items-center justify-center h-16 w-32 shrink-0 transition-transform hover:scale-110"
              title={bank.name}
            >
              <img src={bank.img} alt={`Logo de ${bank.name}`} className="h-full w-full object-contain drop-shadow-sm" />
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
