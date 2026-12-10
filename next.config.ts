import type { NextConfig } from "next";

const enDeveloppement = process.env.NODE_ENV === "development";

// Content-Security-Policy : d'où la page a le droit de charger ses ressources
const csp = [
  // Par défaut : seulement notre propre site
  "default-src 'self'",
  // Next.js injecte de petits scripts dans la page ; en dev, le rechargement à chaud a besoin de eval
  `script-src 'self' 'unsafe-inline'${enDeveloppement ? " 'unsafe-eval'" : ""}`,
  // Tailwind et React utilisent des styles dans la page
  "style-src 'self' 'unsafe-inline'",
  "img-src 'self' data: blob:",
  "font-src 'self'",
  "connect-src 'self'",
  // Aucun plugin (Flash, applets…)
  "object-src 'none'",
  // Empêche de changer l'adresse de base des liens
  "base-uri 'self'",
  // Les formulaires ne vont que chez nous… ou vers la page de paiement Stripe
  "form-action 'self' https://checkout.stripe.com",
  // Personne ne peut nous mettre dans une iframe (version moderne de X-Frame-Options)
  "frame-ancestors 'none'",
].join("; ");

// En-têtes de sécurité envoyés avec chaque page
const entetesSecurite = [
  // Limite les sources de scripts, styles et images (protection contre le XSS)
  { key: "Content-Security-Policy", value: csp },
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