// Genera assets/redes.jpg (1200×630) a partir de herramientas/redes.html.
// Uso: node herramientas/redes.js   (necesita Playwright con Chromium)
// SPDX-License-Identifier: GPL-3.0-only
const path = require('path');
const { execSync } = require('child_process');
let playwright;
try { playwright = require('playwright'); }
catch (e) { playwright = require(execSync('npm root -g').toString().trim() + '/playwright'); }
(async () => {
  const navegador = await playwright.chromium.launch();
  const pagina = await navegador.newPage({ viewport: { width: 1200, height: 630 } });
  await pagina.goto('file://' + path.join(__dirname, 'redes.html'));
  await pagina.evaluate(() => document.fonts.ready);
  await pagina.screenshot({ path: path.join(__dirname, '..', 'assets', 'redes.jpg'), type: 'jpeg', quality: 88 });
  await navegador.close();
})();
