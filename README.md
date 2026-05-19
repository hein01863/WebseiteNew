# bastianschenk.de

Statische Webseite für strategische Wahlkampfkommunikation auf Kommunalebene.

## Struktur

- `index.html` Landingpage
- `ueber-mich.html` separate Über-mich-Seite
- `impressum.html` und `datenschutz.html` echte Routen
- `assets/css/styles.css` Design-System und Komponentenklassen
- `assets/js/main.js` Scroll-Spy und Fade-in
- `assets/fonts/Inter-Variable.woff2` lokal gehostete Inter-Schrift

## Lokal ansehen

Die Seite funktioniert ohne Build-Schritt. Für Tests mit lokalen Pfaden:

```sh
python3 -m http.server 8080
```

Dann `http://127.0.0.1:8080` öffnen.

## Optionales Pilotangebot

Die Pilotsektion ist im HTML vorhanden und aktuell ausgeblendet:

```html
<section class="section section--light-deep section--compact section--very-narrow section--optional is-hidden" id="pilotangebot">
```

Zum Aktivieren die Klasse `is-hidden` entfernen.
