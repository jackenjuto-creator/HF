import express, { type Express } from "express";
import fs from "fs";
import path from "path";

export function serveStatic(app: Express) {
  const distPath = path.resolve(__dirname, "public");
  if (!fs.existsSync(distPath)) {
    throw new Error(
      `Could not find the build directory: ${distPath}, make sure to build the client first`,
    );
  }

  // Servir archivos estáticos con cabeceras de cache y soporte GZIP precomprimido
  app.use(express.static(distPath, {
    maxAge: "7d",
    etag: true,
    lastModified: true,
    setHeaders: (res, filePath) => {
      // Cache largo para assets con hash (JS/CSS con fingerprint de vite)
      if (filePath.match(/\.(js|css|png|jpg|jpeg|gif|ico|woff|woff2|ttf|svg)$/)) {
        res.setHeader("Cache-Control", "public, max-age=604800, immutable");
      }
      // Cabecera Vary para que CDNs sirvan la versión comprimida correcta
      res.setHeader("Vary", "Accept-Encoding");
    }
  }));

  // fall through to index.html si el fichero no existe (SPA routing)
  app.use("/{*path}", (_req, res) => {
    res.sendFile(path.resolve(distPath, "index.html"));
  });
}
