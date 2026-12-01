# Organik – Lern-App für organische Chemie

Offline-Lern-App für die ganze Organik (Oberstufe), optimiert für Android-Handys (getestet im Xiaomi-Format 393 × 873 dp).

## Inhalte

- **15 Kapitel** mit 67 Lektionsabschnitten, Strukturformeln und Merkkästen:
  Grundlagen · Alkane · Nomenklatur & Isomerie · Reaktionen der Alkane · Alkene & Alkine · Halogenalkane ·
  Alkohole · Aldehyde & Ketone · Carbonsäuren · Ester, Fette & Seifen · Aromaten · Stereochemie ·
  Biomoleküle · Kunststoffe · Reaktionstypen & Kräfte
- **Lernmodi:** Lektionen (wischen zum Blättern), Zusammenfassungen, Kapitel-Quiz (141 Fragen mit Erklärungen),
  Karteikarten mit Leitner-System (112 Karten), Fehlerheft, Probeklausur
- **Lernspiele:** Blitzrunde (60 s), Formel-Memory, Sortieren, Reihenfolge (Mechanismen), Wahr oder falsch
- **Nomenklatur-Trainer:** erzeugt unendlich viele verzweigte Alkane in 3 Stufen, benennt sie per Algorithmus nach IUPAC
  (längste Kette, meiste Seitenketten, kleinste Lokanten, alphabetische Ordnung) und zeigt den Lösungsweg mit
  Markierungen wie im Arbeitsblatt (Hauptkette gelb, Methyl pink, Ethyl grün). Antworten per Auswahl oder Eintippen –
  bei getippten Namen wird erkannt, ob nur die Regeln (z. B. Nummerierung) verletzt wurden.
- **Molekül-Baukasten:** vom Namen zur Struktur – das gebaute Molekül wird live benannt.
- **Arbeitsblatt-Modus:** die 18 Aufgaben aus „Übung zur Isomerie und Nomenklatur von Alkanen“.
- XP, Level, Tagesziel, Lernserie, 15 Abzeichen, Wochenstatistik, helles/dunkles Design, Töne & Vibration,
  Sicherung/Wiederherstellung des Fortschritts per Code.

## Auf dem Xiaomi installieren

1. `dist/Organik.apk` aufs Handy laden.
2. Öffnen → bei „Unbekannte Apps installieren“ dem Dateimanager/Browser die Erlaubnis geben.
3. HyperOS/MIUI zeigt evtl. einen Sicherheitsscan – „Trotzdem installieren“ wählen.

Alternativ als Web-App: Ordner `www/` auf einen beliebigen Webserver legen, in Chrome öffnen → Menü →
„Zum Startbildschirm hinzufügen“ (funktioniert dank Service Worker auch offline).

## Entwickeln

```bash
node tests/alkane.test.js     # IUPAC-Benennung, Parser, Generator (u. a. alle Namen aus dem Arbeitsblatt)
node tests/data.test.js       # Vollständigkeit/Konsistenz aller Lerninhalte
node tools/smoke.js shots     # klickt alle Bildschirme & Spiele in Chromium durch, meldet JS-Fehler, macht Screenshots
tools/build-apk.sh            # baut dist/Organik.apk (ohne Gradle, nur apt-Pakete, siehe Skriptkopf)
```

Aufbau: reine Web-App ohne Framework (`www/`), dazu eine schlanke native Android-Hülle (`android/`): WebView mit
Zurück-Tasten-Steuerung, Statusleisten-Farbe passend zum Design, System-Dunkelmodus und abgeschaltetem
Zwangs-Dunkelmodus von MIUI/HyperOS.

Der Signaturschlüssel `android/organik-release.keystore` wird beim ersten Build erzeugt und ist nicht im Repository.
Updates lassen sich nur mit demselben Schlüssel ohne Neuinstallation einspielen.
