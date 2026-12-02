# Jackson Chen’s portfolio

I’m a computer science student at Princeton. I build tools for students and study how heat exposure varies across communities. [Visit my portfolio](https://jacksonc2630.github.io/) for the maps, prototype photos, and my résumé.

## Start with these projects

| Project | What you can inspect |
| --- | --- |
| [Heat exposure on Native lands](https://github.com/Jacksonc2630/HazardousHeatExposureinNativeLands) | Territory-level maps and the analysis behind the increase in hazardous-heat days in 177 territories. |
| [NYC heat vulnerability](https://github.com/Jacksonc2630/AccessUrbanHeatAdaptationNYC) | A neighborhood index with separate maps for heat, social vulnerability, and cooling infrastructure. |
| [COGO](https://github.com/Jacksonc2630/ConstructionWorkersOnTheGo) | My Arduino firmware for our student team’s watch and helmet prototype. |

## View the site locally

Run `python -m http.server 8000` from the repository root and open [the homepage](http://localhost:8000/). The site is static HTML and CSS. Project pages share a stylesheet and keep their images under `Projects/assets/`.

## Try the project demos

Open the Projects section on the local homepage. InSight, RiskyHeat, and TactMaps each include a browser demo and build plan. Keep the local server running so the browser can load the JavaScript modules.

Run the regression tests from the repository root with Node.js.

```sh
node --test
```
