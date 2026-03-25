const fs = require('fs');
const path = require('path');
// Asumimos que blog-data.ts existe y podemos extraer los slugs
const blogDataRaw = fs.readFileSync(path.join(__dirname, '../client/src/lib/blog-data.ts'), 'utf8');

// Extraer todos los slugs usando una expresión regular
const slugRegex = /slug:\s*["']([^"']+)["']/g;
const slugs = [];
let match;

while ((match = slugRegex.exec(blogDataRaw)) !== null) {
  slugs.push(match[1]);
}

console.log(`Encontrados ${slugs.length} artículos del blog.`);

const domain = 'https://hipoteca-facil.com';

// Páginas estáticas
const staticPages = [
  { path: '', priority: '1.0', changefreq: 'daily' },
  { path: 'simuladores', priority: '0.9', changefreq: 'weekly' },
  { path: 'comparadores', priority: '0.9', changefreq: 'weekly' },
  { path: 'calculadora-hipoteca', priority: '0.9', changefreq: 'monthly' },
  { path: 'gastos-compraventa', priority: '0.9', changefreq: 'monthly' },
  { path: 'comprar-vs-alquilar', priority: '0.9', changefreq: 'monthly' },
  { path: 'fija-vs-variable', priority: '0.9', changefreq: 'monthly' },
  { path: 'mercado', priority: '0.8', changefreq: 'weekly' },
  { path: 'diccionario', priority: '0.7', changefreq: 'monthly' },
  { path: 'blog', priority: '0.8', changefreq: 'daily' },
  { path: 'mejor-hipoteca', priority: '0.9', changefreq: 'monthly' },
  { path: 'aviso-legal', priority: '0.3', changefreq: 'yearly' },
  { path: 'privacidad', priority: '0.3', changefreq: 'yearly' },
  { path: 'cookies', priority: '0.3', changefreq: 'yearly' }
];

let xml = `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
`;

// Añadir páginas estáticas
for (const page of staticPages) {
  const urlPath = page.path ? `/${page.path}` : '';
  xml += `  <url>
    <loc>${domain}${urlPath}</loc>
    <changefreq>${page.changefreq}</changefreq>
    <priority>${page.priority}</priority>
  </url>
`;
}

// Añadir páginas dinámicas (blog)
for (const slug of slugs) {
  xml += `  <url>
    <loc>${domain}/blog/${slug}</loc>
    <changefreq>monthly</changefreq>
    <priority>0.6</priority>
  </url>
`;
}

xml += `</urlset>`;

fs.writeFileSync(path.join(__dirname, '../client/public/sitemap.xml'), xml);
console.log('Sitemap.xml generado correctamente con ' + (staticPages.length + slugs.length) + ' URLs.');
