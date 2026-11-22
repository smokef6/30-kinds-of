# 30 Sorten – Obst- & Gemüse-Challenge

iOS-/Android-App (Expo / React Native), in der man jede Woche möglichst viele **verschiedene** Obst- und Gemüsesorten sammelt.
Ziel: **20 Sorten (Minimum)**, **30 Sorten (Optimum)** – oder mehr. Mit Freunden kann man in Gruppen gegeneinander antreten.

## Spielregeln

- Eine Woche läuft von **Montag 00:00 bis Sonntag 24:00 Berliner Zeit** (MEZ/MESZ). Danach ist die Woche abgeschlossen und kann nicht mehr bearbeitet werden – das prüft der Server.
- Jede unterschiedliche Sorte zählt +1, egal wie oft man sie isst. Obst und Gemüse werden getrennt ausgewählt und zusammen gezählt.
- Neben dem festen Katalog (~150 Sorten) kann man eigene Sorten hinzufügen.
- Stufen: 🌱 0 · 🌿 10 · 🥉 20 (Ziel) · 🥇 30 (Optimum) · 💎 40
- Streak: Anzahl aufeinanderfolgender Wochen mit mindestens 20 Sorten.
- Gruppen: per 6-stelligem Einladungscode beitreten, Rangliste und Sorten der Mitspieler live sehen, vergangene Wochen inkl. Gewinner ansehen. Man kann in mehreren Gruppen gleichzeitig sein.
- Erinnerungen (lokal): Mittwoch 19:00 und Sonntag 17:00 (Gerätezeit).

## Architektur

```
app/                     Expo-App (TypeScript, expo-router)
  src/app/               Screens (Woche, Gruppen, Verlauf, Einstellungen, Gruppe/[id])
  src/context/           App-Zustand (Session, Profil, Einträge)
  src/lib/               Wochenlogik (Berlin), Katalog, Statistik, i18n (DE/EN), Supabase-API, Notifications
supabase/migrations/     Datenbankschema, Row-Level-Security, RPCs, Realtime
```

Backend ist **Supabase** (gehostetes Postgres + Auth + Realtime, Free-Tier reicht):
- Anonyme Anmeldung – nur ein Spitzname, keine E-Mail. Das Konto ist an die App-Installation gebunden (App löschen = Konto weg).
- Row-Level-Security: Jeder sieht nur seine eigenen Daten und die seiner Mitspieler.
- RPCs: `create_group`, `join_group`, `leave_group`, `group_leaderboard`, `my_groups`.

## Einrichtung

### 1. Supabase-Projekt

1. Auf <https://supabase.com> ein kostenloses Projekt anlegen (Region z. B. Frankfurt).
2. **SQL Editor** öffnen, Inhalt von `supabase/migrations/20261121000000_init.sql` einfügen und ausführen
   (alternativ mit CLI: `supabase link` + `supabase db push`).
3. **Authentication → Sign In / Providers → „Allow anonymous sign-ins“** aktivieren.
4. Unter **Project Settings → API** die Project-URL und den *Publishable key* kopieren.

### 2. App konfigurieren und starten

```powershell
cd app
copy .env.example .env.local   # Werte eintragen
npm install
npx expo start
```

QR-Code mit der **Expo Go**-App (iOS: Kamera, Android: Expo Go) scannen. Handy und PC müssen im selben Netz sein (sonst `npx expo start --tunnel`).

### 3. Installierbare Test-Builds (optional)

```powershell
npm install -g eas-cli
eas login
eas build:configure
eas build -p android --profile preview   # APK zum direkten Installieren
eas build -p ios --profile preview       # benötigt Apple-Developer-Account
```

Für das Android-APK in `eas.json` beim Profil `preview` `"android": { "buildType": "apk" }` setzen.
`EXPO_PUBLIC_*`-Variablen müssen für EAS-Builds als EAS-Environment-Variablen hinterlegt werden.

## Entwicklung

```powershell
cd app
npm test            # Jest (Wochenlogik, Statistik, Katalog, Screens)
npm run typecheck   # TypeScript
npx expo lint
```

## Mögliche Erweiterungen

- Abzeichen/Achievements (z. B. „Regenbogen-Woche“, „Exot“)
- Einladen per QR-Code oder Deep-Link (`dreissigsorten://join/CODE`)
- Remote-Push („Anna hat dich überholt“) – erfordert Dev-Build + Supabase Edge Function
- Konto-Upgrade von anonym auf E-Mail, um das Konto auf ein neues Gerät mitzunehmen
