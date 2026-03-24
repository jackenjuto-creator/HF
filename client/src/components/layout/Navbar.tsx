import { Link } from "wouter";
import { Calculator, Home, CircleChevronDown, Search, BookOpen, Menu } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Sheet, SheetContent, SheetTrigger } from "@/components/ui/sheet";
import { useState } from "react";

export function Navbar() {
  const [isOpen, setIsOpen] = useState(false);

  const NavLinks = () => (
    <>
      <Link href="/calculadora-hipoteca" className="text-sm font-medium text-muted-foreground hover:text-primary transition-colors">
        Simuladores
      </Link>
      <Link href="/comprar-vs-alquilar" className="text-sm font-medium text-muted-foreground hover:text-primary transition-colors">
        Comparadores
      </Link>
      <Link href="/mercado" className="text-sm font-medium text-muted-foreground hover:text-primary transition-colors">
        Mercado Inmobiliario
      </Link>
      <Link href="/blog" className="text-sm font-medium text-muted-foreground hover:text-primary transition-colors">
        Blog
      </Link>
      <Link href="/diccionario" className="text-sm font-medium text-muted-foreground hover:text-primary transition-colors">
        Diccionario
      </Link>
    </>
  );

  return (
    <header className="sticky top-0 z-50 w-full border-b bg-background/80 backdrop-blur-md">
      <div className="container mx-auto px-4 h-16 flex items-center justify-between">
        <div className="flex items-center gap-2">
          <Link href="/" className="flex items-center gap-2">
            <div className="bg-primary p-1.5 rounded-lg">
              <Home className="h-5 w-5 text-primary-foreground" />
            </div>
            <span className="font-display font-bold text-xl tracking-tight text-foreground">
              Hipoteca<span className="text-primary">Fácil</span>
            </span>
          </Link>
        </div>

        <nav className="hidden md:flex items-center gap-8">
          <NavLinks />
        </nav>

        <div className="flex items-center gap-4">
          <Button variant="ghost" size="icon" className="hidden md:flex">
            <Search className="h-4 w-4" />
          </Button>
          <div className="hidden md:flex items-center gap-2">
            <Button variant="outline" className="font-medium" asChild>
              <Link href="/calculadora-hipoteca">Simulador</Link>
            </Button>
            <Button className="font-medium bg-secondary hover:bg-secondary/90 text-secondary-foreground" asChild>
              <Link href="/mejor-hipoteca">Consigue tu hipoteca personalizada</Link>
            </Button>
          </div>

          <Sheet open={isOpen} onOpenChange={setIsOpen}>
            <SheetTrigger asChild className="md:hidden">
              <Button variant="ghost" size="icon">
                <Menu className="h-6 w-6" />
                <span className="sr-only">Toggle menu</span>
              </Button>
            </SheetTrigger>
            <SheetContent side="right" className="w-[300px] sm:w-[400px]">
              <div className="flex flex-col h-full mt-6 gap-6">
                <nav className="flex flex-col gap-4">
                  <NavLinks />
                </nav>
                <div className="mt-auto flex flex-col gap-3 pb-6">
                  <Button variant="outline" className="w-full justify-center" asChild>
                    <Link href="/calculadora-hipoteca">Simulador</Link>
                  </Button>
                  <Button className="w-full justify-center bg-secondary hover:bg-secondary/90 text-secondary-foreground" asChild onClick={() => setIsOpen(false)}>
                    <Link href="/mejor-hipoteca">Consigue tu hipoteca personalizada</Link>
                  </Button>
                </div>
              </div>
            </SheetContent>
          </Sheet>
        </div>
      </div>
    </header>
  );
}
