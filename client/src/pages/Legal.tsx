import { Navbar } from "@/components/layout/Navbar";
import { Footer } from "@/components/layout/Footer";
import { useRoute, Link } from "wouter";

export default function Legal() {
  const [matchAviso] = useRoute("/aviso-legal");
  const [matchPrivacidad] = useRoute("/privacidad");
  const [matchCookies] = useRoute("/cookies");

  let title = "Aviso Legal y Condiciones de Uso";
  if (matchPrivacidad) title = "Política de Privacidad y Protección de Datos";
  if (matchCookies) title = "Política de Cookies";

  return (
    <div className="min-h-screen flex flex-col bg-slate-50 dark:bg-slate-950">
      <Navbar />
      
      <main className="flex-1 py-16">
        <div className="container px-4 mx-auto max-w-5xl">
          
          {/* Breadcrumbs */}
          <nav className="flex text-sm text-muted-foreground mb-8" aria-label="Breadcrumb">
            <ol className="inline-flex items-center space-x-1 md:space-x-3">
              <li className="inline-flex items-center">
                <Link href="/" className="hover:text-primary transition-colors">Inicio</Link>
              </li>
              <li>
                <div className="flex items-center">
                  <svg className="w-3 h-3 mx-1" aria-hidden="true" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 6 10">
                    <path stroke="currentColor" strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="m1 9 4-4-4-4"/>
                  </svg>
                  <span className="ml-1 md:ml-2 text-slate-800 dark:text-slate-200 font-medium">{title}</span>
                </div>
              </li>
            </ol>
          </nav>

          <div className="bg-white dark:bg-slate-900 rounded-2xl p-8 md:p-14 md:px-16 shadow-sm border border-border">
            <h1 className="text-3xl md:text-5xl font-bold mb-12 font-display tracking-tight text-foreground border-b border-border pb-8">{title}</h1>
            
            <div className="prose prose-lg prose-slate dark:prose-invert max-w-none text-slate-600 dark:text-slate-300 text-justify">
              
              {matchAviso && (
                <>
                  <p className="lead text-xl mb-8 font-medium">
                    El presente documento establece las Condiciones Generales de Uso, las políticas de acceso y las directrices legales que regulan la utilización del portal web <strong>HipotecaFácil</strong>, titularidad de HipotecaFácil Tech S.L. Le rogamos encarecidamente que proceda a la lectura minuciosa de este documento antes de hacer uso de las herramientas y servicios proporcionados en la plataforma.
                  </p>
                  
                  <h2>TÍTULO I: INFORMACIÓN GENERAL Y DATOS REGISTRALES</h2>
                  <p>En estricto cumplimiento de lo dispuesto en el artículo 10 de la Ley 34/2002, de 11 de julio, de Servicios de la Sociedad de la Información y de Comercio Electrónico (en adelante, LSSI-CE), así como en el resto de la normativa aplicable de carácter nacional y comunitaria, se procede a la identificación pública, inequívoca y transparente del prestador de servicios de la sociedad de la información que opera este dominio:</p>
                  <ul className="bg-slate-50 dark:bg-slate-800/50 p-6 rounded-lg border border-slate-100 dark:border-slate-800 list-none space-y-3">
                    <li><strong>Razón Social del Titular:</strong> HipotecaFácil Tech S.L. (en adelante, "El Titular" o "La Empresa").</li>
                    <li><strong>Número de Identificación Fiscal (NIF):</strong> B-12345678.</li>
                    <li><strong>Domicilio Social Principal:</strong> Paseo de la Castellana 15, Planta 4, Código Postal 28046, Madrid, España.</li>
                    <li><strong>Inscripción Registral:</strong> Inscrita debidamente en el Registro Mercantil de Madrid, al Tomo 12345, Folio 12, Sección 8, Hoja M-123456, Inscripción 1ª.</li>
                    <li><strong>Dirección de Correo Electrónico a efectos de notificación:</strong> legal@hipotecafacil.es</li>
                    <li><strong>Teléfono de contacto central:</strong> (+34) 910 000 000</li>
                  </ul>

                  <h2>TÍTULO II: OBJETO, NATURALEZA DEL SITIO WEB Y ÁMBITO DE APLICACIÓN</h2>
                  <p>El portal web de HipotecaFácil se configura como un entorno tecnológico de carácter divulgativo, comparativo e intermediario en el ámbito financiero-inmobiliario. A través de este portal, el Titular pone a disposición del público general (en adelante, el "Usuario") un conjunto de simuladores financieros de diseño algorítmico propio, herramientas de proyección de amortización, contenidos de análisis del mercado hipotecario español, y un servicio de redirección estructurada y cualificada de usuarios hacia intermediarios de crédito inmobiliario y entidades financieras de crédito registradas de conformidad con lo estipulado en la <strong>Ley 5/2019, de 15 de marzo, reguladora de los contratos de crédito inmobiliario (LCCI)</strong>.</p>
                  <p>La mera navegación a través del presente portal, así como la interacción con cualquiera de sus subdominios, APIs públicas integradas o formularios interactivos, atribuye, sin excepción alguna, la condición de Usuario. Dicha condición implica la lectura comprensiva, el entendimiento tácito y la aceptación incondicionada y expresa de la totalidad de las cláusulas dispuestas en este Aviso Legal.</p>

                  <h2>TÍTULO III: CONDICIONES DE USO, RESTRICCIONES Y OBLIGACIONES DEL USUARIO</h2>
                  <h3>Artículo 3.1. Uso lícito y adecuado de los recursos telemáticos</h3>
                  <p>El Usuario asume el compromiso legal y ético de emplear la plataforma, sus contenidos y las herramientas de simulación integradas, en estricta sujeción a la legalidad vigente, a la buena fe, a la moral y al orden público, así como a lo preceptuado en este documento contractual. En virtud de esta premisa, el Usuario se abstendrá categóricamente de acometer, de forma directa o por medio de herramientas automatizadas (bots, scrapers, crawlers), cualquier tipo de actividad que pudiera menoscabar o perjudicar los intereses de la Empresa, incluyéndose de manera enunciativa pero no limitativa las siguientes actuaciones:</p>
                  <ul>
                    <li>Intentar acceder, vulnerar, manipular o modificar el código fuente de las calculadoras o las bases de datos adyacentes de HipotecaFácil.</li>
                    <li>Saturar los servidores de la Empresa mediante técnicas de denegación de servicio (DDoS) o peticiones masivas injustificadas.</li>
                    <li>Introducir, inyectar o propagar virus informáticos, troyanos, gusanos, ransomware u otros elementos físicos o lógicos maliciosos orientados a causar disrupciones en el servicio.</li>
                    <li>Emplear los formularios de contacto para facilitar datos personales de terceros de manera ilegítima, incurriendo en suplantación de identidad o en falsedad documental.</li>
                  </ul>

                  <h3>Artículo 3.2. Carácter no vinculante de las simulaciones y simuladores</h3>
                  <p>HipotecaFácil advierte expresa y taxativamente de que los guarismos, métricas, porcentajes, cuotas, cuadros de amortización e indicadores como el TIN, la TAE o el Euríbor mostrados como resultado en cualquiera de las calculadoras de la web (incluyendo "Comprar vs Alquilar", "Calculadora de Hipoteca", etc.) ostentan un carácter <strong>puramente orientativo, teórico e ilustrativo</strong>.</p>
                  <p>Bajo ningún concepto de índole jurídica dichos resultados podrán ser interpretados como:</p>
                  <ul>
                    <li>Una oferta en firme, propuesta de financiación o pre-aprobación hipotecaria de obligado cumplimiento (Ficha Europea de Información Normalizada - FEIN).</li>
                    <li>Un asesoramiento financiero personalizado en el marco de la normativa MiFID II.</li>
                    <li>Una promesa contractual de vinculación con una entidad bancaria concreta.</li>
                  </ul>
                  <p>Las aprobaciones finales de crédito quedarán invariablemente supeditadas a los exhaustivos y privativos análisis de riesgo (scoring), políticas internas de compliance y estudios de solvencia económica que las entidades de crédito asociadas realicen sobre el expediente particular de cada Usuario.</p>

                  <h2>TÍTULO IV: CLÁUSULA DE EXENCIÓN Y LIMITACIÓN DE RESPONSABILIDAD</h2>
                  <p>HipotecaFácil Tech S.L., sus directivos, accionistas y empleados, declinan toda responsabilidad de índole patrimonial, mercantil o civil frente a aquellos daños, perjuicios, detrimentos patrimoniales, lucros cesantes o costes de oportunidad que pudieran sobrevenir, directa o indirectamente, de:</p>
                  <ol>
                    <li>Las resoluciones o decisiones de inversión, asunción de deudas, suscripción de contratos de préstamo o enajenación de bienes inmuebles que el Usuario pueda tomar impulsado, guiado o amparado por los datos arrojados por las calculadoras de este sitio.</li>
                    <li>Las eventuales deficiencias, interrupciones, caídas de la red, averías del sistema de telecomunicaciones, paradas de mantenimiento técnico programado o accesos no autorizados mediante la intrusión de terceros que pudieran ocasionar una indisponibilidad temporal del portal web.</li>
                    <li>La inexactitud de la información o de las condiciones financieras de los préstamos hipotecarios que sean suministradas o publicadas originalmente por terceros o por las entidades de crédito, considerando que los tipos de interés y las condiciones de vinculación fluctúan constantemente conforme a los designios del Banco Central Europeo y la coyuntura del mercado.</li>
                  </ol>

                  <h2>TÍTULO V: DERECHOS DE PROPIEDAD INTELECTUAL E INDUSTRIAL</h2>
                  <p>Todo el andamiaje constitutivo de la web, englobando de manera agregada e indivisible el diseño de interfaz (UI), la arquitectura de experiencia de usuario (UX), el código fuente (HTML, CSS, JavaScript, React), la cartografía web, las combinaciones cromáticas, el contenido de texto periodístico, los diagramas, vídeos, y las lógicas algorítmicas que operan las calculadoras, están amparados y salvaguardados por los derechos de <strong>Propiedad Intelectual e Industrial</strong> españoles e internacionales (Tratado de la OMPI, Convenio de Berna), resultando propiedad originaria, intransferible y exclusiva de HipotecaFácil Tech S.L.</p>
                  <p>En este sentido, y en virtud de lo dispuesto en los artículos 8 y 32.1 de la vigente Ley de Propiedad Intelectual, se halla rigurosamente prohibida la copia, reproducción, distribución, comercialización, comunicación pública, puesta a disposición, y cualquier otro procedimiento de explotación o transformación total o parcial del contenido web sin la autorización manuscrita, previa y explícita por parte de la representación legal de la Empresa. El uso no autorizado facultará al Titular para incoar y ejercitar cuantas acciones civiles o penales le asistan en derecho para salvaguardar sus activos intangibles.</p>
                  <p>En relación a los isotipos, logotipos y nombres comerciales de entidades financieras exhibidos en el portal (ej. Banco Santander, BBVA, Caixabank, etc.), la Empresa declara que estos son propiedad de sus respectivos titulares y que su uso en esta página se ciñe exclusivamente a fines ilustrativos, descriptivos y nominativos amparados por el derecho a la información y competencia leal, no sugiriendo necesariamente un patrocinio directo, afiliación vinculante o endoso por parte de dichas corporaciones, salvo indicación contractual expresa en contrario.</p>

                  <h2>TÍTULO VI: POLÍTICA DE ENLACES EXTERNOS E INTEGRACIONES</h2>
                  <p>Con el ánimo de ofrecer una experiencia enriquecida y documentada, el presente portal puede incluir hipervínculos o conexiones a dominios externos operados por terceros (vg. reguladores institucionales, diarios salmón, entidades financieras u otras calculadoras). HipotecaFácil no ejerce mecanismo de supervisión, intervención ni revisión alguna sobre los contenidos, políticas de privacidad, normativas de uso o directrices de seguridad de dichos portales foráneos.</p>
                  <p>Por consiguiente, la Empresa no hace suyos y, por tanto, no se responsabiliza de los contenidos, informaciones, ni tampoco aprueba las declaraciones, servicios, opiniones y productos que se alojen o se desprendan de esas páginas externas.</p>

                  <h2>TÍTULO VII: JURISDICCIÓN, LEY APLICABLE Y RESOLUCIÓN DE CONFLICTOS</h2>
                  <p>El marco obligacional articulado a través de este Aviso Legal está plenamente sometido, sin condicionantes ni cláusulas de remisión a marcos legales de terceros países, al imperio del <strong>ordenamiento jurídico del Reino de España</strong>.</p>
                  <p>Siendo conscientes de la importancia de la tutela jurídica, y en previsión de cualquier litigio, disconformidad o controversia que pudiera emanar de la interpretación, aplicabilidad o ejecución de los términos del presente documento normativo, las partes acuerdan someterse expresamente y de forma voluntaria al fuero y a la competencia exclusiva de los <strong>Juzgados y Tribunales de la ciudad de Madrid capital</strong> (España), formulando expresa abdicación, revocación y renuncia a cualquier otra jurisdicción o fuero que por derecho de domicilio pudiera corresponderles, excepto en el supuesto tasado y protegido en que el Usuario interviniera en calidad legal de consumidor final minorista según los preceptos de la Ley General para la Defensa de los Consumidores y Usuarios, en cuyo caso la controversia será sometida a los tribunales correspondientes a la plaza de residencia habitual del consumidor.</p>
                </>
              )}

              {matchPrivacidad && (
                <>
                  <p className="lead text-xl mb-8 font-medium">
                    El compromiso con la privacidad de los datos es la piedra angular sobre la que se sustenta la confianza entre HipotecaFácil y sus usuarios. El presente documento normativo de Política de Privacidad constituye una exposición holística y transparente de los criterios, técnicas organizativas, y finalidades que rigen la trazabilidad de la información personal de nuestros usuarios.
                  </p>

                  <h2>1. IDENTIFICACIÓN DEL RESPONSABLE DEL TRATAMIENTO DE DATOS</h2>
                  <p>De absoluta conformidad con las directivas emanadas del <strong>Reglamento (UE) 2016/679 del Parlamento Europeo y del Consejo, de 27 de abril de 2016, relativo a la protección de las personas físicas en lo que respecta al tratamiento de datos personales (RGPD)</strong>, así como con los articulados constitutivos de la <strong>Ley Orgánica 3/2018, de 5 de diciembre, de Protección de Datos Personales y garantía de los derechos digitales (LOPDGDD)</strong>, ponemos en su conocimiento que todos los datos sensibles proporcionados de manera voluntaria en este entorno serán agregados a un sistema de información estructurado cuyo único Responsable del Tratamiento es:</p>
                  <ul className="bg-slate-50 dark:bg-slate-800/50 p-6 rounded-lg border border-slate-100 dark:border-slate-800 list-none space-y-3">
                    <li><strong>Denominación Social:</strong> HipotecaFácil Tech S.L.</li>
                    <li><strong>NIF:</strong> B-12345678</li>
                    <li><strong>Dirección Postal:</strong> Paseo de la Castellana 15, 28046, Madrid, España.</li>
                    <li><strong>Delegado de Protección de Datos Corporativo (DPO):</strong> dpo@hipotecafacil.es</li>
                  </ul>

                  <h2>2. TIPOLOGÍA, NATURALEZA Y CATEGORÍAS DE LOS DATOS RECOPILADOS</h2>
                  <p>La arquitectura del portal de HipotecaFácil está configurada para maximizar la privacidad en su uso rutinario. El uso generalista del blog de educación financiera, del glosario terminológico, así como la consulta de la evolución del Euríbor, se realizan de forma anónima sin requerir de registro previo ni de aportación de filiación. Asimismo, la manipulación de los simuladores matemáticos procesa las variables de forma transitoria en la memoria volátil del dispositivo del usuario (en el ámbito del frontend/cliente) sin remisión al servidor central.</p>
                  <p>No obstante, la materialización efectiva de los servicios de "Estudio de Viabilidad" y "Conexión con Brokers" requiere, inexcusablemente, la recopilación de un espectro definido de información. A este respecto, se capturarán las siguientes categorías taxonómicas de datos:</p>
                  <ul>
                    <li><strong>Datos de filiación e identidad civil:</strong> Nombre de pila y apellidos completos del solicitante, y ocasionalmente, de los cotitulares de la operación si los hubiere.</li>
                    <li><strong>Datos telemáticos y de contacto directo:</strong> Dirección de correo electrónico validada y número de teléfono móvil nacional para contacto comercial.</li>
                    <li><strong>Datos de solvencia y perfil económico-patrimonial:</strong> Ingresos recurrentes mensuales o anuales en valor neto, naturaleza del contrato contractual laboral (indefinido, eventual, función pública, trabajador autónomo), ahorros líquidos aportables a la operación, compromisos y responsabilidades crediticias previas (cirbe), y el valor nominal estimado de tasación o compraventa del activo subyacente (vivienda).</li>
                  </ul>

                  <h2>3. FINALIDAD TELEOLÓGICA Y BASES DE LEGITIMACIÓN DEL TRATAMIENTO</h2>
                  <p>HipotecaFácil rechaza cualquier tratamiento de datos oscuro, desproporcionado o contrario al interés del usuario. La totalidad de los atributos recopilados obedecen a un propósito justificado, proporcionado e ineludible en el circuito del negocio hipotecario. Los datos serán procesados con amparo en las bases de licitud que a continuación se detallan exhaustivamente:</p>
                  
                  <h3>A. Gestión, filtrado y pre-análisis de riesgo (Ejecución de medidas precontractuales)</h3>
                  <p>La conjunción algorítmica de sus ingresos y ahorros es fundamental para perfilar, discriminar positivamente y orientar la solicitud hacia el tipo de hipoteca que viabiliza el éxito de la operación. Esta segmentación obedece al <strong>Artículo 6.1.b del RGPD</strong>, el cual autoriza el tratamiento cuando este es forzosamente necesario para la aplicación, a petición exclusiva del interesado, de medidas previas a la potencial constitución de un contrato de préstamo.</p>

                  <h3>B. Intermediación y comunicación con agentes del mercado (Consentimiento Inequívoco)</h3>
                  <p>Constituyendo la verdadera propuesta de valor de HipotecaFácil, la intermediación exige vehicular, remitir o ceder el dossier del usuario a las mesas de riesgo de bancos y firmas de intermediación (brokers de la Ley 5/2019). Este flujo de datos está rigurosamente fundamentado en el <strong>Artículo 6.1.a del RGPD</strong>: el consentimiento manifiesto, afirmativo y trazable del usuario. Dicho consentimiento se acredita unívocamente mediante la activación de la casilla de verificación obligatoria del formulario de solicitud (checkbox de 'Opt-In').</p>

                  <h3>C. Labores de marketing y actualización informativa (Interés legítimo o Consentimiento)</h3>
                  <p>En el escenario en el que el Usuario haya otorgado su consentimiento expreso de suscripción (newsletter) o cuando medie una relación jurídica o comercial previa equiparable, HipotecaFácil, amparándose en la excepción comercial contemplada en el artículo 21.2 LSSI, se reserva el derecho de canalizar comunicaciones, reportes sobre alteraciones bruscas del Euríbor, avisos de abaratamiento de ofertas, y otro material promocional de naturaleza afín. El usuario gozará del derecho permanente de oponerse a este tratamiento comercial (opt-out).</p>

                  <h2>4. POLÍTICA DE CESIONES A TERCEROS, DESTINATARIOS Y TRANSFERENCIAS INTERNACIONALES</h2>
                  <p>Dada la idiosincrasia constitutiva del servicio provisto, el ecosistema de HipotecaFácil presupone intrínsecamente la transmisión coordinada de la información a entes terceros. Mediante la validación de nuestra política, el usuario concede autorización explícita para que el conjunto de su expediente pueda ser derivado a:</p>
                  <ol>
                    <li><strong>Instituciones Financieras de Crédito (Bancos, Cajas de Ahorro y Cooperativas):</strong> Reguladas bajo el prisma supervisor del Banco de España.</li>
                    <li><strong>Redes de Asesoramiento e Intermediación de Crédito Inmobiliario:</strong> Corredores (brokers) y agentes hipotecarios independientes debidamente capacitados y censados para formular ofertas vinculantes de financiación y negociar las condiciones en su nombre ante la banca.</li>
                  </ol>
                  <p>De forma paralela, es imperativo reseñar que el mantenimiento de la infraestructura digital requiere de empresas catalogadas jurídicamente como "Encargadas del Tratamiento". Proveedores de computación en la nube, gestores de bases de datos relacionales y plataformas de emisión de correos transaccionales pueden tener acceso logístico. Todos estos proveedores operan invariablemente dentro de los límites fronterizos del Espacio Económico Europeo (EEE), o, en el defecto de hallarse radicados en jurisdicción estadounidense, se encontrarán certificados bajo la cobertura institucional del "Data Privacy Framework" avalado por la Comisión Europea, garantizando un estándar de equivalencia protectora.</p>
                  <p>Bajo ningún supuesto fáctico se comercializarán, arrendarán ni malversarán listas de contactos a terceras compañías publicitarias ajenas al ámbito hipotecario.</p>

                  <h2>5. PLAZOS ESTRICTOS DE CONSERVACIÓN CUSTODIAL</h2>
                  <p>Los datos inherentes a la personalidad del usuario no se mantendrán almacenados en los repositorios de HipotecaFácil ad eternum. La retención se somete al principio de minimización temporal:</p>
                  <ul>
                    <li>Para las solicitudes activas de análisis y búsqueda de crédito, la pervivencia de los registros oscilará en torno a la viabilidad de la operación, manteniéndose un <strong>lapso supletorio general de dos (2) años</strong> a computar desde la finalización del último evento comunicativo fehaciente con el usuario. Dicho plazo se implementa con fines defensivos ante hipotéticas reclamaciones legales derivadas del servicio prestado, bajo el marco de prescripción de responsabilidades (Art. 17.3 LOPDGDD).</li>
                    <li>En relación a los envíos comerciales y newsletter, el fichero permanecerá vivo mientras el interesado no decida invocar proactivamente su derecho de baja, bloqueo o supresión.</li>
                  </ul>

                  <h2>6. METODOLOGÍAS Y PROTOCOLOS TÉCNICOS DE SEGURIDAD</h2>
                  <p>Conscientes del volumen, calibre y sensibilidad económica de los datos objeto de procesamiento, la dirección técnica de HipotecaFácil ha orquestado medidas de seguridad de vanguardia en la mitigación de riesgos y amenazas cibernéticas. Toda comunicación entre el navegador del usuario y nuestros centros de datos viaja escudada bajo protocolos criptográficos robustos de transporte (TLS 1.2/1.3), y los repositorios de almacenamiento se hallan protegidos tras cortafuegos restrictivos de capa de red y aplicación, y encriptados en reposo (At-Rest Encryption).</p>

                  <h2>7. CATÁLOGO DE DERECHOS ARCO-POL A DISPOSICIÓN DEL INTERESADO</h2>
                  <p>El individuo, en su rol de titular soberano de la información, ostenta una amplia batería de facultades y prerrogativas exigibles en cualquier momento y libres de gravamen o coste alguno:</p>
                  <ul>
                    <li><strong>Derecho de Acceso:</strong> Facultad imperativa de inquirir y tener conocimiento de si la Empresa procesa datos propios, qué tipologías y bajo qué parámetros teleológicos.</li>
                    <li><strong>Derecho de Rectificación:</strong> Potestad para solicitar la enmienda inmediata, corrección o actualización de aquellas entradas que resulten ser falaces, obsoletas o incompletas en su concepción.</li>
                    <li><strong>Derecho de Supresión (y Derecho al Olvido):</strong> Autoridad para demandar la completa e irrevocable obliteración, destrucción y anonimización de la información, especialmente cuando la motivación original para su recolección haya decaído o fenecido.</li>
                    <li><strong>Derecho de Oposición:</strong> Capacidad para negarse frontalmente a que los datos sigan utilizándose para un fin en particular, notoriamente en los ámbitos vinculados al escrutinio publicitario o de prospección comercial.</li>
                    <li><strong>Derecho de Limitación del Tratamiento:</strong> Restricción del proceso activo a la mera conservación de la información, idóneo durante el período de resolución de disputas sobre la exactitud de los propios datos.</li>
                    <li><strong>Derecho a la Portabilidad:</strong> Potestad de requerir una copia empaquetada de todos los datos en un formato informático estructurado, interoperable y de lectura automatizada (ej: CSV, JSON) para proceder a la traslación de los mismos hacia otro operador o responsable de tratamiento.</li>
                  </ul>
                  <p>El canal habilitado única y exclusivamente para la satisfacción de estas pretensiones será la dirección institucional <strong>privacidad@hipotecafacil.es</strong>. Se requerirá, a fin de disuadir intentos de suplantación, la presentación de un escaneado vigente del DNI, NIE, Pasaporte u otro documento que verifique la identidad incuestionable del emisor.</p>
                  <p>En última instancia, el interesado mantiene inmaculado su derecho de elevar quejas formales ante la autoridad de control estatal, materializada en España mediante la Agencia Española de Protección de Datos (www.aepd.es), en supuestos en que considere que el tratamiento dispensado quebranta la legislación punitiva de protección de la información.</p>
                </>
              )}

              {matchCookies && (
                <>
                  <p className="lead text-xl mb-8 font-medium">
                    En aras de sostener una política de absoluta transparencia tecnológica, la presente Política de Cookies pretende clarificar al extremo la tipología, el propósito y el método de gestión de los ficheros de rastreo que se implantan durante el recorrido del Usuario por la plataforma web de <strong>HipotecaFácil</strong>.
                  </p>

                  <h2>1. DEFINICIÓN, NATURALEZA CONCEPTUAL Y MODUS OPERANDI DE LAS COOKIES</h2>
                  <p>Las "cookies" constituyen fragmentos milimétricos de código informático, ficheros de texto plano que los servidores web depositan e instruyen almacenar, de forma delegada, en la memoria del navegador utilizado por el visitante (computadora de escritorio, tablet corporativa o teléfono móvil). La esencia operativa de estos diminutos archivos estriba en posibilitar a la plataforma web una "memoria a corto o largo plazo", capaz de identificar, rememorar y recuperar parámetros comportamentales del usuario en visitas posteriores, agilizando transiciones, manteniendo el hilo de una sesión en un formulario de contacto y personalizando profundamente la experiencia heurística y de navegación.</p>

                  <h2>2. TIPOLOGÍAS Y CLASIFICACIÓN DE LAS COOKIES DESPLEGADAS EN HIPOTECAFÁCIL</h2>
                  <p>Para la plena comprensión del alcance de nuestras métricas, es menester segmentar y diseccionar los artefactos de rastreo en función de su caducidad, su procedencia y la razón principal de su despliegue:</p>

                  <h3>A. En función de su longevidad o persistencia temporal:</h3>
                  <ul>
                    <li><strong>Cookies de sesión (Session Cookies):</strong> Archivos efímeros de vida ultracorta destinados única y exclusivamente a recolectar metadatos transitorios mientras el usuario interacciona con la web. Una vez que se consuma el abandono del dominio o se clausura la ventana del navegador, estas cookies son inmoladas sistemáticamente. Su uso primordial se centra en la transferencia de datos entre diferentes fases de los formularios (ej. el formulario de la "Mejor Hipoteca").</li>
                    <li><strong>Cookies persistentes (Persistent Cookies):</strong> A diferencia de las previas, esta variante queda latente e instalada en el soporte de almacenamiento del terminal del individuo, siendo legible e interpretable durante un marco temporal prefijado por el creador de la cookie, período que puede extenderse desde varios minutos hasta años. Resultan útiles para recordar ajustes y preferencias crónicas del usuario (como la exención temporal de visualizar de nuevo el aviso sobre la normativa de cookies tras haberlo aceptado).</li>
                  </ul>

                  <h3>B. En función del propósito teleológico y su necesidad funcional:</h3>
                  <h4>1. Cookies Técnicas, Obligatorias y Estrictamente Necesarias</h4>
                  <p>Se tratan de aquéllas que permiten y viabilizan la navegación matriz a través de la interfaz web. Estas herramientas tecnológicas de la capa fundacional sustentan el control de tráfico y el balanceo de comunicación de los datos encriptados, facilitan la autenticación, posibilitan la ejecución de transacciones seguras de los datos introducidos hacia nuestros servidores de backend y evitan vulnerabilidades como la falsificación de peticiones entre sitios (CSRF). <strong>Nota Legal:</strong> Acorde a la ley y directivas del Grupo de Trabajo del Artículo 29, las cookies técnicas, por resultar indispensables, no requieren ni están sujetas a la manifestación del consentimiento previo del usuario, por lo cual no pueden ser desactivadas a nivel de infraestructura web.</p>
                  
                  <h4>2. Cookies de Personalización y Almacenamiento Local</h4>
                  <p>Esta categoría ampara tecnologías enfocadas a recordar preferencias visuales y funcionales dictadas por el usuario. En el caso de HipotecaFácil, podemos hacer uso extensivo del denominado <em>LocalStorage</em> (almacenamiento de sesión en lenguaje JavaScript HTML5) para preservar coyunturalmente, a título ilustrativo, las variables introducidas en la macro-calculadora de "Comprar vs Alquilar". Ello obvia la frustrante necesidad de volver a cumplimentar los campos numéricos ante una recarga fortuita de la pestaña.</p>
                  
                  <h4>3. Cookies de Rendimiento, Analíticas y Medición Estadística</h4>
                  <p>Desplegadas de la mano de soluciones líderes del mercado algorítmico, estas cookies posibilitan la monitorización silente y el análisis ex post del patrón de tráfico colectivo que discurre por el portal. Gracias a ellas, los ingenieros de la compañía pueden cartografiar métricas clave como el volumen agregado de visitantes, la duración media por sesión, las interacciones con los artículos del blog, los abandonos de la página de conversión (bounce rate) y el rastro de calor sobre los elementos cliqueables. La arquitectura subyacente anonimiza, mediante ofuscación y agrupación estadística, la huella digital del visitante, por lo que no se perfilan sujetos sino comportamientos de masa para optimizar las directrices futuras del contenido y la arquitectura web.</p>
                  
                  <h4>4. Cookies Publicitarias, Comportamentales y Redes de Afiliación</h4>
                  <p>Bajo la consideración de que este portal genera sostenibilidad mercantil a través de la intermediación con entidades hipotecarias, pueden integrarse cookies generadas por sistemas de afiliación. Estas unidades de información sirven exclusivamente para rastrear y reportar ante terceros autorizados que un individuo ha alcanzado sus dominios corporativos o ha completado una transacción comercial (ej. abrir cuenta, solicitar pre-estudio) procedente de un hipervínculo ubicado en HipotecaFácil, posibilitando con ello la trazabilidad e imputación de honorarios y comisiones por la adquisición de leads. Igualmente, las grandes plataformas publicitarias podrían diseminar cookies para comprender pautas de actuación previas y emitir anuncios retargeting perfilados hacia los intereses hipotecarios del visitante a lo largo de otros nodos de Internet.</p>

                  <h2>3. INVENTARIO DECLARATIVO DE PROVEEDORES TERCEROS</h2>
                  <p>Consecuencia de la descentralización estructural de la web moderna, la gestión de determinadas cookies no recae directamente bajo el ámbito jurisdiccional y técnico de HipotecaFácil. A modo de compendio transparente, identificamos a las principales corporaciones que ostentan responsabilidad de inyección y tratamiento indirecto:</p>
                  <ul className="bg-slate-50 dark:bg-slate-800/50 p-6 rounded-lg border border-slate-100 dark:border-slate-800 list-none space-y-4">
                    <li>
                      <strong>Google Ireland Limited (Google Analytics 4 / Google Tag Manager):</strong> Empleado como orquestador del registro analítico. Su ecosistema de cookies ("_ga", "_gid") compila patrones cronológicos e hitos de navegación (pageviews, scrolls). Las políticas de transferencia intracomunitaria e intercontinental de Google operan conforme a las cláusulas estandarizadas del DPF.
                    </li>
                    <li>
                      <strong>Plataformas y Redes Sociales (Meta Platforms Inc. - Facebook/Instagram Pixel, LinkedIn, TikTok Ads):</strong> Sistemas de rastreo integrados temporal o permanentemente en el ecosistema front-end para la parametrización de las conversiones publicitarias que han tenido lugar como resultado de un impacto y exposición del usuario en los parqués de las redes sociales.
                    </li>
                    <li>
                      <strong>Plataformas de Afiliación (FinanceAds, Tradetracker, Awin, u otras análogas del sector FinTech):</strong> Incorporan códigos embebidos para rastrear las salidas comerciales hacia los dominios bancarios.
                    </li>
                  </ul>

                  <h2>4. GUÍA PRÁCTICA DE REVOCACIÓN, BLOQUEO Y GESTIÓN ACTIVA DE COOKIES</h2>
                  <p>Resulta ser un derecho irrenunciable del usuario la facultad de modificar, cribar, aceptar parcialmente o rechazar la integridad del bloque de cookies a nivel global en cualquier estadio temporal de la navegación. HipotecaFácil dispone, o dispondrá, de un panel de control granular (Consent Management Platform) emergiendo en forma de banner o cintillo en el primer acceso al sitio, a través del cual la aceptación afirmativa o la denegación discriminada puede cursarse de forma inmediata.</p>
                  <p>Subsidiariamente a los recursos internos proveídos por esta web, le informamos de que la práctica totalidad de los navegadores de consumo moderno facultan un abanico de ajustes avanzados destinados a impedir cautelarmente la asimilación de cookies, o a purgar aquéllas que se encontraran previas en el sistema. A continuación se desglosan los protocolos referenciales de los ecosistemas más prominentes:</p>
                  <ul>
                    <li><strong>Google Chrome y derivados Chromium:</strong> Acceso a Ajustes → Opciones de Privacidad y Seguridad → Cookies y otros datos del sitio → Seleccionar nivel restrictivo o ejecutar purga integral. Para instrucción oficial: <a href="https://support.google.com/chrome/answer/95647?hl=es" target="_blank" rel="noopener noreferrer" className="text-primary hover:underline">Soporte de Google Chrome</a>.</li>
                    <li><strong>Mozilla Firefox (Gecko):</strong> Desplegar Panel de Preferencias → Apartado Privacidad & Seguridad → Panel de Cookies y datos vinculados de la plataforma web. Para guía completa: <a href="https://support.mozilla.org/es/kb/habilitar-y-deshabilitar-cookies-sitios-web-rastrear-preferencias" target="_blank" rel="noopener noreferrer" className="text-primary hover:underline">Fundación Mozilla</a>.</li>
                    <li><strong>Apple Safari (MacOS y entornos iOS):</strong> Navegar al menú nativo de Preferencias / Ajustes → Submenú de Privacidad → Impedir o activar bloqueo perimetral de rastreo entre sitios. Detalles pormenorizados en: <a href="https://support.apple.com/es-es/guide/safari/sfri11471/mac" target="_blank" rel="noopener noreferrer" className="text-primary hover:underline">Soporte Técnico de Apple</a>.</li>
                    <li><strong>Microsoft Edge:</strong> Menú lateral de Configuración → Pestaña de Permisos de Sitios y Cookies → Restricciones avanzadas de telemetría. Consulta: <a href="https://support.microsoft.com/es-es/windows/eliminar-y-administrar-cookies-168dab11-0753-043d-7c16-ede5947fc64d" target="_blank" rel="noopener noreferrer" className="text-primary hover:underline">Asistencia Edge</a>.</li>
                  </ul>
                  <p>Importante advertencia de diseño: Sírvase comprender y asumir que la deshabilitación drástica de la totalidad de la matriz de cookies podría redundar, ineludiblemente, en degradaciones, fricciones funcionales o incluso en la completa inutilización de las calculadoras y sistemas interactivos complejos albergados en este sitio web, frustrando el normal desenvolvimiento de la experiencia de navegación proyectada.</p>

                  <h2>5. VIGENCIA Y ENMIENDAS SUCESIVAS A ESTA POLÍTICA</h2>
                  <p>HipotecaFácil Tech S.L. se irroga el derecho soberano, así como el deber en caso de injerencias legislativas u oficios dictados por la Agencia Española de Protección de Datos (AEPD), de actualizar, reformular, reestructurar y enmendar el tenor y contenido semántico de esta Política de Cookies.</p>
                  <p>Todo cambio sustancial relativo a la intromisión en la privacidad, la adición de herramientas analíticas o la modificación de los periodos de latencia, será publicado en esta misma URL y divulgado a los usuarios de manera destacada para renovar, si fuera pertinente desde una óptica legal, el proceso de consentimiento informado. El último hito documentado de modificación se produjo en fecha concordante con el inicio de actividades y la puesta a disposición de esta plataforma.</p>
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
