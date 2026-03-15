# experimentation-portfolios

Different iterations of my portfolio site, archived here for reference.

## Experiments

| # | Name | Description | Live |
|---|------|-------------|------|
| 01 | [Original Portfolio](./01-original-portfolio/) | The first version -- multi-page Next.js site with particle background, SCSS modules, separate routes for education/research/skills | -- |
| 02 | [Brutalist Descent](./02-brutalist-descent/) | Dark brutalist single-page redesign. Scroll triggers a space-to-earth descent with stars, planets, comets, mountain silhouettes, sunset, and ocean. All portfolio sections below the fold. | [crypticcortex.vercel.app](https://crypticcortex.vercel.app) |
| 03 | [3D Globe](./03-3d-globe/) | Three.js globe from space showing earth with atmosphere shader, Bangalore marker, real-time weather effects (rain particles, clouds, sun rays) via Open-Meteo API. Orbit controls. | [crypticcortex.vercel.app/3dportfolio](https://crypticcortex.vercel.app/3dportfolio) (replaced by 04) |
| 04 | [3D Bangalore Cityscape](./04-3d-bangalore-cityscape/) | Procedural 3D Bangalore city. Scroll drives camera from street level through rooftops to a panoramic view. 180 InstancedMesh buildings, neon signs, lit windows at night, real-time weather with simulate buttons, sun/moon based on IST. Portfolio sections as glass-morphism overlays. | [crypticcortex.vercel.app/3dportfolio](https://crypticcortex.vercel.app/3dportfolio) |
| 05 | [Terminalmix](./05-terminalmix/) | Brutalist research-dashboard-IDE aesthetic. 3-column asymmetric grid: margin notes, main content, dashboard widgets. Interactive terminal with real commands. LaTeX-style section headings, git-log experience, JSON config skills, citation-format research. Cmd+K command palette. | -- |
| 06 | [Bento Editorial](./06-bento-editorial/) | Clean light-mode bento grid layout. Cards for hero, experience, projects, research, skills, achievements, GitHub activity, weather, and contact. Warm off-white (#FAF9F6) background, editorial typography. | -- |

## Tech

All experiments use Next.js 14, React 18, and are deployed on Vercel. The 3D ones use Three.js via @react-three/fiber and @react-three/drei.
