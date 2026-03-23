import { useState } from "react";
import { Navbar } from "@/components/layout/Navbar";
import { Footer } from "@/components/layout/Footer";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Card, CardContent } from "@/components/ui/card";
import { Checkbox } from "@/components/ui/checkbox";
import { CheckCircle2, ShieldCheck, Zap, Users, TrendingDown } from "lucide-react";
import { Link } from "wouter";
import { useToast } from "@/hooks/use-toast";

export default function MejorHipoteca() {
  const { toast } = useToast();
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [success, setSuccess] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);
    
    // Simulate API call to CRM/Affiliate
    setTimeout(() => {
      setIsSubmitting(false);
      setSuccess(true);
      toast({
        title: "¡Solicitud enviada con éxito!",
        description: "Un asesor experto se pondrá en contacto contigo en las próximas 24h.",
      });
    }, 1500);
  };

  if (success) {
    return (
      <div className="min-h-screen flex flex-col bg-slate-50 dark:bg-slate-950">
        <Navbar />
        <main className="flex-1 flex items-center justify-center py-20 px-4">
          <Card className="max-w-md w-full border-green-200 bg-green-50/50 dark:bg-green-900/10 text-center shadow-xl">
            <CardContent className="pt-10 pb-10">
              <div className="w-20 h-20 bg-green-100 text-green-600 rounded-full flex items-center justify-center mx-auto mb-6">
                <CheckCircle2 className="w-10 h-10" />
              </div>
              <h2 className="text-2xl font-bold mb-4">¡Todo listo!</h2>
              <p className="text-muted-foreground mb-8">
                Hemos recibido tus datos correctamente. Nuestro equipo está analizando las mejores opciones del mercado para tu perfil y te contactaremos enseguida.
              </p>
              <Button asChild className="w-full h-12">
                <Link href="/">Volver a la página principal</Link>
              </Button>
            </CardContent>
          </Card>
        </main>
        <Footer />
      </div>
    );
  }

  return (
    <div className="min-h-screen flex flex-col bg-slate-50 dark:bg-slate-950">
      <Navbar />
      
      <main className="flex-1">
        {/* Banner Urgencia */}
        <div className="bg-secondary/10 border-b border-secondary/20 py-3 text-center px-4">
          <p className="text-sm font-medium text-secondary-foreground flex items-center justify-center gap-2">
            <Zap className="w-4 h-4 text-secondary" />
            <span className="text-secondary font-bold">Solo hoy:</span> Análisis de viabilidad gratuito. Hemos encontrado <span className="font-bold">3 bancos</span> con condiciones preferentes esta semana.
          </p>
        </div>

        <div className="container px-4 mx-auto max-w-6xl py-12 md:py-20">
          <div className="grid lg:grid-cols-2 gap-12 lg:gap-20 items-start">
            
            {/* Beneficios - Lado Izquierdo */}
            <div>
              <div className="mb-10">
                <div className="inline-flex items-center rounded-full bg-primary/10 px-3 py-1 text-sm font-medium text-primary mb-6">
                  Servicio 100% Gratuito
                </div>
                <h1 className="text-4xl md:text-5xl font-bold tracking-tight mb-6 leading-tight">
                  Encontramos la hipoteca que <span className="text-primary">los bancos no quieren que veas</span>
                </h1>
                <p className="text-xl text-muted-foreground">
                  Comparamos entre más de 15 entidades para conseguirte las mejores condiciones reales, sin letra pequeña.
                </p>
              </div>

              <div className="space-y-6 mb-10">
                <div className="flex gap-4">
                  <div className="flex-shrink-0 mt-1">
                    <div className="w-10 h-10 rounded-full bg-blue-100 dark:bg-blue-900/30 flex items-center justify-center text-blue-600 dark:text-blue-400">
                      <TrendingDown className="w-5 h-5" />
                    </div>
                  </div>
                  <div>
                    <h3 className="font-semibold text-lg">Ahorra hasta 30.000€</h3>
                    <p className="text-muted-foreground">Una diferencia del 0.5% en el interés supone miles de euros de ahorro a largo plazo.</p>
                  </div>
                </div>
                
                <div className="flex gap-4">
                  <div className="flex-shrink-0 mt-1">
                    <div className="w-10 h-10 rounded-full bg-green-100 dark:bg-green-900/30 flex items-center justify-center text-green-600 dark:text-green-400">
                      <ShieldCheck className="w-5 h-5" />
                    </div>
                  </div>
                  <div>
                    <h3 className="font-semibold text-lg">Cero compromisos</h3>
                    <p className="text-muted-foreground">Te enviamos el estudio gratis. Tú decides si quieres avanzar o no.</p>
                  </div>
                </div>

                <div className="flex gap-4">
                  <div className="flex-shrink-0 mt-1">
                    <div className="w-10 h-10 rounded-full bg-amber-100 dark:bg-amber-900/30 flex items-center justify-center text-amber-600 dark:text-amber-400">
                      <Users className="w-5 h-5" />
                    </div>
                  </div>
                  <div>
                    <h3 className="font-semibold text-lg">Asesor experto asignado</h3>
                    <p className="text-muted-foreground">Una persona real negociará por ti con los bancos para conseguir mejores condiciones.</p>
                  </div>
                </div>
              </div>

              {/* Prueba Social */}
              <div className="pt-8 border-t border-border flex items-center gap-4">
                <div className="flex -space-x-3">
                  <div className="w-10 h-10 rounded-full border-2 border-background bg-slate-200"></div>
                  <div className="w-10 h-10 rounded-full border-2 border-background bg-slate-300"></div>
                  <div className="w-10 h-10 rounded-full border-2 border-background bg-slate-400"></div>
                  <div className="w-10 h-10 rounded-full border-2 border-background bg-primary/20 flex items-center justify-center text-xs font-bold">+10k</div>
                </div>
                <div className="text-sm">
                  <p className="font-semibold">Más de 10.000 usuarios</p>
                  <p className="text-muted-foreground">ya han optimizado su hipoteca</p>
                </div>
              </div>
            </div>

            {/* Formulario - Lado Derecho */}
            <Card className="shadow-2xl border-primary/10 overflow-hidden">
              <div className="bg-primary p-6 text-white text-center">
                <h3 className="text-2xl font-bold font-display">Solicita tu estudio gratuito</h3>
                <p className="text-primary-foreground/80 text-sm mt-1">Tardarás menos de 1 minuto</p>
              </div>
              <CardContent className="p-6 md:p-8">
                <form onSubmit={handleSubmit} className="space-y-5">
                  <div className="space-y-2">
                    <Label htmlFor="nombre">Nombre completo</Label>
                    <Input id="nombre" placeholder="Ej. Laura García" required className="h-12" />
                  </div>
                  
                  <div className="grid grid-cols-2 gap-4">
                    <div className="space-y-2">
                      <Label htmlFor="telefono">Teléfono móvil</Label>
                      <Input id="telefono" type="tel" placeholder="600 000 000" required className="h-12" />
                    </div>
                    <div className="space-y-2">
                      <Label htmlFor="email">Email</Label>
                      <Input id="email" type="email" placeholder="tu@email.com" required className="h-12" />
                    </div>
                  </div>

                  <div className="w-full h-px bg-border my-4"></div>

                  <div className="grid grid-cols-2 gap-4">
                    <div className="space-y-2">
                      <Label htmlFor="precio">Precio Vivienda (€)</Label>
                      <Input id="precio" type="number" placeholder="150000" required className="h-12" />
                    </div>
                    <div className="space-y-2">
                      <Label htmlFor="ahorro">Tus ahorros (€)</Label>
                      <Input id="ahorro" type="number" placeholder="45000" required className="h-12" />
                    </div>
                  </div>

                  <div className="space-y-2">
                    <Label htmlFor="ingresos">Ingresos netos mensuales totales (€)</Label>
                    <Input id="ingresos" type="number" placeholder="Ej. 2500" required className="h-12" />
                    <p className="text-xs text-muted-foreground">Suma los ingresos de todos los titulares.</p>
                  </div>

                  <div className="flex items-start space-x-3 pt-4">
                    <Checkbox id="terms" required className="mt-1" />
                    <Label htmlFor="terms" className="text-xs text-muted-foreground font-normal leading-relaxed">
                      Acepto la <Link href="/privacidad" className="text-primary hover:underline">política de privacidad</Link> y doy mi consentimiento para que mis datos sean compartidos con entidades financieras asociadas para fines de estudio hipotecario.
                    </Label>
                  </div>

                  <Button 
                    type="submit" 
                    size="lg" 
                    className="w-full h-14 text-base mt-2 bg-secondary hover:bg-secondary/90 text-secondary-foreground shadow-lg font-bold"
                    disabled={isSubmitting}
                  >
                    {isSubmitting ? "Analizando perfil..." : "Quiero que me contacten con ofertas"}
                    {!isSubmitting && <ArrowRight className="w-5 h-5 ml-2" />}
                  </Button>
                  
                  <div className="text-center mt-4">
                    <span className="flex items-center justify-center text-xs text-muted-foreground gap-1">
                      <ShieldCheck className="w-3 h-3" /> Datos seguros y encriptados (RGPD)
                    </span>
                  </div>
                </form>
              </CardContent>
            </Card>

          </div>
        </div>
      </main>
      
      <Footer />
    </div>
  );
}

// Para usar el ArrowRight que olvidé importar arriba
import { ArrowRight } from "lucide-react";
