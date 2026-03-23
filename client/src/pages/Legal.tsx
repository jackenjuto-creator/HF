import { Navbar } from "@/components/layout/Navbar";
import { Footer } from "@/components/layout/Footer";
import { useRoute } from "wouter";

export default function Legal() {
  const [matchAviso] = useRoute("/aviso-legal");
  const [matchPrivacidad] = useRoute("/privacidad");
  const [matchCookies] = useRoute("/cookies");

  let title = "Aviso Legal";
  if (matchPrivacidad) title = "Política de Privacidad";
  if (matchCookies) title = "Política de Cookies";

  return (
    <div className="min-h-screen flex flex-col bg-slate-50 dark:bg-slate-950">
      <Navbar />
      
      <main className="flex-1 py-16">
        <div className="container px-4 mx-auto max-w-3xl">
          <div className="bg-white dark:bg-slate-900 rounded-2xl p-8 md:p-12 shadow-sm border border-border">
            <h1 className="text-3xl font-bold mb-8">{title}</h1>
            
            <div className="prose prose-slate dark:prose-invert max-w-none text-muted-foreground space-y-6">
              <p>
                <strong>Nota:</strong> Esta es una página de ejemplo. En un entorno real de producción, aquí se incluiría el texto legal completo redactado por un abogado para cumplir con el Reglamento General de Protección de Datos (RGPD) de la Unión Europea y la Ley de Servicios de la Sociedad de la Información (LSSI) de España.
              </p>

              <h2>1. Datos identificativos</h2>
              <p>
                En cumplimiento con el deber de información recogido en artículo 10 de la Ley 34/2002, de 11 de julio, de Servicios de la Sociedad de la Información y del Comercio Electrónico, a continuación se reflejan los siguientes datos: la empresa titular de dominio web es HipotecaFácil SL.
              </p>

              <h2>2. Uso de datos para finalidad comercial</h2>
              <p>
                Los datos recogidos en nuestros formularios (como el servicio "Mejor Hipoteca") tienen como finalidad el estudio de viabilidad hipotecaria. Al aceptar los términos, el usuario consiente que sus datos sean cedidos a <i>brokers</i> hipotecarios y entidades financieras partner (Ej: iAhorro, Housfy, Bancos nacionales) exclusivamente para buscarle la mejor oferta hipotecaria.
              </p>

              <h2>3. Derechos de los usuarios (ARCO)</h2>
              <p>
                En cualquier momento puede ejercer sus derechos de Acceso, Rectificación, Cancelación y Oposición sobre sus datos personales mediante comunicación escrita dirigida a privacidad@hipotecafacil.ejemplo.
              </p>
              
              <h2>4. Uso de Cookies</h2>
              <p>
                Esta web utiliza cookies propias y de terceros para fines analíticos (Google Analytics) y de rendimiento. Puede configurar su navegador para rechazar estas cookies.
              </p>
            </div>
          </div>
        </div>
      </main>
      
      <Footer />
    </div>
  );
}
