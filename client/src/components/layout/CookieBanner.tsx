import { useState, useEffect } from "react";
import { Link } from "wouter";
import { Button } from "@/components/ui/button";
import { Cookie } from "lucide-react";

export function CookieBanner() {
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    // Comprobar si ya se han aceptado o rechazado las cookies
    const cookieConsent = localStorage.getItem("cookie-consent");
    if (!cookieConsent) {
      setIsVisible(true);
    }
  }, []);

  const handleAccept = () => {
    localStorage.setItem("cookie-consent", "accepted");
    setIsVisible(false);
  };

  const handleReject = () => {
    localStorage.setItem("cookie-consent", "rejected");
    setIsVisible(false);
  };

  if (!isVisible) return null;

  return (
    <div className="fixed bottom-0 left-0 right-0 z-50 p-4 md:p-6 bg-slate-900 border-t border-slate-800 shadow-2xl animate-in slide-in-from-bottom-full duration-500">
      <div className="container mx-auto max-w-6xl">
        <div className="flex flex-col md:flex-row items-center justify-between gap-6">
          
          <div className="flex items-start gap-4 flex-1">
            <div className="bg-primary/20 p-2.5 rounded-full hidden sm:block shrink-0 mt-1">
              <Cookie className="h-6 w-6 text-primary" />
            </div>
            <div>
              <h3 className="text-white font-semibold text-lg mb-1">Aviso de Cookies</h3>
              <p className="text-slate-300 text-sm md:text-base leading-relaxed">
                Utilizamos cookies propias y de terceros para analizar nuestros servicios y mostrarte publicidad relacionada con tus preferencias en base a un perfil elaborado a partir de tus hábitos de navegación. 
                Puedes obtener más información en nuestra <Link href="/cookies" className="text-primary hover:underline font-medium">Política de Cookies</Link>.
              </p>
            </div>
          </div>
          
          <div className="flex flex-col sm:flex-row w-full md:w-auto gap-3 shrink-0">
            <Button 
              variant="outline" 
              onClick={handleReject}
              className="text-white border-slate-700 bg-slate-800 hover:bg-slate-700 hover:text-white"
            >
              Solo necesarias
            </Button>
            <Button 
              onClick={handleAccept}
              className="bg-primary hover:bg-primary/90 text-primary-foreground font-semibold px-8"
            >
              Aceptar todas
            </Button>
          </div>
          
        </div>
      </div>
    </div>
  );
}