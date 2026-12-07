# Interfacce yacht

## Link diretti

- [Yacht Aurelia](https://killedbycss.github.io/experiment-localize/a/)
- [Yacht Aurora](https://killedbycss.github.io/experiment-localize/b/)

Due prototipi di controllo yacht in italiano:

- `experiment-foodcourt-yacht-main`: Yacht Aurelia, interfaccia responsive per telefono e tablet. La pagina iniziale apre direttamente il pannello dello yacht; gli altri prototipi presenti nel codice non sono raggiungibili dal sito pubblicato.
- `tib-experiment-main/apps/yacht-m3`: Yacht Aurora, interfaccia Material 3. La cartella `site/` di questo progetto contiene soltanto lo yacht.

## Pubblicazione su GitHub Pages

Il workflow `.github/workflows/pages.yml` assembla entrambe le versioni in un unico sito: `/a/` per Aurelia e `/b/` per Aurora. Dopo aver inviato il repository su GitHub, scegli **GitHub Actions** come origine di Pages nelle impostazioni del repository. Il workflow parte sui push a `main` o manualmente. Dopo aver cambiato la sorgente di Pages, avvia nuovamente **Publish yacht interfaces**: la distribuzione precedente può ancora mostrare questo README.

## Verifica locale

```sh
cd experiment-foodcourt-yacht-main && npm ci && npm run build
cd ../tib-experiment-main && npm ci && npm run build:all
```
