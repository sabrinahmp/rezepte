# Familienrezepte – so kommt die App aufs Handy

Die App ist eine **Web-App**. Sie liegt einmal kostenlos im Internet, und jedes
Familienmitglied „installiert“ sie mit zwei Klicks auf dem Handy. Danach hat sie
ein eigenes Icon und funktioniert auch **ohne Internet**.

**Kosten: 0 €, auch auf Dauer.** Das Hosting bei GitHub Pages ist kostenlos.

> Die Rezepte liegen **nur auf dem jeweiligen Handy**, nicht im Internet.
> Im Internet liegt nur die leere App. Fremde, die die Adresse kennen,
> sehen also keine eurer Rezepte.

---

## Schritt 1: Die App kostenlos ins Internet stellen (einmalig, ca. 10 Minuten)

1. Auf **https://github.com/signup** ein kostenloses Konto anlegen.
   Merk dir den Benutzernamen, z. B. `sabrina-kocht`.
2. Oben rechts auf **+** und dann **New repository** klicken.
   - Repository name: `rezepte`
   - **Public** auswählen (nötig für das kostenlose Hosting)
   - auf **Create repository** klicken
3. Auf der neuen Seite den Link **uploading an existing file** anklicken.
4. Diese 5 Dateien aus dem Ordner `Familienrezepte` hineinziehen:
   `index.html`, `manifest.json`, `sw.js`, `icon-192.png`, `icon-512.png`.
   Dann unten auf **Commit changes** klicken.
5. Oben auf **Settings**, links auf **Pages** klicken.
   Bei „Branch“ **main** auswählen, dann **Save** klicken.
6. 1–2 Minuten warten. Die App ist dann erreichbar unter
   **`https://DEIN-BENUTZERNAME.github.io/rezepte/`**

## Schritt 2: Auf dem Android-Handy installieren

1. Die Adresse von oben in **Chrome** öffnen.
2. Oben rechts auf **⋮** tippen, dann auf **Zum Startbildschirm hinzufügen**
   (oder **App installieren**) und bestätigen.
3. Fertig: Das Topf-Icon „Rezepte“ ist jetzt auf dem Startbildschirm.

Schick den Link einfach per WhatsApp an die Familie, dann kann jeder das selbst machen.

---

## So benutzt man die App

| Was | Wie |
|---|---|
| Neues Rezept | Unten rechts auf **+** tippen |
| Foto hinzufügen | Im Rezept-Formular auf das Foto-Feld tippen (Kamera oder Galerie) |
| Zutaten eingeben | Eine pro Zeile, **Menge zuerst**: `500 g Mehl`, `1/2 TL Salz`, `2-3 Eier` |
| Portionen umrechnen | Im Rezept auf **−** / **+** tippen, die Mengen rechnen sich mit |
| Zutat abhaken | Beim Kochen auf eine Zutat tippen, sie wird durchgestrichen |
| Favorit | Im Rezept oben rechts auf **♡** tippen |
| Suchen | Suchfeld oben, findet Rezeptnamen **und** Zutaten |

## Rezepte sichern und mit der Familie teilen

Oben rechts auf **⋮** tippen:

- **💾 Sicherung speichern** legt eine Datei mit allen Rezepten (inkl. Fotos) an.
  Mach das ab und zu, damit bei einem neuen Handy nichts verloren geht.
- **📥 Sicherung importieren** liest so eine Datei ein.

**Rezepte teilen:** Schick die Sicherungsdatei per WhatsApp oder E-Mail an
jemanden aus der Familie. Die Person tippt dann auf *Sicherung importieren*,
und die Rezepte kommen zu ihren eigenen dazu. Es wird nichts überschrieben
oder gelöscht.

## Änderungen an der App später

Wenn du etwas geändert haben möchtest (Farben, neue Kategorien, …), sag es
einfach Claude. Danach die geänderte `index.html` wie in Schritt 1.4 erneut bei
GitHub hochladen. Die Handys holen sich das Update beim nächsten Öffnen mit Internet,
und die Rezepte bleiben dabei erhalten.
