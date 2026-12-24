# Intensiv erfahren – MkDocs-Version

Diese Version setzt auf **MkDocs + Material for MkDocs** – passend zum Aufbau deines SIB-Trainings-Repositories. Die Seiteninhalte liegen als Markdown-Dateien in `docs/`. Das Layout wird über `docs/stylesheets/extra.css` gestaltet.

## Lokal ansehen

```bash
python -m pip install mkdocs-material
mkdocs serve
```

Dann die lokale Adresse öffnen, die MkDocs im Terminal ausgibt (standardmäßig `http://127.0.0.1:8000/`).

## Selbst bearbeiten

| Was möchtest du ändern? | Datei |
|---|---|
| Startseite und Texte | `docs/index.md` |
| Podcast-Informationen | `docs/podcast.md` |
| Episoden-Seite | `docs/episoden.md` |
| Über den Podcast / Hosts | `docs/ueber.md` |
| Kontakt | `docs/kontakt.md` |
| Impressum | `docs/impressum.md` |
| Datenschutz | `docs/datenschutz.md` |
| Farben, Abstände, Karten, Responsive Design | `docs/stylesheets/extra.css` |
| Episodenanzeige | `docs/javascripts/episodes.js` |
| Navigation und MkDocs-Einstellungen | `mkdocs.yml` |
| Kopfzeile / Schriftarten | `overrides/main.html` |

Die meisten Inhalte sind normales Markdown. Du kannst sie in GitHub direkt im Browser bearbeiten oder lokal mit einem Texteditor / VS Code.

## GitHub Pages veröffentlichen

1. Erstelle ein Repository und lade den Projektinhalt hoch.
2. Passe `site_url` und `repo_url` in `mkdocs.yml` an deine GitHub-Adresse an.
3. Öffne **Settings → Pages** und wähle **GitHub Actions** als Build and deployment source.
4. Der Workflow `.github/workflows/deploy.yml` baut die MkDocs-Seite nach jedem Push und veröffentlicht sie auf GitHub Pages.

## Spotify-Episoden automatisch aktualisieren

Die Website kann Episoden aus einer öffentlichen RSS-Feed-Adresse darstellen. Der Podcast-Betreiber muss dir den öffentlichen Feed bereitstellen; dein fehlender Zugriff auf das Spotify-Konto ist kein Problem, sofern ein öffentlicher Feed existiert.

1. Feed-URL in `docs/config.json` unter `rss_feed_url` eintragen.
2. Der Workflow zum Synchronisieren kann als separater GitHub Actions Workflow eingerichtet werden (siehe `scripts/update_episodes.py` im ZIP der ursprünglichen HTML-Version oder bitte um Ergänzung dieser MkDocs-Version). Der Workflow muss die Datei `docs/episodes.json` aktualisieren.
3. Die Website lädt `docs/episodes.json` im Browser und rendert daraus die Episodenkarten.

**Wichtig:** Ein Spotify-Show-Link ist keine RSS-Feed-URL. Ohne RSS-Adresse oder eine andere freigegebene Datenquelle ist keine zuverlässige automatische Episodenliste möglich.

## Kontaktformular

Formulare werden nicht von GitHub Pages selbst verarbeitet. Die Seite enthält einen Formspree-Platzhalter. Lege ein Formspree-Formular an, ersetze `DEINE_FORM_ID` in `docs/kontakt.md` und ergänze die Datenschutzinformationen. Vor dem Livegang testen.

## Rechtliches

Impressum und Datenschutz sind Vorlagen mit Platzhaltern. Vor Veröffentlichung korrekt ausfüllen und prüfen. Keine Patientendaten oder sensiblen Gesundheitsdaten über das Kontaktformular anfordern.

## Hinweis zum Inhalt

Es wurden keine Namen, Qualifikationen oder biografischen Angaben erfunden. Ergänze Host-Profile erst, wenn die Informationen vom Podcast-Team bestätigt wurden.
# intensiv-erfahren
