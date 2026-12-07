// Собирает dist четырёх приложений в site/<app>/ и кладёт индекс-страницу для GitHub Pages.
import { cpSync, existsSync, mkdirSync, rmSync, writeFileSync } from 'node:fs';

const apps = [['yacht-m3', 'Yacht · Material 3']];

rmSync('site', { recursive: true, force: true });
mkdirSync('site');
for (const [app] of apps) {
  const dist = `apps/${app}/dist`;
  if (!existsSync(dist)) throw new Error(`${dist} не найден — сначала соберите приложение`);
  cpSync(dist, `site/${app}`, { recursive: true });
}
const links = apps.map(([app, title]) => `<li><a href="./${app}/">${title}</a></li>`).join('\n      ');
writeFileSync(
  'site/index.html',
  `<!doctype html>
<html lang="it">
  <head><meta charset="utf-8" /><meta name="viewport" content="width=device-width, initial-scale=1" /><title>Yacht</title></head>
  <body>
    <h1>Yacht</h1>
    <ul>
      ${links}
    </ul>
  </body>
</html>
`,
);
writeFileSync('site/.nojekyll', '');
console.log('site/ готов');
