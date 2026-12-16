// Construit la version rapide de rideaux-sur-mesure.html :
//  - JSX précompilé et minifié (plus de Babel dans le navigateur) ;
//  - React / ReactDOM en version production + framer-motion, dans un seul fichier ;
//  - CSS Tailwind figé (plus de CDN qui compile la page au chargement), intégré dans la page.
// Après toute modification de src/*.jsx, styles.css ou rideaux.css utilisés par la page :
//   cd scripts && npm install && npm run build
import { readFileSync, writeFileSync, mkdirSync } from "node:fs";
import { execFileSync } from "node:child_process";
import { createRequire } from "node:module";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";
import * as esbuild from "esbuild";
import { createHash } from "node:crypto";

const here = dirname(fileURLToPath(import.meta.url));
const root = join(here, "..");
const require = createRequire(import.meta.url);
const SRC = ["icons", "data", "primitives", "Nav", "Intro", "Footer", "RideauxPage"];

// 1) JavaScript
const app = SRC.map((f) => {
  const code = readFileSync(join(root, "src", f + ".jsx"), "utf8");
  return esbuild.transformSync(code, {
    loader: "jsx", jsxFactory: "React.createElement", jsxFragment: "React.Fragment",
    target: "es2019", sourcefile: f + ".jsx",
  }).code;
}).join("\n;\n");
const appMin = esbuild.transformSync(`(function(){\n${app}\n})();`, { minify: true, target: "es2019" }).code;
const vendor = [
  join(here, "node_modules/react/umd/react.production.min.js"),
  join(here, "node_modules/react-dom/umd/react-dom.production.min.js"),
  join(here, "node_modules/framer-motion/dist/framer-motion.js"),
].map((p) => readFileSync(p, "utf8").replace(/\/\/# sourceMappingURL=.*$/m, "")).join("\n;\n");
mkdirSync(join(root, "assets/rideaux"), { recursive: true });
const js = vendor + "\n;\n" + appMin;
writeFileSync(join(root, "assets/rideaux/app.js"), js);
const jsHash = createHash("sha256").update(js).digest("hex").slice(0, 10);

// 1b) Pré-rendu HTML : la page complète est rendue ici (React côté serveur, dans un DOM simulé),
// puis React la reprend dans le navigateur (hydratation). Le texte s'affiche avant le JavaScript.
const { JSDOM } = require(join(here, "node_modules/jsdom"));
const dom = new JSDOM('<!doctype html><div id="root"></div>', { url: "https://ouaddi-living.vercel.app/rideaux-sur-mesure.html", runScripts: "outside-only", pretendToBeVisual: true });
const w = dom.window;
w.matchMedia = () => ({ matches: false, addListener() {}, removeListener() {}, addEventListener() {}, removeEventListener() {} });
w.IntersectionObserver = class { observe() {} unobserve() {} disconnect() {} };
w.TextEncoder = TextEncoder;
w.__RD_SSR__ = true;
w.eval(js);
w.eval(readFileSync(join(here, "node_modules/react-dom/umd/react-dom-server-legacy.browser.production.min.js"), "utf8"));
const ssr = w.ReactDOMServer.renderToString(w.React.createElement(w.RideauxPage));
if (ssr.length < 20000) throw new Error("Pré-rendu trop court : " + ssr.length);

// 2) CSS : styles.css + rideaux.css, puis Tailwind (même ordre qu'avec le CDN, qui ajoutait ses styles en dernier)
const twIn = join(here, ".tw-input.css");
const twOut = join(here, ".tw-output.css");
writeFileSync(twIn, "@tailwind base;\n@tailwind components;\n@tailwind utilities;\n");
execFileSync(process.execPath, [join(here, "node_modules/tailwindcss/lib/cli.js"), "-c", join(here, "tailwind.rideaux.config.cjs"), "-i", twIn, "-o", twOut, "--minify"], { cwd: here, stdio: "inherit" });
const css = esbuild.transformSync(
  readFileSync(join(root, "styles.css"), "utf8") + "\n" + readFileSync(join(root, "rideaux.css"), "utf8"),
  { loader: "css", minify: true }
).code + readFileSync(twOut, "utf8");

// 3) CSS intégré dans la page, entre les deux marqueurs
const pagePath = join(root, "rideaux-sur-mesure.html");
const page = readFileSync(pagePath, "utf8");
const re = /(<!-- build:css -->)[\s\S]*?(<!-- \/build:css -->)/;
if (!re.test(page)) throw new Error("Marqueurs build:css introuvables dans rideaux-sur-mesure.html");
const reJs = /(<!-- build:js -->)[\s\S]*?(<!-- \/build:js -->)/;
if (!reJs.test(page)) throw new Error("Marqueurs build:js introuvables dans rideaux-sur-mesure.html");
writeFileSync(pagePath, page
  .replace(re, `$1\n<style>${css.replace(/<\/style/gi, "<\\/style")}</style>\n$2`)
  .replace(reJs, `$1\n<link rel="preload" as="script" href="assets/rideaux/app.js?v=${jsHash}">\n<script>/* Le script est téléchargé tout de suite, mais exécuté juste après le premier affichage de la page */document.addEventListener("DOMContentLoaded",function(){requestAnimationFrame(function(){requestAnimationFrame(function(){setTimeout(function(){var s=document.createElement("script");s.src="assets/rideaux/app.js?v=${jsHash}";document.body.appendChild(s)},0)})})});</script>\n$2`)
  .replace(/<div id="root"[^>]*>[\s\S]*?<!-- \/build:ssr -->/, () => `<div id="root" data-rd-ssr="">${ssr}</div><!-- /build:ssr -->`));

const kb = (n) => (n / 1024).toFixed(1) + " Ko";
console.log("app.js :", kb(Buffer.byteLength(js)), "| HTML pré-rendu :", kb(Buffer.byteLength(ssr)), "| CSS intégré :", kb(Buffer.byteLength(css)));
