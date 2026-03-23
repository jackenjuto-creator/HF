import { Navbar } from "@/components/layout/Navbar";
import { Footer } from "@/components/layout/Footer";
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Link } from "wouter";
import { articles } from "@/lib/blog-data";
import { ArrowRight, BookOpen } from "lucide-react";

export default function Blog() {
  return (
    <div className="min-h-screen flex flex-col bg-slate-50 dark:bg-slate-950">
      <Navbar />
      
      <main className="flex-1 py-16">
        <div className="container px-4 mx-auto max-w-6xl">
          <div className="mb-12 text-center max-w-3xl mx-auto">
            <Badge className="mb-4 bg-primary/10 text-primary hover:bg-primary/20 hover:text-primary" variant="secondary">
              Aprende con expertos
            </Badge>
            <h1 className="text-4xl md:text-5xl font-bold mb-6 tracking-tight">Blog Inmobiliario y Financiero</h1>
            <p className="text-xl text-muted-foreground">
              Guías prácticas, consejos de ahorro y estrategias para comprar tu casa al mejor precio. Información transparente y directa.
            </p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {articles.map((article, idx) => (
              <Card key={idx} className="flex flex-col h-full hover:shadow-lg transition-all duration-300 border-border/50 group">
                <CardHeader>
                  <div className="mb-3">
                    <Badge variant="outline" className="text-xs font-normal border-primary/20 text-primary">
                      {article.category}
                    </Badge>
                  </div>
                  <CardTitle className="text-xl group-hover:text-primary transition-colors leading-tight">
                    <Link href={`/blog/${article.slug}`}>
                      {article.title}
                    </Link>
                  </CardTitle>
                  <CardDescription className="text-base mt-2 line-clamp-3">
                    {article.excerpt}
                  </CardDescription>
                </CardHeader>
                <CardContent className="mt-auto pt-4 flex items-center justify-between border-t">
                  <div className="flex items-center text-sm text-muted-foreground">
                    <BookOpen className="w-4 h-4 mr-2" />
                    <span>5 min de lectura</span>
                  </div>
                  <Link href={`/blog/${article.slug}`} className="text-primary hover:text-primary/80 font-medium flex items-center text-sm">
                    Leer más <ArrowRight className="w-4 h-4 ml-1 group-hover:translate-x-1 transition-transform" />
                  </Link>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </main>
      
      <Footer />
    </div>
  );
}
