# Jens op maat — website

Website voor **Jens op maat**, schrijnwerkerij en maatwerk in hout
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
assets/img/logo.svg      logo (tijdelijk — vervangen door het echte)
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
Vervang `assets/img/logo.svg` (en `favicon.svg`) door het echte logo. Is het een PNG/JPG, zet het bv. in
`assets/img/logo.png` en vervang in `index.html` overal `logo.svg` door `logo.png`.

### Realisaties toevoegen
1. Zet de foto in `assets/img/projecten/` (liefst ±1600px breed, JPG/WebP, < 400 KB).
2. Voeg in `assets/js/projecten.js` een blok toe met `titel`, `categorie`, `plaats`, `jaar`, `tekst` en `foto`.

De projecten die er nu staan zijn **voorbeelden** met een houtstructuur als placeholder.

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
