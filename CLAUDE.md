# WoCo

Mobil webapp i React, TypeScript og Vite, bygget fra en Figma-prototype.

## Regler

- Brug altid tokens fra `src/styles/tokens.css`. Aldrig hardcodede farver, størrelser eller afstande.
- WCAG 2.1 AA er et krav: semantisk HTML, synlig fokus, tastaturbetjening, tekstalternativer.
- Respektér `prefers-reduced-motion`.
- Det er en mobilapp (390 px design). Byg ikke desktop-layout: på større skærme vises appen i en telefonramme (`src/components/PhoneFrame/`), og i lave vinduer ligger den i en centreret kolonne (`--app-max-width`). Brug Desktop-værdierne fra Figmas Responsive-samling i v1, fordi prototypen er tegnet med dem. Mobile-tilstanden bruges ikke.
- Figma er source of truth for tokens. Ret dem i Figma først, og opdatér derefter `tokens.css`.
- Byg ikke noget, jeg ikke har bedt om.

## Beslutninger for v1

- Købsflowet er ikke med. "Køb et CPH Card" og "DIT KORT" fører til Vælg kort, og dér stopper det. Det bygges senere.
- Kortet er et rigtigt kort: MapLibre GL JS med kortbilleder fra OpenFreeMap (OpenStreetMap-data), ikke et skærmbillede. Kildeangivelsen "© OpenStreetMap" skal være synlig. Pins ligger på rigtige koordinater. Listevisningen er det tilgængelige alternativ til kortet.
- Flowet er Forside → Behov onboarding → kort. Skærmen "Hvem er du?" udgår.
- Knapper er pilleformede: `border-radius: var(--border-radius-xxxxxxl)` (999 px), som i prototypen.
