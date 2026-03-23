import { Navbar } from "@/components/layout/Navbar";
import { Footer } from "@/components/layout/Footer";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { articles } from "@/lib/blog-data";
import { ArrowLeft, Calculator } from "lucide-react";
import { Link, useRoute } from "wouter";
import { LeadBanner } from "@/components/sections/LeadBanner";

export default function Articulo() {
  const [, params] = useRoute("/blog/:slug");
  const article = articles.find(a => a.slug === params?.slug);

  if (!article) {
    return (
      <div className="min-h-screen flex flex-col bg-slate-50 dark:bg-slate-950">
        <Navbar />
        <main className="flex-1 py-20 text-center">
          <h1 className="text-3xl font-bold mb-4">Artículo no encontrado</h1>
          <Button asChild>
            <Link href="/blog">Volver al blog</Link>
          </Button>
        </main>
        <Footer />
      </div>
    );
  }

  // Si el artículo no tiene contenido completo (porque es mock), mostramos un aviso
  const htmlContent = article.content || `
    <p class="text-muted-foreground italic">Este es un artículo de demostración. Su contenido completo está en desarrollo.</p>
  `;

  return (
    <div className="min-h-screen flex flex-col bg-slate-50 dark:bg-slate-950">
      <Navbar />
      
      <main className="flex-1 py-12">
        <div className="container px-4 mx-auto max-w-3xl">
          <Link href="/blog" className="inline-flex items-center text-sm font-medium text-muted-foreground hover:text-primary mb-8 transition-colors">
            <ArrowLeft className="w-4 h-4 mr-2" />
            Volver al blog
          </Link>
          
          <article className="bg-white dark:bg-slate-900 rounded-2xl p-6 md:p-12 shadow-sm border border-border/50">
            <header className="mb-10 text-center md:text-left">
              <Badge variant="secondary" className="mb-6 bg-primary/10 text-primary">
                {article.category}
              </Badge>
              <h1 className="text-3xl md:text-5xl font-bold tracking-tight mb-6 leading-tight text-foreground">
                {article.title}
              </h1>
              <p className="text-xl text-muted-foreground leading-relaxed">
                {article.excerpt}
              </p>
            </header>

            <div className="w-full h-px bg-border my-8"></div>

            <div 
              className="prose prose-lg dark:prose-invert prose-headings:font-display prose-headings:tracking-tight prose-a:text-primary hover:prose-a:text-primary/80 max-w-none
              prose-h2:text-2xl md:prose-h2:text-3xl prose-h2:mt-10 prose-h2:mb-4
              prose-h3:text-xl prose-h3:mt-8
              prose-p:text-slate-600 dark:prose-p:text-slate-300 prose-p:leading-relaxed
              prose-li:text-slate-600 dark:prose-li:text-slate-300"
              dangerouslySetInnerHTML={{ __html: htmlContent }}
            />

            {/* CTA Final obligatorio en artículos para monetización */}
            <LeadBanner />
            
            <div className="mt-16 bg-gradient-to-br from-primary/5 to-secondary/5 border-2 border-primary/20 rounded-2xl p-8 text-center">
              <h3 className="text-2xl font-bold mb-3 font-display">¿Listo para dar el siguiente paso?</h3>
              <p className="text-slate-600 dark:text-slate-300 mb-6 max-w-lg mx-auto">
                No te quedes solo con la teoría. Descubre las mejores ofertas reales del mercado adaptadas a tu perfil.
              </p>
              <div className="flex flex-col sm:flex-row gap-4 justify-center">
                <Button size="lg" className="bg-secondary hover:bg-secondary/90 text-white rounded-xl shadow-lg h-14 px-8 text-base" asChild>
                  <Link href="/mejor-hipoteca">
                    Consigue tu hipoteca personalizada
                  </Link>
                </Button>
                <Button size="lg" variant="outline" className="rounded-xl h-14 px-8 text-base bg-white dark:bg-slate-900" asChild>
                  <Link href="/calculadora-hipoteca">
                    <Calculator className="w-5 h-5 mr-2" />
                    Simular cuota
                  </Link>
                </Button>
              </div>
            </div>
          </article>
        </div>
      </main>
      
      <Footer />
    </div>
  );
}
