# Jens op maat — website

Website voor **Jens op maat**, timmer- en schrijnwerk op maat
([Instagram @jensopmaat](https://www.instagram.com/jensopmaat/)).

Doel: zichtbaarheid en een helder overzicht van de realisaties, met een contactformulier voor aanvragen.

## Opbouw

Statische site, geen build-stap nodig: HTML, CSS en een beetje JavaScript.

```
index.html               de pagina (hero, realisaties, diensten, werkwijze, over, contact)
assets/css/tokens.css    design tokens: kleur, typografie, spacing, radius, schaduw, motion
assets/css/main.css      componenten (gebruiken enkel tokens)
assets/js/projecten.js   ← HIER beheer je de realisaties
assets/js/main.js        filters, lightbox, thema, formulier
assets/img/logo*.svg     logo (donker + wit), beeldmerk (boomschijf), favicon, og-image.png
assets/img/projecten/    projectfoto's
```

### Astryx-principes

Het ontwerp volgt de principes van [Astryx](https://astryx.atmeta.com/), het open-source design system van Meta:

- **Systeem vs. thema**: componenten regelen gedrag, toegankelijkheid en kwaliteit; het uiterlijk zit volledig in een
  aparte tokenlaag (`tokens.css`). Een ander uiterlijk = enkel tokens aanpassen.
- **Semantische tokens** met Astryx-naamgeving (`--color-background-surface`, `--color-text-secondary`,
  `--radius-inner/element/container`, `--shadow-low/med/high`, `--spacing-4` = 16px, motion-tokens).
- **Thema's**: licht en donker (volgt de systeeminstelling, met een schakelaar).
- **Toegankelijk**: skip-link, zichtbare focus, toetsenbordbediening, `aria`-labels, foutmeldingen bij velden,
  `prefers-reduced-motion` gerespecteerd, aanraakdoelen ≥ 44px.

## Aanpassen

### Logo
Het logo is als vector nagetekend op basis van het Instagram-logo (lettertype URW Gothic, omgezet naar paden),
zodat het scherp blijft op elk formaat. Er zijn varianten voor licht en donker thema (`logo.svg`, `logo-wit.svg`)
en een los beeldmerk met de boomschijf (`beeldmerk*.svg`), dat ook als favicon dient.
Heb je het originele vectorbestand van de ontwerper, vervang dan deze bestanden met dezelfde namen.

### Realisaties toevoegen
1. Zet de foto in `assets/img/projecten/` (liefst ±1600px breed, JPG/WebP, < 400 KB).
2. Voeg in `assets/js/projecten.js` een blok toe met `titel`, `categorie`, `plaats`, `jaar`, `tekst` en `foto`.

De foto's komen van Instagram (±512×640 px). Originele foto's van gsm of camera geven een scherper resultaat:
vervang het bestand met dezelfde naam en verhoog het versienummer. Zonder foto toont een project een houtstructuur.

### Contactformulier
Het formulier werkt zonder server via [Formspree](https://formspree.io) (gratis tot 50 berichten/maand):

1. Maak een formulier aan op formspree.io met het e-mailadres van Jens.
2. Vervang in `index.html` `https://formspree.io/f/JOUW_FORM_ID` door de eigen URL.

Zolang dat niet ingesteld is, opent het formulier het e-mailprogramma van de bezoeker met een ingevuld bericht
naar het adres uit de contactsectie (`info@jensopmaat.be` — **controleer/vervang dit adres**).

## Lokaal bekijken

```bash
python3 -m http.server 8000
```

Open daarna http://localhost:8000.

## Online zetten

Een GitHub Actions-workflow (`.github/workflows/pages.yml`) publiceert de site op GitHub Pages bij elke push naar
`main`. Activeer in de repo-instellingen: *Settings → Pages → Source: GitHub Actions*. Een eigen domein
(bv. `jensopmaat.be`) kan daar ook ingesteld worden. Netlify of Cloudflare Pages werken eveneens (map `.` publiceren).

### Cache: versienummer verhogen
In `index.html` hebben de links naar CSS, JavaScript en afbeeldingen een versienummer (`?v=…`). Pas je zo'n bestand
aan, verhoog dan dat nummer (overal hetzelfde, bv. de datum). Anders kunnen bezoekers tot 10 minuten de oude
versie uit hun cache blijven zien, of een mix van oud en nieuw.
