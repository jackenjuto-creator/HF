import { Link } from "wouter";
import { Home } from "lucide-react";

export function Footer() {
  return (
    <footer className="bg-slate-900 border-t border-slate-800 text-slate-300">
      <div className="container mx-auto px-4 py-12 md:py-16">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8 md:gap-12">
          <div className="col-span-1 md:col-span-1">
            <Link href="/" className="flex items-center gap-2 mb-4">
              <div className="bg-primary p-1.5 rounded-lg">
                <Home className="h-5 w-5 text-primary-foreground" />
              </div>
              <span className="font-display font-bold text-xl tracking-tight text-white">
                Hipoteca<span className="text-primary">Fácil</span>
              </span>
            </Link>
            <p className="text-sm text-slate-400 mb-6 max-w-xs">
              Tu compañero inteligente para tomar las mejores decisiones inmobiliarias y financieras en España.
            </p>
          </div>

          <div>
            <h3 className="font-semibold text-white mb-4">Herramientas</h3>
            <ul className="space-y-3 text-sm">
              <li><Link href="/calculadora-hipoteca" className="hover:text-primary transition-colors">Calculadora de hipotecas</Link></li>
              <li><Link href="/comprar-vs-alquilar" className="hover:text-primary transition-colors">Comprar vs Alquilar</Link></li>
              <li><Link href="/fija-vs-variable" className="hover:text-primary transition-colors">Fija vs Variable</Link></li>
              <li><Link href="/calculadora-hipoteca" className="hover:text-primary transition-colors">Calculadora de gastos</Link></li>
            </ul>
          </div>

          <div>
            <h3 className="font-semibold text-white mb-4">Aprende</h3>
            <ul className="space-y-3 text-sm">
              <li><Link href="/blog" className="hover:text-primary transition-colors">Blog Inmobiliario</Link></li>
              <li><Link href="/diccionario" className="hover:text-primary transition-colors">Diccionario Financiero</Link></li>
              <li><Link href="/mercado" className="hover:text-primary transition-colors">Análisis de Mercado</Link></li>
              <li><Link href="/mejor-hipoteca" className="hover:text-primary transition-colors">Estudio Gratuito</Link></li>
            </ul>
          </div>

          <div>
            <h3 className="font-semibold text-white mb-4">Legal</h3>
            <ul className="space-y-3 text-sm">
              <li><Link href="/aviso-legal" className="hover:text-primary transition-colors">Aviso Legal</Link></li>
              <li><Link href="/privacidad" className="hover:text-primary transition-colors">Política de Privacidad</Link></li>
              <li><Link href="/cookies" className="hover:text-primary transition-colors">Política de Cookies</Link></li>
              <li><Link href="/mejor-hipoteca" className="hover:text-primary transition-colors">Contacto</Link></li>
            </ul>
          </div>
        </div>

        <div className="mt-12 pt-8 border-t border-slate-800 flex flex-col md:flex-row items-center justify-between gap-4 text-sm text-slate-500">
          <p>© {new Date().getFullYear()} HipotecaFácil. Todos los derechos reservados.</p>
          <p>Hecho con ❤️ en España</p>
        </div>
      </div>
    </footer>
  );
}
