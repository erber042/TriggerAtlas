# TriggerAtlas 3D

Interaktiver 3D-Triggerpunkt-Atlas im Holomodus mit 58 Travell-Simons-Punkten, 26 anklickbaren Schmerzzonen, umschaltbarem männlichem und weiblichem 3D-Modell, Massage-Timer, Dehnübungen, Schmerztagebuch und 5 Sprachen (DE, EN, KO, RU, CS).

---

## Schritt-für-Schritt-Anleitung für Anfänger: Kostenlos auf GitHub Pages online stellen & auf Android installieren

Das Projekt ist bereits vollständig für **GitHub Pages** eingerichtet. Du musst keinen Code mehr anfassen — nur diese 4 kurzen Schritte ausführen:

### Schritt 1: Neue Änderungen einmal zu GitHub synchronisieren
1. Klicke in deinem Editor noch einmal auf **GitHub Sync / Push**, damit der neue automatische Veröffentlichungs-Workflow (`.github/workflows/deploy-pages.yml`) auf GitHub ankommt.

### Schritt 2: Prüfen, ob das Repository „Public“ (öffentlich) ist
*(Bei einem kostenlosen GitHub-Konto funktioniert GitHub Pages nur für öffentliche Repositories.)*
1. Öffne dein Repository auf **github.com**.
2. Klicke oben auf **Settings** (Einstellungen).
3. Scrolle ganz nach unten zur **Danger Zone** → **Change repository visibility** → stelle auf **Public** um (falls es schon *Public* ist, kannst du diesen Schritt überspringen).

### Schritt 3: Automatische Veröffentlichung abwarten (1–2 Minuten)
1. Durch `enablement: true` aktiviert der Workflow **GitHub Pages** bei einem öffentlichen Repository automatisch selbst.
2. Öffne auf GitHub oben den Tab **Actions** und warte **1–2 Minuten**, bis beim Lauf *Deploy TriggerAtlas 3D to GitHub Pages* ein grüner Haken erscheint.
3. Klicke auf den abgeschlossenen Lauf (oder öffne **Settings → Pages**): Dort steht nun deine fertige HTTPS-Adresse, z. B.:
   `https://DEIN-NAME.github.io/DEIN-REPO/`
4. *(Falls es wider Erwarten nicht automatisch startet: stelle unter **Settings → Pages → Source** einmalig auf **GitHub Actions** um und starte den Workflow unter **Actions → Run workflow** neu.)*

### Schritt 4: Auf dem Android-Handy als echte App installieren
1. Öffne deine neue `https://…github.io/…`-Adresse auf dem Android-Handy in **Google Chrome**.
2. Tippe auf das Installations-Banner oder oben in der App auf **App installieren** (alternativ im Chrome-Menü `⋮` auf **App installieren** / **Zum Startbildschirm hinzufügen**).
3. Fertig! TriggerAtlas 3D liegt jetzt mit eigenem Symbol auf deinem Startbildschirm, startet im Vollbild ohne Adressleiste und funktioniert nach dem ersten Laden auch **komplett offline** (inkl. beider 3D-Modelle).

---

## Zukünftige Änderungen automatisch aktualisieren
Jedes Mal, wenn du später neue Änderungen zu GitHub synchronisierst, baut und aktualisiert GitHub deine Website automatisch innerhalb von 1–2 Minuten neu.

## Lokal auf dem PC starten (optional)
```bash
npm install --legacy-peer-deps
npm run dev
```
