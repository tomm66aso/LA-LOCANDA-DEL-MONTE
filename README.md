# La Locanda del Monte — sito vetrina v2

Sito statico (HTML/CSS/JS, zero framework) pronto per Vercel.

## Deploy su Vercel

**Opzione A — Drag & Drop**
Vai su vercel.com → New Project → trascina questa cartella.
Build command: nessuno. Output: la root.

**Opzione B — GitHub (consigliata)**
```bash
git init
git add .
git commit -m "La Locanda del Monte — sito v2"
```
Crea repo su GitHub, push, poi Import su Vercel.
Framework preset: **Other** — nessun build step.

---

## Configurazione form prenotazione (Formspree)

1. Crea account gratuito su https://formspree.io
2. New Project → copia l'ID del form (es. `xpwqdabc`)
3. In `script.js` riga 10, sostituisci:
   ```js
   var FORMSPREE_ID = 'YOUR_FORM_ID';
   ```
   con il tuo ID. Il form funzionerà subito.

Freemium: fino a 50 invii/mese gratis.
Per uso illimitato: piano paid (8$/mese) o alternativamente EmailJS.

---

## Aggiungere le foto reali

I blocchi galleria usano gradienti CSS come placeholder.
Per inserire le foto del ristorante:

1. Carica i file in una cartella `assets/` accanto a `index.html`
2. In `styles.css`, aggiungi `background-image` alle classi `.photo--*`:

```css
/* Panorama di Genova */
.photo--view    { background-image: url('assets/panorama.jpg'); }

/* Cucina: trenette, pasta */
.photo--food1   { background-image: url('assets/trenette.jpg'); }

/* Fritto di paranza */
.photo--food2   { background-image: url('assets/fritto.jpg'); }

/* Aperitivo sul sagrato */
.photo--outdoor { background-image: url('assets/sagrato.jpg'); }

/* La sala interna */
.photo--sala    { background-image: url('assets/sala.jpg'); }

/* I dolci */
.photo--dolce   { background-image: url('assets/dolci.jpg'); }

/* Sala interna (sezione La Locanda) */
.photo--interior{ background-image: url('assets/interno.jpg'); }

/* Tavola allestita (sezione Eventi) */
.photo--event   { background-image: url('assets/evento.jpg'); }
```

3. I gradienti CSS restano come overlay/fallback — le foto li sovrapponranno.

---

## Da aggiornare con il ristorante

- **Menù e prezzi** — sezione `#menu` in `index.html`: esempi plausibili, da sostituire
- **Orari** — da confermare con il ristorante (Google, mag 2026)
- **Privacy Policy** — aggiungere una pagina `privacy.html` e linkare nel form
- **Social** — aggiungere link Instagram/Facebook nel footer se disponibili
