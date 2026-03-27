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
      // Cache 1 año inmutable para assets con hash de Vite (JS, CSS, imágenes)
      if (filePath.match(/\/assets\/.*\.(js|css|png|jpg|jpeg|gif|webp|ico|woff|woff2|ttf|svg|avif)$/)) {
        res.setHeader("Cache-Control", "public, max-age=31536000, immutable");
      } else if (filePath.match(/\.(woff|woff2|ttf|otf)$/)) {
        res.setHeader("Cache-Control", "public, max-age=31536000, immutable");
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
