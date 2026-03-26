import { Switch, Route, useLocation } from "wouter";
import { useEffect } from "react";
import { queryClient } from "./lib/queryClient";
import { QueryClientProvider } from "@tanstack/react-query";
import { Toaster } from "@/components/ui/toaster";
import { TooltipProvider } from "@/components/ui/tooltip";
import { CookieBanner } from "@/components/layout/CookieBanner";
import { ScrollToTop } from "@/components/layout/ScrollToTop";
import Home from "@/pages/Home";
import CalculadoraHipoteca from "@/pages/CalculadoraHipoteca";
import ComprarVsAlquilar from "@/pages/ComprarVsAlquilar";
import FijaVsVariable from "@/pages/FijaVsVariable";
import CalculadoraGastos from "@/pages/CalculadoraGastos";
import Mercado from "@/pages/Mercado";
import Diccionario from "@/pages/Diccionario";
import Blog from "@/pages/Blog";
import Articulo from "@/pages/Articulo";
import MejorHipoteca from "@/pages/MejorHipoteca";
import Legal from "@/pages/Legal";
import Simuladores from "@/pages/Simuladores";
import Comparadores from "@/pages/Comparadores";
import Admin from "@/pages/Admin";
import NotFound from "@/pages/not-found";

function PageViewTracker() {
  const [location] = useLocation();
  useEffect(() => {
    if (location === "/admin") return;
    fetch("/api/page-view", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ path: location }),
    }).catch(() => {});
  }, [location]);
  return null;
}

function Router() {
  return (
    <>
      <ScrollToTop />
      <PageViewTracker />
      <Switch>
        <Route path="/" component={Home}/>
        <Route path="/simuladores" component={Simuladores}/>
        <Route path="/comparadores" component={Comparadores}/>
        <Route path="/calculadora-hipoteca" component={CalculadoraHipoteca}/>
        <Route path="/gastos-compraventa" component={CalculadoraGastos}/>
        <Route path="/comprar-vs-alquilar" component={ComprarVsAlquilar}/>
        <Route path="/fija-vs-variable" component={FijaVsVariable}/>
        <Route path="/mercado" component={Mercado}/>
        <Route path="/diccionario" component={Diccionario}/>
        <Route path="/blog" component={Blog}/>
        <Route path="/blog/:slug" component={Articulo}/>
        <Route path="/mejor-hipoteca" component={MejorHipoteca}/>
        <Route path="/aviso-legal" component={Legal}/>
        <Route path="/privacidad" component={Legal}/>
        <Route path="/cookies" component={Legal}/>
        <Route path="/admin" component={Admin}/>
        <Route component={NotFound} />
      </Switch>
    </>
  );
}

function App() {
  return (
    <QueryClientProvider client={queryClient}>
      <TooltipProvider>
        <Toaster />
        <CookieBanner />
        <Router />
      </TooltipProvider>
    </QueryClientProvider>
  );
}

export default App;
