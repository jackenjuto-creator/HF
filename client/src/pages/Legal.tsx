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
        <div className="container px-4 mx-auto max-w-4xl">
          <div className="bg-white dark:bg-slate-900 rounded-2xl p-8 md:p-12 shadow-sm border border-border">
            <h1 className="text-4xl font-bold mb-8 font-display tracking-tight">{title}</h1>
            
            <div className="prose prose-lg prose-slate dark:prose-invert max-w-none text-muted-foreground space-y-6">
              
              {matchAviso && (
                <>
                  <p>
                    El presente Aviso Legal regula el acceso, navegación y uso del sitio web <strong>HipotecaFácil</strong>, titularidad de HipotecaFácil Tech S.L. (en adelante, "el Titular"), con NIF B-12345678, domicilio social en Paseo de la Castellana 15, 28046, Madrid, y correo electrónico de contacto: legal@hipotecafacil.es.
                  </p>
                  <h2>1. Finalidad del Sitio Web</h2>
                  <p>
                    HipotecaFácil proporciona herramientas de simulación financiera, calculadoras hipotecarias y servicios de comparación gratuitos. Asimismo, facilita a los usuarios la posibilidad de solicitar estudios personalizados conectándolos con entidades bancarias y <i>brokers</i> hipotecarios registrados bajo la Ley 5/2019 reguladora de los contratos de crédito inmobiliario.
                  </p>
                  <h2>2. Condiciones de Uso</h2>
                  <p>
                    El acceso a la web otorga la condición de Usuario e implica la aceptación plena de este Aviso Legal. El Usuario se compromete a usar los contenidos de forma lícita, no utilizándolos para incurrir en actividades ilícitas o contrarias a la buena fe y al orden público.
                  </p>
                  <h2>3. Exención de Responsabilidad</h2>
                  <p>
                    Los resultados de las calculadoras y simuladores ofrecidos en este portal son estrictamente informativos y orientativos. No constituyen en ningún caso una oferta vinculante por parte de HipotecaFácil ni de las entidades bancarias asociadas. HipotecaFácil no se hace responsable de las decisiones financieras tomadas por los usuarios basadas en las estimaciones del portal.
                  </p>
                  <h2>4. Propiedad Intelectual e Industrial</h2>
                  <p>
                    Todos los contenidos del sitio web (textos, gráficos, logotipos, diseño, código fuente, etc.) son propiedad exclusiva del Titular o de terceros que han autorizado su uso, quedando expresamente prohibida su reproducción, distribución o comunicación pública sin autorización expresa.
                  </p>
                </>
              )}

              {matchPrivacidad && (
                <>
                  <p>
                    En <strong>HipotecaFácil</strong> estamos comprometidos con la protección de tu privacidad y el cumplimiento del Reglamento General de Protección de Datos (RGPD) y la Ley Orgánica 3/2018 (LOPDGDD).
                  </p>
                  <h2>1. Responsable del Tratamiento</h2>
                  <p>
                    El responsable del tratamiento de los datos recabados a través de esta web es HipotecaFácil Tech S.L., con correo electrónico DPO@hipotecafacil.es.
                  </p>
                  <h2>2. Datos Recabados y Finalidad</h2>
                  <ul>
                    <li><strong>Herramientas de simulación:</strong> Los datos introducidos (precio, ingresos, ahorros) se procesan de forma anónima durante la sesión para devolver el resultado. No se almacenan.</li>
                    <li><strong>Formulario "Mejor Hipoteca":</strong> Recabamos Nombre, Email, Teléfono e información financiera (ingresos, precio vivienda, ahorros) con el objetivo exclusivo de realizar un análisis de viabilidad y contactar al usuario para ofrecerle ofertas hipotecarias personalizadas.</li>
                    <li><strong>Suscripción (Newsletter):</strong> Al facilitar tu email, te enviamos novedades del sector inmobiliario.</li>
                  </ul>
                  <h2>3. Legitimación y Conservación</h2>
                  <p>
                    La base legal para el tratamiento es el <strong>consentimiento expreso</strong> del usuario. Los datos del formulario de contacto se conservarán durante un máximo de 2 años desde el último contacto, o hasta que el usuario solicite su supresión.
                  </p>
                  <h2>4. Cesión de Datos a Terceros</h2>
                  <p>
                    Para cumplir con la finalidad del servicio "Mejor Hipoteca", y siempre con la autorización explícita previa del usuario mediante casilla de verificación (checkbox), los datos podrán ser cedidos a intermediarios de crédito inmobiliario autorizados por el Banco de España y a entidades bancarias partners, con el único fin de presentar ofertas de financiación.
                  </p>
                  <h2>5. Tus Derechos (ARCO)</h2>
                  <p>
                    Tienes derecho a obtener confirmación sobre si estamos tratando tus datos. Puedes ejercer tus derechos de acceso, rectificación, supresión, limitación, portabilidad y oposición enviando un correo a privacidad@hipotecafacil.es adjuntando copia de tu DNI.
                  </p>
                </>
              )}

              {matchCookies && (
                <>
                  <p>
                    Una cookie es un pequeño fichero de texto que se almacena en su navegador cuando visita nuestra página web. Su utilidad es que la web sea capaz de recordar su visita cuando vuelva a navegar por esa página.
                  </p>
                  <h2>1. Tipos de Cookies que utilizamos</h2>
                  <ul>
                    <li><strong>Cookies técnicas (Obligatorias):</strong> Son aquellas necesarias para la navegación y el buen funcionamiento de la página web (por ejemplo, para controlar el tráfico y la comunicación de datos, o compartir contenidos en redes sociales).</li>
                    <li><strong>Cookies de personalización:</strong> Permiten al usuario acceder al servicio con características predefinidas en función de criterios como el idioma o el tipo de navegador.</li>
                    <li><strong>Cookies de análisis (Google Analytics):</strong> Son aquellas que nos permiten cuantificar el número de usuarios y así realizar la medición y análisis estadístico de la utilización que hacen los usuarios de los servicios ofertados (páginas más visitadas, tiempo de permanencia).</li>
                    <li><strong>Cookies publicitarias:</strong> Permiten la gestión eficaz de los espacios publicitarios. Podemos utilizar redes de afiliación que instalan cookies para rastrear las ventas originadas desde nuestro portal.</li>
                  </ul>
                  <h2>2. ¿Cómo gestionar o desactivar las Cookies?</h2>
                  <p>
                    Usted puede permitir, bloquear o eliminar las cookies instaladas en su equipo mediante la configuración de las opciones del navegador instalado en su ordenador. A continuación le ofrecemos enlaces con información sobre cómo gestionar las cookies en los navegadores más habituales:
                  </p>
                  <ul>
                    <li><strong>Google Chrome:</strong> Configuración - Privacidad y seguridad - Cookies y otros datos de sitios.</li>
                    <li><strong>Mozilla Firefox:</strong> Opciones - Privacidad & Seguridad - Cookies y datos del sitio.</li>
                    <li><strong>Safari:</strong> Opciones - Privacidad - Rastreo de sitios web.</li>
                    <li><strong>Microsoft Edge:</strong> Configuración - Cookies y permisos de sitio.</li>
                  </ul>
                  <h2>3. Actualización de la Política</h2>
                  <p>
                    Podemos actualizar la Política de Cookies de nuestro Sitio Web, por ello le recomendamos revisar esta política cada vez que acceda a fin de estar adecuadamente informado.
                  </p>
                </>
              )}

            </div>
          </div>
        </div>
      </main>
      
      <Footer />
    </div>
  );
}
