# Edelsteen E‑learning Starter

## Snel starten
1. `npm i`
2. `npm run dev`
3. Ga naar `/` → kies Leerling → kies Rekenen G4 of Nederlands G5.

## Content toevoegen
- Voeg MDX-lessen toe in `content/lessons/<vak-groep>/..` met front‑matter:

```md
---
title: "Titel"
quizId: qz-...
vak: Nederlands
groep: 5
---
# Lesdoel
...
```

- Voeg quizzen toe in `content/quizzes` (JSON). Koppel via `quizId`.

## Kerndoelen
- Leg in elk bestand een veld `kerndoelenRefs` of link in de tekst naar SLO.

## Rollen & dashboards
- Deze starter toont een basis leerlingflow + eenvoudige quiz. Het leerkrachtdashboard kan gevoed worden vanuit itemmetadata (per kerndoel score).
