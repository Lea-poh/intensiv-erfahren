# Kontakt

Eine Frage, eine Rückmeldung oder eine Idee für eine zukünftige Folge? Das Podcast-Team freut sich über Nachrichten.

## Kontaktformular

Das Formular kann über einen externen Anbieter wie [Formspree](https://formspree.io/) eingebunden werden. GitHub Pages selbst verarbeitet keine Formulare.

**Vor der Aktivierung:**

1. Ein Formular bei Formspree erstellen.
2. Die Formular-ID bzw. Endpunkt-URL kopieren.
3. Den Platzhalter `DEINE_FORM_ID` in `overrides/main.html` ersetzen.
4. Die Datenschutzhinweise in `datenschutz.md` entsprechend ergänzen.

<form class="contact-form" action="https://formspree.io/f/DEINE_FORM_ID" method="POST">
  <label for="contact-name">Name</label>
  <input id="contact-name" name="name" required placeholder="Dein Name">
  <label for="contact-email">E-Mail-Adresse</label>
  <input id="contact-email" name="email" type="email" required placeholder="name@beispiel.de">
  <label for="contact-subject">Betreff</label>
  <input id="contact-subject" name="subject" required placeholder="Worum geht es?">
  <label for="contact-message">Nachricht</label>
  <textarea id="contact-message" name="message" rows="5" required placeholder="Deine Nachricht …"></textarea>
  <label class="consent"><input type="checkbox" required> Ich habe die Datenschutzhinweise gelesen.</label>
  <button class="md-button md-button--primary" type="submit">Nachricht senden ↗</button>
</form>

!!! warning "Noch nicht aktiv"
    Das Formular funktioniert erst, wenn du die Formspree-Endpunkt-URL einträgst und den Datenschutztext angepasst hast. Bitte fordere über das Formular keine Patientendaten oder sonstigen sensiblen Gesundheitsinformationen an.

## Spotify

[Zum Podcast auf Spotify ↗](https://open.spotify.com/show/6X5imyRjQlgQ1US1ek4V8I){ .md-button target="_blank" rel="noopener" }
