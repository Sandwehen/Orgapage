# Meine Schulseite

Persönliche Startseite für Unterrichtsmaterial und Werkzeuge. Die Seite liegt bei GitHub Pages, die Einträge, Favoriten und die Kachel-Anordnung liegen in einem Supabase-Konto und sind auf allen Geräten gleich.

Diese Datei enthält keine Titel oder Links zu deinem Material. Die erscheinen erst nach der Anmeldung.

## Dateien

| Datei | Zweck |
|---|---|
| `index.html` | die Seite selbst |
| `config.js` | Project URL und öffentlicher Schlüssel von Supabase |
| `supabase.sql` | legt einmalig die Tabelle in Supabase an |
| `.github/workflows/keepalive.yml` | fragt alle drei Tage die Datenbank an, damit das kostenlose Projekt nicht pausiert |

## Einrichtung

### 1. Supabase

1. Auf supabase.com ein Konto anlegen und **New project** wählen. Region: **Frankfurt (eu-central-1)**. Das Datenbank-Passwort sicher notieren.
2. **SQL Editor → New query**: den Inhalt von `supabase.sql` einfügen und **Run** drücken.
3. **Authentication → Users → Add user → Create new user**: deine E-Mail und ein Passwort eingeben, **Auto Confirm User** anhaken.
4. **Authentication → Sign In / Providers**: **Allow new users to sign up** ausschalten. So kann sich niemand sonst ein Konto anlegen.
5. **Project Settings → API**: **Project URL** und den **öffentlichen Schlüssel** (anon bzw. publishable) kopieren. Den geheimen Schlüssel (service_role bzw. secret) nie weitergeben.

### 2. GitHub

1. Neues Repository anlegen, z. B. `schulseite` (öffentlich, damit GitHub Pages kostenlos ist).
2. Alle Dateien hochladen, den Ordner `.github` mit seiner Unterstruktur.
3. In `config.js` URL und öffentlichen Schlüssel eintragen.
4. **Settings → Pages**: Source **Deploy from a branch**, Branch **main**, Ordner **/ (root)**, speichern.
5. Nach ein bis zwei Minuten ist die Seite unter `https://DEIN-NAME.github.io/schulseite/` erreichbar.

### 3. Erster Start

1. Seite öffnen und mit E-Mail und Passwort anmelden.
2. In der bisherigen Homepage bei Claude auf **Anpassen → Daten exportieren** tippen.
3. Den kopierten Text im Fenster „Deine Einträge übernehmen“ einfügen und **Übernehmen** drücken.

Auf jedem weiteren Gerät nur noch anmelden. Die Anmeldung bleibt bestehen, bis du dich unter **Anpassen → Abmelden** abmeldest.

## Gut zu wissen

- **Pause in den Ferien**: Kostenlose Supabase-Projekte pausieren nach einer Woche ohne Nutzung. Der Wachhalte-Auftrag verhindert das. Falls doch eine Pause-Mail kommt: im Supabase-Dashboard das Projekt öffnen und **Resume project** wählen. Die Daten bleiben erhalten.
- **Wachhalte-Auftrag prüfen**: Unter **Actions** im Repository siehst du, ob er läuft. Mit **Run workflow** startest du ihn von Hand. GitHub schaltet geplante Abläufe nach längerer Ruhe im Repository ab und schickt dann eine Mail, dort einfach wieder aktivieren.
- **Sicherung**: Unter **Anpassen → Sicherung exportieren** bekommst du alle Daten als Text. Einmal im Halbjahr in einer Notiz ablegen.
- **Gemeinsam genutzte Geräte**, etwa das Smartboard: nach der Stunde abmelden, wenn andere das Gerät nutzen.
- **Keine Schülerdaten** in Einträge schreiben. Die Seite ist für Links und Titel gedacht.

## Als App installieren

Die Seite ist eine Web-App (manifest.webmanifest, sw.js, Ordner icons). Sie öffnet sich ohne Browserleiste und zeigt ohne Internet den zuletzt geladenen Stand.

- iPad und iPhone: in Safari Teilen → „Zum Home-Bildschirm“
- MacBook: in Safari Ablage → „Zum Dock hinzufügen“, in Chrome das Symbol „Installieren“ in der Adressleiste
- In der App einmal neu anmelden, danach wird wie gewohnt synchronisiert

App-Symbol wählbar unter Anpassen → App-Symbol (Glas Petrol oder Leder Anthrazit, pro Gerät). Es gilt beim Hinzufügen zum Home-Bildschirm oder Dock; eine schon installierte App vorher entfernen.

Bei einer Änderung an sw.js die Versionsnummer in `CACHE` erhöhen.
