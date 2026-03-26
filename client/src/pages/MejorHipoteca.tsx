import { useState } from "react";
import { Navbar } from "@/components/layout/Navbar";
import { Footer } from "@/components/layout/Footer";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Card, CardContent } from "@/components/ui/card";
import { Checkbox } from "@/components/ui/checkbox";
import { Progress } from "@/components/ui/progress";
import { CheckCircle2, ShieldCheck, ArrowRight, ArrowLeft, Home, User, Briefcase, Coins, PiggyBank } from "lucide-react";
import { Link } from "wouter";
import { useToast } from "@/hooks/use-toast";

// Opciones predefinidas para los pasos
const finalidadesCompra = ["Vivienda habitual", "Segunda residencia", "Inversión para alquilar"];
const estadosPropiedad = ["Buscando vivienda", "Tengo casa vista", "He firmado arras", "Me entregan las llaves pronto"];
const situacionesLaborales = ["Contrato indefinido", "Funcionario", "Autónomo/Freelance", "Contrato temporal", "Pensionista", "Otros"];

export default function MejorHipoteca() {
  const { toast } = useToast();
  const [step, setStep] = useState(1);
  const totalSteps = 6;
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [success, setSuccess] = useState(false);

  // Estado del formulario
  const [formData, setFormData] = useState({
    finalidad: "",
    estado: "",
    precio: "",
    ahorro: "",
    situacionLaboral: "",
    ingresos: "",
    nombre: "",
    email: "",
    telefono: "",
    terminos: false
  });

  const updateForm = (field: string, value: any) => {
    setFormData(prev => ({ ...prev, [field]: value }));
  };

  const nextStep = () => {
    if (step < totalSteps) setStep(step + 1);
  };

  const prevStep = () => {
    if (step > 1) setStep(step - 1);
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);
    try {
      const body = {
        nombre: formData.nombre,
        email: formData.email,
        telefono: formData.telefono,
        finalidad: formData.finalidad || null,
        estado: formData.estado || null,
        precio: formData.precio ? parseInt(formData.precio) : null,
        ahorro: formData.ahorro ? parseInt(formData.ahorro) : null,
        situacionLaboral: formData.situacionLaboral || null,
        ingresos: formData.ingresos ? parseInt(formData.ingresos) : null,
      };
      await fetch("/api/leads", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(body),
      });
      setSuccess(true);
      toast({
        title: "¡Solicitud enviada con éxito!",
        description: "Un asesor experto se pondrá en contacto contigo en las próximas 24h.",
      });
    } catch {
      toast({
        title: "Error al enviar",
        description: "Por favor inténtalo de nuevo.",
        variant: "destructive",
      });
    } finally {
      setIsSubmitting(false);
    }
  };

  const progressValue = (step / totalSteps) * 100;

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
              <h2 className="text-2xl font-bold mb-4">¡Todo listo, {formData.nombre}!</h2>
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
      
      <main className="flex-1 py-12 md:py-20 flex flex-col items-center">
        <div className="w-full max-w-2xl px-4">
          
          <div className="mb-8 text-center">
            <h1 className="text-3xl md:text-4xl font-bold tracking-tight mb-4">
              Encontramos tu mejor hipoteca
            </h1>
            <p className="text-muted-foreground">
              Completar este formulario te llevará menos de 2 minutos y te ahorrará miles de euros.
            </p>
          </div>

          <div className="mb-8">
            <div className="flex justify-between text-sm font-medium mb-2 text-muted-foreground">
              <span>Paso {step} de {totalSteps}</span>
              <span>{Math.round(progressValue)}%</span>
            </div>
            <Progress value={progressValue} className="h-2 bg-slate-200 dark:bg-slate-800" />
          </div>

          <Card className="shadow-xl border-border/50">
            <CardContent className="p-6 md:p-8">
              
              {/* Paso 1: Finalidad */}
              {step === 1 && (
                <div className="space-y-6 animate-in fade-in slide-in-from-right-4 duration-500">
                  <div className="text-center mb-6">
                    <div className="w-12 h-12 bg-primary/10 text-primary rounded-full flex items-center justify-center mx-auto mb-4">
                      <Home className="w-6 h-6" />
                    </div>
                    <h2 className="text-2xl font-bold">¿Para qué es la hipoteca?</h2>
                  </div>
                  
                  <div className="grid gap-3">
                    {finalidadesCompra.map((opcion) => (
                      <button
                        key={opcion}
                        onClick={() => {
                          updateForm("finalidad", opcion);
                          nextStep();
                        }}
                        className={`w-full text-left p-4 rounded-xl border-2 transition-all ${
                          formData.finalidad === opcion 
                            ? "border-primary bg-primary/5 shadow-sm" 
                            : "border-border hover:border-primary/50 hover:bg-slate-50 dark:hover:bg-slate-900/50"
                        }`}
                      >
                        <span className="font-medium text-lg">{opcion}</span>
                      </button>
                    ))}
                  </div>
                </div>
              )}

              {/* Paso 2: Estado de la compra */}
              {step === 2 && (
                <div className="space-y-6 animate-in fade-in slide-in-from-right-4 duration-500">
                  <div className="text-center mb-6">
                    <div className="w-12 h-12 bg-primary/10 text-primary rounded-full flex items-center justify-center mx-auto mb-4">
                      <Home className="w-6 h-6" />
                    </div>
                    <h2 className="text-2xl font-bold">¿En qué punto estás?</h2>
                  </div>
                  
                  <div className="grid gap-3">
                    {estadosPropiedad.map((opcion) => (
                      <button
                        key={opcion}
                        onClick={() => {
                          updateForm("estado", opcion);
                          nextStep();
                        }}
                        className={`w-full text-left p-4 rounded-xl border-2 transition-all ${
                          formData.estado === opcion 
                            ? "border-primary bg-primary/5 shadow-sm" 
                            : "border-border hover:border-primary/50 hover:bg-slate-50 dark:hover:bg-slate-900/50"
                        }`}
                      >
                        <span className="font-medium text-lg">{opcion}</span>
                      </button>
                    ))}
                  </div>
                </div>
              )}

              {/* Paso 3: Números (Precio y Ahorro) */}
              {step === 3 && (
                <div className="space-y-6 animate-in fade-in slide-in-from-right-4 duration-500">
                  <div className="text-center mb-6">
                    <div className="w-12 h-12 bg-primary/10 text-primary rounded-full flex items-center justify-center mx-auto mb-4">
                      <PiggyBank className="w-6 h-6" />
                    </div>
                    <h2 className="text-2xl font-bold">Hablemos de números</h2>
                  </div>
                  
                  <div className="space-y-5">
                    <div className="space-y-2">
                      <Label htmlFor="precio" className="text-base">Precio de la vivienda estimada (€)</Label>
                      <Input 
                        id="precio" 
                        type="number" 
                        placeholder="Ej. 200000" 
                        className="h-14 text-lg"
                        value={formData.precio}
                        onChange={(e) => updateForm("precio", e.target.value)}
                        autoFocus
                      />
                    </div>
                    
                    <div className="space-y-2">
                      <Label htmlFor="ahorro" className="text-base">Ahorro aportado (para entrada y gastos) (€)</Label>
                      <Input 
                        id="ahorro" 
                        type="number" 
                        placeholder="Ej. 60000" 
                        className="h-14 text-lg"
                        value={formData.ahorro}
                        onChange={(e) => updateForm("ahorro", e.target.value)}
                      />
                      <p className="text-xs text-muted-foreground mt-1">
                        Suele ser necesario al menos el 30% del valor de la casa.
                      </p>
                    </div>

                    <Button 
                      className="w-full h-14 text-lg mt-4 bg-primary hover:bg-primary/90" 
                      disabled={!formData.precio || !formData.ahorro}
                      onClick={nextStep}
                    >
                      Continuar <ArrowRight className="ml-2 w-5 h-5" />
                    </Button>
                  </div>
                </div>
              )}

              {/* Paso 4: Situación Laboral */}
              {step === 4 && (
                <div className="space-y-6 animate-in fade-in slide-in-from-right-4 duration-500">
                  <div className="text-center mb-6">
                    <div className="w-12 h-12 bg-primary/10 text-primary rounded-full flex items-center justify-center mx-auto mb-4">
                      <Briefcase className="w-6 h-6" />
                    </div>
                    <h2 className="text-2xl font-bold">Situación Laboral</h2>
                    <p className="text-muted-foreground mt-2">Del titular con mayores ingresos</p>
                  </div>
                  
                  <div className="grid gap-3">
                    {situacionesLaborales.map((opcion) => (
                      <button
                        key={opcion}
                        onClick={() => {
                          updateForm("situacionLaboral", opcion);
                          nextStep();
                        }}
                        className={`w-full text-left p-4 rounded-xl border-2 transition-all ${
                          formData.situacionLaboral === opcion 
                            ? "border-primary bg-primary/5 shadow-sm" 
                            : "border-border hover:border-primary/50 hover:bg-slate-50 dark:hover:bg-slate-900/50"
                        }`}
                      >
                        <span className="font-medium text-lg">{opcion}</span>
                      </button>
                    ))}
                  </div>
                </div>
              )}

              {/* Paso 5: Ingresos */}
              {step === 5 && (
                <div className="space-y-6 animate-in fade-in slide-in-from-right-4 duration-500">
                  <div className="text-center mb-6">
                    <div className="w-12 h-12 bg-primary/10 text-primary rounded-full flex items-center justify-center mx-auto mb-4">
                      <Coins className="w-6 h-6" />
                    </div>
                    <h2 className="text-2xl font-bold">Ingresos mensuales</h2>
                  </div>
                  
                  <div className="space-y-5">
                    <div className="space-y-2">
                      <Label htmlFor="ingresos" className="text-base">Ingresos netos de todos los titulares (€/mes)</Label>
                      <Input 
                        id="ingresos" 
                        type="number" 
                        placeholder="Ej. 3500" 
                        className="h-14 text-lg"
                        value={formData.ingresos}
                        onChange={(e) => updateForm("ingresos", e.target.value)}
                        autoFocus
                      />
                      <p className="text-sm text-muted-foreground mt-2 bg-blue-50 dark:bg-blue-900/20 p-3 rounded-lg border border-blue-100 dark:border-blue-800/30">
                        Sumar las nóminas netas (lo que llega al banco) de las personas que pedirán la hipoteca juntas.
                      </p>
                    </div>

                    <Button 
                      className="w-full h-14 text-lg mt-4 bg-primary hover:bg-primary/90" 
                      disabled={!formData.ingresos}
                      onClick={nextStep}
                    >
                      Continuar <ArrowRight className="ml-2 w-5 h-5" />
                    </Button>
                  </div>
                </div>
              )}

              {/* Paso 6: Contacto (Final) */}
              {step === 6 && (
                <div className="space-y-6 animate-in fade-in slide-in-from-right-4 duration-500">
                  <div className="text-center mb-6">
                    <div className="w-12 h-12 bg-secondary/10 text-secondary rounded-full flex items-center justify-center mx-auto mb-4">
                      <User className="w-6 h-6" />
                    </div>
                    <h2 className="text-2xl font-bold">¡Último paso!</h2>
                    <p className="text-muted-foreground mt-2">¿Dónde te enviamos tu estudio personalizado?</p>
                  </div>
                  
                  <form onSubmit={handleSubmit} className="space-y-5">
                    <div className="space-y-2">
                      <Label htmlFor="nombre">Nombre completo</Label>
                      <Input 
                        id="nombre" 
                        placeholder="Ej. Laura García" 
                        required 
                        className="h-12"
                        value={formData.nombre}
                        onChange={(e) => updateForm("nombre", e.target.value)}
                      />
                    </div>
                    
                    <div className="grid sm:grid-cols-2 gap-4">
                      <div className="space-y-2">
                        <Label htmlFor="telefono">Teléfono móvil</Label>
                        <Input 
                          id="telefono" 
                          type="tel" 
                          placeholder="600 000 000" 
                          required 
                          className="h-12"
                          value={formData.telefono}
                          onChange={(e) => updateForm("telefono", e.target.value)}
                        />
                      </div>
                      <div className="space-y-2">
                        <Label htmlFor="email">Email</Label>
                        <Input 
                          id="email" 
                          type="email" 
                          placeholder="tu@email.com" 
                          required 
                          className="h-12"
                          value={formData.email}
                          onChange={(e) => updateForm("email", e.target.value)}
                        />
                      </div>
                    </div>

                    <div className="flex items-start space-x-3 pt-4">
                      <Checkbox 
                        id="terms" 
                        required 
                        className="mt-1"
                        checked={formData.terminos}
                        onCheckedChange={(checked) => updateForm("terminos", !!checked)}
                      />
                      <Label htmlFor="terms" className="text-xs text-muted-foreground font-normal leading-relaxed">
                        Acepto la <Link href="/privacidad" className="text-primary hover:underline">política de privacidad</Link> y doy mi consentimiento para que mis datos sean compartidos con entidades financieras asociadas para fines de estudio hipotecario.
                      </Label>
                    </div>

                    <Button 
                      type="submit" 
                      size="lg" 
                      className="w-full h-14 text-lg mt-4 bg-secondary hover:bg-secondary/90 text-secondary-foreground shadow-lg font-bold"
                      disabled={isSubmitting || !formData.terminos}
                    >
                      {isSubmitting ? "Analizando perfil y enviando..." : "Quiero ver mis opciones reales"}
                      {!isSubmitting && <ArrowRight className="w-5 h-5 ml-2" />}
                    </Button>
                    
                    <div className="text-center mt-2">
                      <span className="flex items-center justify-center text-xs text-muted-foreground gap-1">
                        <ShieldCheck className="w-3 h-3" /> Datos seguros y encriptados (RGPD)
                      </span>
                    </div>
                  </form>
                </div>
              )}
            </CardContent>
            
            {/* Botón Volver */}
            {step > 1 && (
              <div className="px-6 pb-6 pt-0 bg-transparent border-t-0 border-border/50">
                <Button 
                  variant="ghost" 
                  onClick={prevStep}
                  disabled={isSubmitting}
                  className="text-muted-foreground hover:text-foreground"
                >
                  <ArrowLeft className="w-4 h-4 mr-2" /> Volver al paso anterior
                </Button>
              </div>
            )}
          </Card>
          
        </div>
      </main>
      
      <Footer />
    </div>
  );
}
