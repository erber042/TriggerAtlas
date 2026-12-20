# TriggerAtlas 3D

Interaktiver 3D-Triggerpunkt-Atlas mit 50 Travell-Simons-Punkten, umschaltbarem männlichem und weiblichem 3D-Modell, Massage-Timer, Dehnübungen, Schmerztagebuch und 4 Sprachen (DE, EN, KO, RU).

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

### Schritt 3: GitHub Pages auf „GitHub Actions“ umstellen
1. Bleibe in **Settings** und klicke im linken Menü auf **Pages**.
2. Wähle unter **Build and deployment** bei **Source** den Eintrag **GitHub Actions** aus.
3. Klicke oben auf den Tab **Actions**:
   - Falls bereits ein Lauf (*Deploy TriggerAtlas 3D to GitHub Pages*) gestartet ist, warte einfach **1–2 Minuten**, bis ein grüner Haken erscheint.
   - Falls noch kein Lauf gestartet ist, klicke links auf **Deploy TriggerAtlas 3D to GitHub Pages** und rechts auf **Run workflow** → **Run workflow**.
4. Gehe zurück zu **Settings → Pages**: Ganz oben steht nun deine fertige HTTPS-Adresse, z. B.:
   `https://DEIN-NAME.github.io/DEIN-REPO/`

### Schritt 4: Auf dem Android-Handy als echte App installieren
1. Öffne deine neue `https://…github.io/…`-Adresse auf dem Android-Handy in **Google Chrome**.
2. Tippe auf das Installations-Banner oder oben in der App auf **App installieren** (alternativ im Chrome-Menü `⋮` auf **App installieren** / **Zum Startbildschirm hinzufügen**).
3. Fertig! TriggerAtlas 3D liegt jetzt mit eigenem Symbol auf deinem Startbildschirm, startet im Vollbild ohne Adressleiste und funktioniert nach dem ersten Laden auch **komplett offline** (inkl. beider 3D-Modelle).

---

## Zukünftige Änderungen automatisch aktualisieren
Jedes Mal, wenn du später neue Änderungen zu GitHub synchronisierst, baut und aktualisiert GitHub deine Website automatisch innerhalb von 1–2 Minuten neu.

## Lokal auf dem PC starten (optional)
```bash
npm install
npm run dev
```
