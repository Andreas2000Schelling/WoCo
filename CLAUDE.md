# WoCo

Mobil webapp i React, TypeScript og Vite, bygget fra en Figma-prototype.

## Regler

- Brug altid tokens fra `src/styles/tokens.css`. Aldrig hardcodede farver, størrelser eller afstande.
- WCAG 2.1 AA er et krav: semantisk HTML, synlig fokus, tastaturbetjening, tekstalternativer.
- Respektér `prefers-reduced-motion`.
- Det er en mobilapp (390 px design). Byg ikke desktop-layout: på større skærme ligger appen i en centreret kolonne (`--app-max-width`). Brug kun mobilværdierne i v1.
- Figma er source of truth for tokens. Ret dem i Figma først, og opdatér derefter `tokens.css`.
- Byg ikke noget, jeg ikke har bedt om.
