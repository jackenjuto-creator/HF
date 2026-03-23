import { Switch, Route } from "wouter";
import { queryClient } from "./lib/queryClient";
import { QueryClientProvider } from "@tanstack/react-query";
import { Toaster } from "@/components/ui/toaster";
import { TooltipProvider } from "@/components/ui/tooltip";
import Home from "@/pages/Home";
import CalculadoraHipoteca from "@/pages/CalculadoraHipoteca";
import ComprarVsAlquilar from "@/pages/ComprarVsAlquilar";
import FijaVsVariable from "@/pages/FijaVsVariable";
import Mercado from "./pages/Mercado";
import Glosario from "./pages/Glosario";
import NotFound from "@/pages/not-found";

function Router() {
  return (
    <Switch>
      <Route path="/" component={Home}/>
      <Route path="/calculadora-hipoteca" component={CalculadoraHipoteca}/>
      <Route path="/comprar-vs-alquilar" component={ComprarVsAlquilar}/>
      <Route path="/fija-vs-variable" component={FijaVsVariable}/>
      <Route path="/mercado" component={Mercado}/>
      <Route path="/glosario" component={Glosario}/>
      <Route component={NotFound} />
    </Switch>
  );
}

function App() {
  return (
    <QueryClientProvider client={queryClient}>
      <TooltipProvider>
        <Toaster />
        <Router />
      </TooltipProvider>
    </QueryClientProvider>
  );
}

export default App;
