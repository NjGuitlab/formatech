import type { NextConfig } from "next";

// En-têtes de sécurité envoyés avec chaque page
const entetesSecurite = [
  // Le navigateur ne devine pas le type d'un fichier (un .txt ne sera jamais exécuté comme script)
  { key: "X-Content-Type-Options", value: "nosniff" },
  // Personne ne peut afficher FormaTech dans une iframe (clickjacking)
  { key: "X-Frame-Options", value: "DENY" },
  // Vers un autre site, on n'envoie que le domaine, jamais l'URL complète
  { key: "Referrer-Policy", value: "strict-origin-when-cross-origin" },
  // Le site n'a pas besoin de la caméra, du micro ni de la position
  { key: "Permissions-Policy", value: "camera=(), microphone=(), geolocation=()" },
];

// HSTS : force le HTTPS pendant 2 ans. Seulement en production (en local, on est en HTTP)
if (process.env.NODE_ENV === "production") {
  entetesSecurite.push({ key: "Strict-Transport-Security", value: "max-age=63072000; includeSubDomains" });
}

const nextConfig: NextConfig = {
  cacheComponents: true,
  partialPrefetching: true,
  turbopack: {
    rules: {
      "*.css": {
        loaders: ["@tailwindcss/turbopack"],
        as: "*.css",
      },
    },
  },
  // Retire l'en-tête « X-Powered-By: Next.js »
  poweredByHeader: false,
  async headers() {
    return [{ source: "/:path*", headers: entetesSecurite }];
  },
};

export default nextConfig;