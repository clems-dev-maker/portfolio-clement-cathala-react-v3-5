import fs from "node:fs";
import path from "node:path";

const root = process.cwd();
const required = [
  "src/main.jsx",
  "src/styles.css",
  "public/cv/CV_Clement_Cathala_Developpeur_FullStack_2026.pdf",
  "public/projects/ecommerce/home.webp",
  "public/projects/ecommerce/detail.webp",
  "public/projects/ecommerce/cart.webp",
  "public/projects/weather/home.webp",
  "public/projects/weather/forecast.webp",
  "public/projects/weather/favorites.webp",
  "public/projects/portfolio/demo-page-1.webp",
  "public/projects/portfolio/demo-page-3.webp",
  "public/projects/portfolio/demo-page-6.webp"
];
const failures = [];
for (const relative of required) {
  if (!fs.existsSync(path.join(root, relative))) failures.push(`Ressource du portfolio manquante : ${relative}`);
}
const source = fs.readFileSync(path.join(root, "src/main.jsx"), "utf8");
for (const marker of ["case-study", "projectFilter", "portfolio-theme", "clementcathala430@gmail.com", "https://github.com/clems-dev-maker"]) {
  if (!source.includes(marker)) failures.push(`Élément attendu absent du code : ${marker}`);
}
for (const marker of ["Portfolio Intelligence v3.0.54.1", "https://github.com/clems-dev-maker/Portfolio-Intelligence/releases/tag/v3.0.54.1", "https://github.com/clems-dev-maker/Portfolio-Intelligence/actions/runs/50615784071", 'value: "352"', 'value: "4 224"', 'value: "12/12"', "données fictives uniquement"]) {
  if (!source.includes(marker)) failures.push(`Preuve de publication absente : ${marker}`);
}
for (const old of ["Portfolio Intelligence v2.6", "github.com/clems-dev-maker/portfolio_v2_6", "/projects/portfolio/dashboard.webp", "/projects/portfolio/excel.webp", "/projects/portfolio/pdf.webp"]) {
  if (source.includes(old)) failures.push(`Référence obsolète détectée : ${old}`);
}
const allowedPortfolioMedia = new Set(["demo-page-1.webp", "demo-page-3.webp", "demo-page-6.webp"]);
for (const file of fs.readdirSync(path.join(root, "public/projects/portfolio"))) {
  if (!allowedPortfolioMedia.has(file)) failures.push(`Média Portfolio Intelligence non approuvé : ${file}`);
}
if (failures.length) {
  console.error("❌ Contrôle contenu V3.6 échoué :");
  failures.forEach(item => console.error(`- ${item}`));
  process.exit(1);
}
console.log("✅ Contrôle contenu V3.6 réussi.");
