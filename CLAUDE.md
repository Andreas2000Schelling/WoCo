# WoCo

Mobil webapp i React, TypeScript og Vite, bygget fra en Figma-prototype.

## Regler

- Brug altid tokens fra `src/styles/tokens.css`. Aldrig hardcodede farver, størrelser eller afstande.
- WCAG 2.1 AA er et krav: semantisk HTML, synlig fokus, tastaturbetjening, tekstalternativer.
- Respektér `prefers-reduced-motion`.
- Det er en mobilapp (390 px design). Byg ikke desktop-layout: på større skærme vises appen i en telefonramme (`src/components/PhoneFrame/`), og i lave vinduer ligger den i en centreret kolonne (`--app-max-width`). Brug Desktop-værdierne fra Figmas Responsive-samling i v1, fordi prototypen er tegnet med dem. Mobile-tilstanden bruges ikke, bortset fra teksten i mærker (`--paragraph-small-font-size-mobile`, 14 px).
- Figma er source of truth for tokens. Ret dem i Figma først, og opdatér derefter `tokens.css`.
- Tjek altid først, om der findes en variabel, der kan bruges. Matcher ingen præcist, så vælg den, der er tættest på. Opret ikke nye variabler til værdier, der kun bruges ét sted.
- Afstande hører til i Spacing (mellemrum) og Padding (luft). Lav aldrig variabler eller grupper, der er navngivet efter en skærm eller komponent.
- Byg ikke noget, jeg ikke har bedt om.

## Beslutninger for v1

- Købsflowet er Vælg kort → Kort varighed → Hvem skal med? → Dine oplysninger → Betaling → Kvittering (`src/screens/Checkout/`). Det er en demo: der betales ikke, og navn og email må aldrig gemmes, sendes eller stå i adressen. Demo-linjerne på Dine oplysninger og Betaling skal blive stående.
- Priserne er de officielle fra copenhagencard.com (hentet 23. december 2026) og står kun i `src/data/products.ts`. Børnekort koster penge, og der er højst 2 pr. voksen. Alle voucherkoder giver "Koden findes ikke".
- Kortet er et rigtigt kort: MapLibre GL JS med kortbilleder fra OpenFreeMap (OpenStreetMap-data), ikke et skærmbillede. Kildeangivelsen "© OpenStreetMap" skal være synlig. Pins ligger på rigtige koordinater. Listevisningen er det tilgængelige alternativ til kortet.
- Flowet er Forside → Behov onboarding → kort. Skærmen "Hvem er du?" udgår.
- Knapper er pilleformede: `border-radius: var(--border-radius-xxxxxxl)` (999 px), som i prototypen.
