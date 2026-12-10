// Vérifie les en-têtes de sécurité renvoyés par l'application.
// npx tsx scripts/verifier-entetes.ts                         → http://localhost:3000/
// npx tsx scripts/verifier-entetes.ts https://formatech.vercel.app/
const url = process.argv[2] ?? "http://localhost:3000/";

// Chaque en-tête attendu, la valeur qu'il doit contenir et ce contre quoi il protège
const ATTENDUS = [
  { nom: "content-security-policy", valeur: "default-src", role: "limite les sources de scripts (XSS)" },
  { nom: "x-content-type-options", valeur: "nosniff", role: "le navigateur ne devine pas le type d'un fichier" },
  { nom: "x-frame-options", valeur: "DENY", role: "le site ne peut pas être mis dans une iframe (clickjacking)" },
  { nom: "referrer-policy", valeur: "strict-origin", role: "les URL complètes ne fuient pas vers d'autres sites" },
  { nom: "permissions-policy", valeur: "camera=()", role: "caméra, micro et géolocalisation désactivés" },
];

async function main() {
  const reponse = await fetch(url);
  console.log(`${url} → HTTP ${reponse.status}\n`);
  let problemes = 0;

  // 1. Les en-têtes qui doivent être présents
  for (const attendu of ATTENDUS) {
    const recu = reponse.headers.get(attendu.nom);
    if (recu && recu.includes(attendu.valeur)) {
      console.log(`✅ ${attendu.nom} : ${recu}`);
    } else {
      console.log(`❌ ${attendu.nom} : ${recu ?? "absent"}`);
      problemes++;
    }
    console.log(`   → ${attendu.role}`);
  }

  // 2. L'en-tête qui ne doit PAS être là : il annonce la technologie aux attaquants
  const poweredBy = reponse.headers.get("x-powered-by");
  if (poweredBy) {
    console.log(`❌ x-powered-by : ${poweredBy}`);
    problemes++;
  } else {
    console.log("✅ x-powered-by : absent");
  }

  // 3. HSTS : seulement vérifié en HTTPS (en local, on est en HTTP)
  const hsts = reponse.headers.get("strict-transport-security");
  if (hsts) {
    console.log(`✅ strict-transport-security : ${hsts}`);
  } else if (url.startsWith("https://")) {
    console.log("❌ strict-transport-security : absent");
    problemes++;
  } else {
    console.log("ℹ️  strict-transport-security : absent (normal en local)");
  }

  console.log(problemes === 0 ? "\nTout est en place." : `\n${problemes} problème(s).`);
  process.exitCode = problemes === 0 ? 0 : 1;
}

main();