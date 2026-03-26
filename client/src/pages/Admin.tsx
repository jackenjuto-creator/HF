import { useState } from "react";
import { useQuery } from "@tanstack/react-query";
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Eye, Users, Download, LogOut, BarChart3, Lock } from "lucide-react";

type Stats = {
  total: number;
  byPath: { path: string; count: number }[];
};

type Lead = {
  id: string;
  nombre: string;
  email: string;
  telefono: string;
  finalidad: string | null;
  estado: string | null;
  precio: number | null;
  ahorro: number | null;
  situacionLaboral: string | null;
  ingresos: number | null;
  createdAt: string | null;
};

function formatCurrency(v: number | null) {
  if (v == null) return "—";
  return new Intl.NumberFormat("es-ES", { style: "currency", currency: "EUR", maximumFractionDigits: 0 }).format(v);
}

function formatDate(v: string | null) {
  if (!v) return "—";
  return new Date(v).toLocaleString("es-ES", { dateStyle: "short", timeStyle: "short" });
}

function exportCSV(leads: Lead[]) {
  const headers = ["Fecha", "Nombre", "Email", "Teléfono", "Finalidad", "Estado", "Precio (€)", "Ahorro (€)", "Situación laboral", "Ingresos (€)"];
  const rows = leads.map(l => [
    formatDate(l.createdAt),
    l.nombre,
    l.email,
    l.telefono,
    l.finalidad ?? "",
    l.estado ?? "",
    l.precio ?? "",
    l.ahorro ?? "",
    l.situacionLaboral ?? "",
    l.ingresos ?? "",
  ]);
  const csv = [headers, ...rows]
    .map(row => row.map(cell => `"${String(cell).replace(/"/g, '""')}"`).join(","))
    .join("\n");
  const blob = new Blob(["\ufeff" + csv], { type: "text/csv;charset=utf-8;" });
  const url = URL.createObjectURL(blob);
  const a = document.createElement("a");
  a.href = url;
  a.download = `leads-hipotecafacil-${new Date().toISOString().slice(0, 10)}.csv`;
  a.click();
  URL.revokeObjectURL(url);
}

export default function Admin() {
  const [inputPwd, setInputPwd] = useState("");
  const [password, setPassword] = useState("");
  const [authError, setAuthError] = useState(false);

  const headers = { "x-admin-password": password };

  const statsQuery = useQuery<Stats>({
    queryKey: ["/api/admin/stats", password],
    queryFn: async () => {
      const r = await fetch("/api/admin/stats", { headers });
      if (r.status === 401) throw new Error("unauthorized");
      return r.json();
    },
    enabled: !!password,
    retry: false,
  });

  const leadsQuery = useQuery<Lead[]>({
    queryKey: ["/api/admin/leads", password],
    queryFn: async () => {
      const r = await fetch("/api/admin/leads", { headers });
      if (r.status === 401) throw new Error("unauthorized");
      return r.json();
    },
    enabled: !!password,
    retry: false,
  });

  const unauthorized =
    (statsQuery.isError && statsQuery.error?.message === "unauthorized") ||
    (leadsQuery.isError && leadsQuery.error?.message === "unauthorized");

  const handleLogin = (e: React.FormEvent) => {
    e.preventDefault();
    setAuthError(false);
    setPassword(inputPwd);
  };

  if (unauthorized && password) {
    return (
      <LoginScreen
        inputPwd={inputPwd}
        setInputPwd={setInputPwd}
        onSubmit={(e) => {
          e.preventDefault();
          setAuthError(false);
          setPassword(inputPwd);
        }}
        error="Contraseña incorrecta. Inténtalo de nuevo."
      />
    );
  }

  if (!password) {
    return (
      <LoginScreen
        inputPwd={inputPwd}
        setInputPwd={setInputPwd}
        onSubmit={handleLogin}
        error={authError ? "Contraseña incorrecta. Inténtalo de nuevo." : undefined}
      />
    );
  }

  const stats = statsQuery.data;
  const leads = leadsQuery.data ?? [];
  const isLoading = statsQuery.isLoading || leadsQuery.isLoading;

  return (
    <div className="min-h-screen bg-slate-50 dark:bg-slate-950">
      {/* Header */}
      <header className="bg-white dark:bg-slate-900 border-b border-slate-200 dark:border-slate-800 sticky top-0 z-50">
        <div className="container mx-auto px-4 max-w-7xl flex items-center justify-between h-16">
          <div className="flex items-center gap-3">
            <div className="bg-primary/10 p-2 rounded-lg">
              <BarChart3 className="h-5 w-5 text-primary" />
            </div>
            <div>
              <h1 className="font-bold text-slate-900 dark:text-white text-lg leading-none">Panel de Administración</h1>
              <p className="text-xs text-muted-foreground">HipotecaFácil</p>
            </div>
          </div>
          <Button variant="ghost" size="sm" onClick={() => setPassword("")} className="gap-2 text-muted-foreground">
            <LogOut className="h-4 w-4" />
            Cerrar sesión
          </Button>
        </div>
      </header>

      <main className="container mx-auto px-4 max-w-7xl py-8 space-y-8">

        {isLoading && (
          <div className="text-center py-12 text-muted-foreground">Cargando datos...</div>
        )}

        {!isLoading && (
          <>
            {/* Stats Cards */}
            <div className="grid sm:grid-cols-3 gap-4">
              <Card className="shadow-sm">
                <CardContent className="p-6 flex items-center gap-4">
                  <div className="bg-blue-100 dark:bg-blue-900/30 p-3 rounded-xl">
                    <Eye className="h-6 w-6 text-blue-600 dark:text-blue-400" />
                  </div>
                  <div>
                    <p className="text-sm text-muted-foreground">Total visitas</p>
                    <p className="text-3xl font-bold text-slate-900 dark:text-white">{stats?.total ?? 0}</p>
                  </div>
                </CardContent>
              </Card>

              <Card className="shadow-sm">
                <CardContent className="p-6 flex items-center gap-4">
                  <div className="bg-emerald-100 dark:bg-emerald-900/30 p-3 rounded-xl">
                    <Users className="h-6 w-6 text-emerald-600 dark:text-emerald-400" />
                  </div>
                  <div>
                    <p className="text-sm text-muted-foreground">Leads recibidos</p>
                    <p className="text-3xl font-bold text-slate-900 dark:text-white">{leads.length}</p>
                  </div>
                </CardContent>
              </Card>

              <Card className="shadow-sm">
                <CardContent className="p-6 flex items-center gap-4">
                  <div className="bg-violet-100 dark:bg-violet-900/30 p-3 rounded-xl">
                    <BarChart3 className="h-6 w-6 text-violet-600 dark:text-violet-400" />
                  </div>
                  <div>
                    <p className="text-sm text-muted-foreground">Páginas distintas</p>
                    <p className="text-3xl font-bold text-slate-900 dark:text-white">{stats?.byPath.length ?? 0}</p>
                  </div>
                </CardContent>
              </Card>
            </div>

            {/* Visitas por página */}
            {stats && stats.byPath.length > 0 && (
              <Card className="shadow-sm">
                <CardHeader>
                  <CardTitle className="flex items-center gap-2 text-lg">
                    <Eye className="h-5 w-5 text-primary" />
                    Visitas por página
                  </CardTitle>
                  <CardDescription>Las páginas más visitadas desde que se activó el seguimiento</CardDescription>
                </CardHeader>
                <CardContent>
                  <div className="space-y-2">
                    {stats.byPath.map(({ path, count }) => {
                      const pct = Math.round((count / stats.total) * 100);
                      return (
                        <div key={path} className="flex items-center gap-3">
                          <span className="text-sm font-mono text-slate-600 dark:text-slate-400 w-56 truncate shrink-0">{path}</span>
                          <div className="flex-1 bg-slate-100 dark:bg-slate-800 rounded-full h-2 overflow-hidden">
                            <div className="bg-primary h-full rounded-full" style={{ width: `${pct}%` }} />
                          </div>
                          <span className="text-sm font-semibold text-slate-800 dark:text-slate-200 w-10 text-right shrink-0">{count}</span>
                        </div>
                      );
                    })}
                  </div>
                </CardContent>
              </Card>
            )}

            {/* Leads */}
            <Card className="shadow-sm">
              <CardHeader>
                <div className="flex items-center justify-between flex-wrap gap-4">
                  <div>
                    <CardTitle className="flex items-center gap-2 text-lg">
                      <Users className="h-5 w-5 text-primary" />
                      Contactos recibidos
                    </CardTitle>
                    <CardDescription>{leads.length} lead{leads.length !== 1 ? "s" : ""} en total</CardDescription>
                  </div>
                  {leads.length > 0 && (
                    <Button onClick={() => exportCSV(leads)} variant="outline" size="sm" className="gap-2">
                      <Download className="h-4 w-4" />
                      Exportar CSV
                    </Button>
                  )}
                </div>
              </CardHeader>
              <CardContent>
                {leads.length === 0 ? (
                  <div className="text-center py-12 text-muted-foreground">
                    <Users className="h-12 w-12 mx-auto mb-3 opacity-20" />
                    <p>Aún no hay ningún lead registrado.</p>
                    <p className="text-sm mt-1">Cuando alguien rellene el formulario de contacto aparecerá aquí.</p>
                  </div>
                ) : (
                  <div className="overflow-x-auto -mx-6">
                    <table className="w-full text-sm min-w-[900px]">
                      <thead>
                        <tr className="border-b border-slate-100 dark:border-slate-800">
                          {["Fecha", "Nombre", "Email", "Teléfono", "Finalidad", "Estado", "Precio", "Ahorro", "Situación laboral", "Ingresos"].map(h => (
                            <th key={h} className="text-left py-3 px-4 font-semibold text-xs text-muted-foreground uppercase tracking-wide whitespace-nowrap">{h}</th>
                          ))}
                        </tr>
                      </thead>
                      <tbody>
                        {leads.map((lead, i) => (
                          <tr key={lead.id} className={`border-b border-slate-50 dark:border-slate-800/50 hover:bg-slate-50 dark:hover:bg-slate-800/30 transition-colors ${i % 2 === 0 ? "" : "bg-slate-50/50 dark:bg-slate-900/20"}`}>
                            <td className="py-3 px-4 whitespace-nowrap text-xs text-muted-foreground">{formatDate(lead.createdAt)}</td>
                            <td className="py-3 px-4 font-medium whitespace-nowrap">{lead.nombre}</td>
                            <td className="py-3 px-4 text-primary whitespace-nowrap">{lead.email}</td>
                            <td className="py-3 px-4 whitespace-nowrap">{lead.telefono}</td>
                            <td className="py-3 px-4">
                              {lead.finalidad ? <Badge variant="secondary" className="text-xs whitespace-nowrap">{lead.finalidad}</Badge> : "—"}
                            </td>
                            <td className="py-3 px-4 whitespace-nowrap text-xs">{lead.estado ?? "—"}</td>
                            <td className="py-3 px-4 whitespace-nowrap font-medium">{formatCurrency(lead.precio)}</td>
                            <td className="py-3 px-4 whitespace-nowrap font-medium">{formatCurrency(lead.ahorro)}</td>
                            <td className="py-3 px-4 whitespace-nowrap text-xs">{lead.situacionLaboral ?? "—"}</td>
                            <td className="py-3 px-4 whitespace-nowrap font-medium">{formatCurrency(lead.ingresos)}</td>
                          </tr>
                        ))}
                      </tbody>
                    </table>
                  </div>
                )}
              </CardContent>
            </Card>
          </>
        )}
      </main>
    </div>
  );
}

function LoginScreen({
  inputPwd,
  setInputPwd,
  onSubmit,
  error,
}: {
  inputPwd: string;
  setInputPwd: (v: string) => void;
  onSubmit: (e: React.FormEvent) => void;
  error?: string;
}) {
  return (
    <div className="min-h-screen bg-slate-50 dark:bg-slate-950 flex items-center justify-center p-4">
      <Card className="w-full max-w-sm shadow-xl">
        <CardHeader className="text-center pb-4">
          <div className="bg-primary/10 w-16 h-16 rounded-2xl flex items-center justify-center mx-auto mb-4">
            <Lock className="h-8 w-8 text-primary" />
          </div>
          <CardTitle className="text-2xl">Panel de Administración</CardTitle>
          <CardDescription>Introduce la contraseña para acceder</CardDescription>
        </CardHeader>
        <CardContent>
          <form onSubmit={onSubmit} className="space-y-4">
            <Input
              type="password"
              placeholder="Contraseña"
              value={inputPwd}
              onChange={(e) => setInputPwd(e.target.value)}
              autoFocus
              className={error ? "border-red-400 focus-visible:ring-red-400" : ""}
            />
            {error && <p className="text-sm text-red-600 dark:text-red-400">{error}</p>}
            <Button type="submit" className="w-full">
              Entrar
            </Button>
          </form>
        </CardContent>
      </Card>
    </div>
  );
}
