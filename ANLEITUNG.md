# Familienrezepte – so kommt die App aufs Handy

Die App ist eine **Web-App**. Sie liegt einmal kostenlos im Internet, und jedes
Familienmitglied „installiert“ sie mit zwei Klicks auf dem Handy. Danach hat sie
ein eigenes Icon und funktioniert auch **ohne Internet**.

**Kosten: 0 €, auch auf Dauer.**
- **GitHub Pages** (stellt die App ins Internet) ist kostenlos.
- **Google Firebase** (gemeinsame Rezeptsammlung) im Tarif „Spark“ ist kostenlos
  und braucht **keine Kreditkarte**. Ohne hinterlegte Zahlungsdaten kann auch
  nie etwas berechnet werden. Die Gratis-Grenzen (1 GB Speicher, 50.000 Abrufe
  pro Tag) reichen für eine Familie bei Weitem.

Die Einrichtung hat zwei Teile:

- **Teil A:** App ins Internet stellen (ca. 10 Minuten)
- **Teil B:** Gemeinsame Sammlung mit Firebase einrichten (ca. 10 Minuten)

Solange Teil B fehlt, funktioniert die App trotzdem. Dann speichert jedes Handy
seine Rezepte nur für sich.

> **Tipp:** Mach Teil B zuerst, dann brauchst du in Teil A alles nur einmal hochzuladen.

---

## Teil B: Gemeinsame Rezeptsammlung (Firebase)

1. Auf **https://console.firebase.google.com** mit einem Google-Konto anmelden
   (z. B. dem Gmail-Konto).
2. **Projekt erstellen** (bzw. „Neues Firebase-Projekt“) anklicken.
   - Name: z. B. `familienrezepte`
   - **Google Analytics** abschalten (wird nicht gebraucht)
   - auf **Projekt erstellen** klicken
3. Links im Menü **Erstellen → Firestore Database** öffnen, dann **Datenbank erstellen**.
   - Standort: einen in Europa wählen, z. B. `eur3 (europe-west)` oder `europe-west3 (Frankfurt)`
   - **Im Produktionsmodus starten** auswählen
   - auf **Erstellen** klicken
4. Oben auf den Reiter **Regeln** klicken.
5. Den ganzen Text dort löschen und durch den Inhalt der Datei
   **`firestore.rules`** ersetzen (aus dem Ordner `Familienrezepte`). Dann **Veröffentlichen** klicken.
6. Links oben auf **Projektübersicht** (Zahnrad → *Projekteinstellungen*) gehen.
   Unten bei „Meine Apps“ auf das **Web-Symbol `</>`** klicken.
   - App-Name: `Rezepte`, **kein** Hosting ankreuzen, dann auf **App registrieren** klicken
7. Es erscheint ein Code-Block mit `const firebaseConfig = { apiKey: ... }`.
   **Schick diesen Block an Claude**, oder trag ihn selbst in die Datei
   `firebase-config.js` ein: `null` durch den Teil von `{` bis `}` ersetzen.
8. Für die Konten (Name + Passwort): links **Build → Authentication → Los gehts**,
   dann Reiter **Sign-in method** → **E-Mail-Adresse/Passwort** aktivieren → **Speichern**.

> **Passwort vergessen?** Ist man auf keinem Gerät mehr angemeldet, kann die
> Firebase-Besitzerin das Konto löschen: unter **Authentication → Users** das Konto
> löschen (Name steht dort nicht, aber das Datum der letzten Anmeldung) und unter
> **Firestore Database → Daten → namen** das Dokument mit dem Namen löschen.
> Danach kann die Person das Konto mit demselben Namen neu anlegen.

> Die Werte in `firebaseConfig` sind **kein Passwort**. Sie dürfen öffentlich sein.
> Geschützt werden die Rezepte durch die Regeln aus Schritt 5 und den geheimen
> Familien-Code im Einladungslink.

## Teil A: Die App ins Internet stellen (GitHub Pages)

1. Auf **https://github.com/signup** ein kostenloses Konto anlegen.
   Merk dir den Benutzernamen, z. B. `sabrina-kocht`.
2. Oben rechts auf **+** und dann **New repository** klicken.
   - Repository name: `rezepte`
   - **Public** auswählen (nötig für das kostenlose Hosting)
   - auf **Create repository** klicken
3. Auf der neuen Seite den Link **uploading an existing file** anklicken.
4. Diese 6 Dateien aus dem Ordner `Familienrezepte` hineinziehen:
   `index.html`, `firebase-config.js`, `manifest.json`, `sw.js`, `icon-192.png`, `icon-512.png`.
   Dann unten auf **Commit changes** klicken.
5. Oben auf **Settings**, links auf **Pages** klicken.
   Bei „Branch“ **main** auswählen, dann **Save** klicken.
6. 1–2 Minuten warten. Die App ist dann erreichbar unter
   **`https://DEIN-BENUTZERNAME.github.io/rezepte/`**

## Auf dem Handy installieren und die Familie einladen

1. **Du** öffnest die Adresse aus Teil A in **Chrome** und tippst auf
   **Neue Rezeptsammlung anlegen**.
2. In der App oben rechts auf **⋮** und dann auf **„Jetzt installieren“** tippen und bestätigen.
   Das Topf-Icon „Rezepte“ ist jetzt auf dem Startbildschirm.
   - Kein Knopf „Jetzt installieren“ zu sehen? Dann im Chrome-Menü **⋮** (oben rechts) nach unten scrollen und
     **„Installieren und Verknüpfung erstellen“** antippen. Bei älteren Chrome-Versionen
     heißt der Punkt **„Zum Startbildschirm hinzufügen“**.
3. In der App oben rechts auf **⋮**, dann auf **👪 Familie einladen** tippen und den
   Link per WhatsApp an die Familie schicken.
4. Wer den Link öffnet, ist sofort in eurer Sammlung und installiert die App wie in Schritt 2.

> ⚠️ Den Einladungslink nur an die Familie schicken. Jeder mit dem Link kann
> die Rezepte sehen und bearbeiten.

---

## So benutzt man die App

| Was | Wie |
|---|---|
| Neues Rezept | Unten rechts auf **+** tippen |
| Foto hinzufügen | Im Rezept-Formular auf das Foto-Feld tippen (Kamera oder Galerie) |
| Zutaten eingeben | Eine pro Zeile, **Menge zuerst**: `500 g Mehl`, `1/2 TL Salz`, `2-3 Eier` |
| Portionen umrechnen | Im Rezept auf **−** / **+** tippen, die Mengen rechnen sich mit |
| Zutat abhaken | Beim Kochen auf eine Zutat tippen, sie wird durchgestrichen |
| Favorit | Im Rezept oben rechts auf **♡** tippen. Favoriten sind **persönlich**, jeder hat seine eigenen |
| Suchen | Suchfeld oben, findet Rezeptnamen **und** Zutaten |
| **Rezept teilen** | Im Rezept auf **📤 Teilen** tippen. Das Rezept geht als Text z. B. per WhatsApp an Freunde, auch an Leute ohne die App |

Neue und geänderte Rezepte erscheinen **sofort bei allen**. Ohne Internet
funktioniert die App weiter; Änderungen werden übertragen, sobald das Handy
wieder online ist.

## Sicherung

Oben rechts auf **⋮** tippen:

- **💾 Sicherung speichern** legt eine Datei mit allen Rezepten (inkl. Fotos) an.
  Am besten ab und zu machen, falls mal jemand versehentlich etwas löscht.
- **📥 Sicherung importieren** liest so eine Datei wieder ein. Es wird nichts gelöscht.

## Änderungen an der App später

Wenn du etwas geändert haben möchtest (Farben, neue Kategorien, …), sag es
einfach Claude. Danach die geänderten Dateien wie in Teil A, Schritt 3–4, erneut bei
GitHub hochladen. Die Handys holen sich das Update beim nächsten Öffnen mit Internet,
und die Rezepte bleiben dabei erhalten.
