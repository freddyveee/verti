# Verti Backlog

Hier sammeln wir Ideen und Wünsche. Umgesetzt wird laufend (Dev-Version, `npm start`), veröffentlicht wird gebündelt, sobald Freddy „jetzt bauen" sagt. Beim Release wandern die fertigen Punkte unter die neue Versionsnummer.

Nächstes Release: 1.1.19

## Offen

Sortiert nach Verkaufswert (06.10.2026, mit Freddy abgestimmt: Verti verkauft die App-Leiste, nicht einen Browser). Punkte mit „Vorschlag Claude" sind neu und noch nicht von Freddy entschieden.

- App-Logo in Mitteilungen sichtbar machen: Verti übergibt das Logo als Bildanhang, macOS 26 zeigt ihn weder im Banner noch in der Mitteilungszentrale. Ursache klären (Electron-Fehler #53131 oder macOS-Verhalten) (02.11.2026)
- **ENTSCHEIDUNG: Verti bleibt auf Electron, die Chromium-Fassung ruht (06.10.2026).** Begründung und Plan oben in `UEBERGABE.md`. Schritte: (1) Verti-Browser aus – ERLEDIGT in 1.1.19 (fest aus, nicht löschbar); (2) Backlog nach Verkaufswert ordnen – ERLEDIGT 06.10.2026 (unten); (3) Preis und Verkauf – siehe Stufe 1. Die Punkte unten mit „Chromium-Fassung" ruhen mit. (06.10.2026)

### Stufe 1: Ohne das kein Verkauf

- **Bezahlen und Lizenz (Vorschlag Claude, Weichenstellung für Freddy).** Heute ist Verti „kostenlos für alle im Team". Zum Verkaufen braucht es einen Bezahlweg (z. B. Paddle oder Stripe), ein Modell (Abo oder Einmalkauf, Preis) und eine Lizenzprüfung in der App. Erst Optionen nennen, Freddy entscheidet. (06.10.2026)
- **Windows-Installer signieren (Vorschlag Claude).** Windows ist unsigniert, jeder Käufer sieht die SmartScreen-Warnung „Der Computer wurde durch Windows geschützt". Für Firmenkunden ein K.-o.-Kriterium. Kostet ein Code-Signing-Zertifikat (jährlich), Anbieter und Kosten erst prüfen. (06.10.2026)
- **Landingpage als Verkaufsseite (Vorschlag Claude).** Heute eine Download-Seite fürs Team. Für den Verkauf: Preis, klares Nutzenversprechen (Apps sortiert, angemeldet bleiben, Ungelesen-Zahlen), Impressum und Datenschutzerklärung. (06.10.2026)

### Stufe 2: Hebt Verti von der Konkurrenz ab

- Mehrere Konten derselben App (zwei WhatsApp, zwei Google-Konten).
- Spaces/Profile (Shift-Stil): getrennte Bereiche mit je eigenen Apps und eigener Suche, beim Onboarding evtl. aus vorhandenen Browser-Profilen vorbefüllt. Achtung: importierte Profile liefern nur Name/Lesezeichen, KEINE eingeloggte Google-Sitzung (hängt am Google-Login-Problem, s. GOOGLE-LOGIN-STATUS.md). (28.08.2026)

### Stufe 3: Komfort

- Symbol in der Mac-Menüleiste mit Ungelesen-Zahl und Schnellzugriff auf die Apps.
- Globales Tastenkürzel (z. B. Ctrl+Leertaste), das Verti aus jeder App heraus nach vorn holt und wieder wegschaltet.
- Windows: Schließen minimiert in die Taskleiste statt zu beenden.
- Störungsmeldungen: eigene Datenbank-Spalten für „geht im Browser" und App-Kennung statt sie in Thema/Beschreibung zu schreiben. Dann liesse sich im Admin-Panel danach filtern und die Upstream-Quote messen. (31.08.2026)

- In den Einstellungen steht noch der Block „Chrome-Erweiterungen" (gehört zum Verti-Browser, der seit 1.1.19 aus ist). Prüfen, ob er für die Apps überhaupt etwas tut, sonst ausblenden. (19.10.2026)

### Ruht: Chromium-Fassung (seit 06.10.2026, nur Nachschlagewerk)

- Verti Browser – Erweiterungen Stufe 2 (Stufe 1 ist umgesetzt): mitgelieferte, kuratierte Auswahl statt Chrome Web Store, plus eigene Symbolleiste und Popups. **Chrome Web Store ist bewusst raus** – Googles Bedingungen (Ziffer 4.4.2) untersagen den Bezug außerhalb ihrer Oberfläche, und die vorhandenen Hilfspakete sind ungepflegt, prüfen keine Signatur oder stehen unter GPL. **Harte Grenzen, die in die Erwartung müssen:** Passwortmanager (1Password, Bitwarden) laufen NIE, weil Electron die native Brücke sperrt. Klassisches uBlock Origin läuft nicht (chrome.webRequest ist in unserer Electron-Version kaputt), uBlock Origin Lite wahrscheinlich schon. Erweiterungs-Symbole und Badges muss Verti selbst zeichnen, chrome.action ist in Electron eine Attrappe. Bester Erstkandidat zum Testen: Dark Reader. **Ruht: der Verti-Browser ist seit 1.1.19 fest aus.** (31.08.2026)
- **Update-Server war tot: Supabase-Projekt „verti-feedback" pausiert.** Am 01.10.2026 gemessen: `dganalwiakzgrskkvrvs.supabase.co` NXDOMAIN, Updater meldete `kUpdateCheckFailed`. Freddy hat auf Pro umgestellt, damit es nicht wieder einschläft (kostenlos nur 2 aktive Projekte, Pause nach Inaktivität). Betraf auch das Verbesserungen-Formular. **Betrifft nur noch das Verbesserungen-Formular, der Update-Server war für die Chromium-Fassung.** (01.10.2026)
- **Übernahme der Anmeldungen beim Chromium-Umstieg GEMESSEN: funktioniert, ist praktisch ein Dateikopieren.** Die Cookie-Tabellen von Electron-Verti und Chromium 155 sind strukturell identisch (20 Spalten, keine Abweichung). Test mit Freddys echtem Profil (auf einer Kopie): alle 557 Cookies überlebten, Chromium liest sie, sämtliche Google-Anmelde-Cookies (SID, HSID, SSID, APISID, SAPISID, __Secure-1PSID, LSID) sowie ChatGPT, Spotify und Stackfield sind vorhanden. **Niemand müsste sich neu anmelden.** Achtung: Das gilt nur, solange die Cookies unverschlüsselt sind – nach dem Sicherheitsfix oben braucht die Übernahme zusätzlich den Schlüssel. (02.09.2026)
- **Umbau-Aufwand GEMESSEN (02.09.2026): Vertis Sidebar läuft als Chromium-Erweiterung.** Von Vertis 49 Schnittstellen gibt es 30 (61 %) 1:1 als Chrome-Erweiterungs-API, 14 (28 %) baut man in der Erweiterung selbst nach, nur 5 (10 %) sind echte Handarbeit – das Dock-Badge und der Updater. Im selbst gebauten Chromium 155 nachgewiesen: Erweiterung lädt fehlerfrei, Klick auf eine App öffnet sie als angehefteten Tab, Farbwelten und Hell/Dunkel funktionieren, Ungelesen-Zahlen kommen aus dem Seitentitel. Code liegt in `spike-chromium/` (nicht Teil der Auslieferung). **`browser.html` und `view-preload.js` entfallen ersatzlos** (475 Zeilen), weil Chromium Tabs, Adressleiste und Google-Login selbst mitbringt. `sidebar.html` behält Aufbau und Aussehen, nur 65 Aufrufstellen werden umgeschrieben. (02.09.2026)
- **Chromium-Eigenbau GEMESSEN (02.09.2026): 4 Stunden 3 Minuten auf Freddys MacBook, komplett automatisch, 0 Fehler.** Aufteilung: Quelltext laden 19,5 Min (30 GB), Werkzeuge 7 Min, Vorbereitung 30 Sek, Übersetzen 3 Std 31 Min. Ergebnis: lauffähiges Chromium 155.0.8038.0, 691 MB (Chrome stable steht bei 152). Einzige Hürde war Apples fehlende Metal-Toolchain, mit `xcodebuild -downloadComponent MetalToolchain` in 2 Minuten behoben. **Damit ist meine frühere Schätzung „6–18 Personenmonate für den ersten Bau" widerlegt** – der Bau ist ein Nachtlauf. Offen und noch NICHT gemessen: der Umbau von Vertis Oberfläche auf Chromium (Sidebar, App-Ansichten, Badges, Stackfield-Favico-Hook, Maus-Seitentasten, Meldungs-Brücke) sowie Signierung, Notarisierung, Widevine und Updater. Das ist die eigentliche Arbeit. Bauumgebung liegt auf `/Volumes/VertiBuild` (APFS-Abbild auf der externen SSD). (02.09.2026)
- ~~Chromium-Fassung: verliert die Google-Anmeldung den Neustart?~~ **KEIN FEHLER, geklärt am 08.09.2026.** Freddy hat neu gestartet: Kalender ist da, Anmeldung hält. Die vier Starts, die auf `accounts.google.com/ServiceLogin` liefen (09:41 bis 12:42), waren schlicht „noch nicht angemeldet" — bei Todoist dasselbe Bild. Die Anmelde-Cookies werden gelesen (`last_access_utc` 17:00). Auch meine Zwischenvermutung, der Schlüsselbund-Eintrag `Chromium Safe Storage` vom anders signierten Erstbau mache die Cookies unlesbar, ist damit vom Tisch. Festhalten, weil die Stelle teuer zu untersuchen war: **erst nachsehen, ob überhaupt je angemeldet wurde**, bevor man einen Sitzungsverlust vermutet. (08.09.2026)
- **GRUNDLAGE: die Chromium-Fassung ist ein Entwickler-Bau eines Entwicklungsstands — daher Abstürze und Langsamkeit.** Freddy am 11.09.2026: Stackfield extrem träge (Klicks ohne Wirkung, getippte Buchstaben erscheinen verzögert, Markieren von Leuten geht nicht), regelmäßige Abstürze, „bei Electron war das deutlich besser". Gemessen: **alle vier Abstürze seit 09.09. sind `DCheckLogMessage` → `abort()`** — interne Prüfungen, die in einem Produktionsbau gar nicht mitgebaut würden. Unser Bau hat sie eingeschaltet: `dcheck_always_on = true`, dazu `is_official_build = false`, keine profilgesteuerte Optimierung (`chrome_pgo_phase = 0`), kein ThinLTO. Und der Quelltext ist Chromiums Entwicklungszweig vom 01.09.2026 (155), kein stabiles Release (Chrome stable stand bei 152). Zwei Auslöser: (1) eine IndexedDB-Sperrprüfung (`indexed_db::Connection::IsHoldingLocks`), zweimal — genau das Speicherwerk, das Stackfield und WhatsApp dauernd benutzen; (2) **unser eigener Code**, zweimal: `extensions::ComponentLoader::AddVertiSidebar()` fragt mit `base::PathExists` die Platte ab, und zwar im Hauptthread, wo Blockieren verboten ist. Dazu im Betrieb gemessen: 7,1 GB Arbeitsspeicher über 27 Prozesse, ein Renderer im Leerlauf bei 31 % CPU. (11.09.2026)
- **Chromium-Fassung: weiße Linie oben zwischen App-Inhalt und Verti-Leiste (Freddy, 05.10.2026).** Auf Freddys Bildschirmfoto: eine dünne helle Linie über die ganze Breite direkt unter Vertis Kopfzeile (Pfeile, „Verti.", Verbesserung, Zahnrad), also zwischen Kopfzeile und App-Inhalt (Todoist) bzw. linker Leiste. In der Electron-Fassung gibt es sie nicht. Vermutlich Chromiums Trennlinie zwischen Werkzeugleiste und Inhalt (ungeprüft). (05.10.2026)
- **Chromium-Fassung: „Update verfügbar" bleibt stehen, obwohl die neue Fassung läuft (05.10.2026).** Freddys Verti läuft seit 03.10. 15:13 als 1.2.6, die Kopfzeile zeigt trotzdem „Update verfügbar". Vermutlich hängt der alte Update-Zustand (`vertiUpdate` in chrome.storage) fest und wird nicht gegen die laufende Version geprüft (ungeprüft). Gehört zum Punkt „Update aus einem Guss". (05.10.2026)
- **Spotify spielt in der Chromium-Fassung nicht: die Plattform-Signatur (VMP) fehlt.** Nach dem Entitlement-Fix in 1.2.4 lädt der Entschlüssler, und ein echter Widevine-Stream läuft 8 Sekunden durch — Widevine entschlüsselt also wirklich. Spotify selbst bleibt tot: lädt nicht, nach Neuladen flackert es, ein Lied spielt fünf Sekunden an und hängt sich auf (09.09.2026 von Freddy beschrieben). Genau das Verhalten, das `CLAUDE.md` seit der Electron-Zeit für unsignierte Clients beschreibt. Nachgemessen: Chrome bringt `Google Chrome Framework.sig` mit, **Verti hat keine einzige `.sig`-Datei**. Die DRM-Stufen sind dagegen identisch zu Chrome (Robustheit, dauerhafter Zustand, Gerätekennung), es liegt also nicht daran. **Der bisherige Weg funktioniert hier nicht:** castLabs EVS kennt nur Electron-Pakete und lehnt sowohl Verti als auch Chrome selbst ab („No matching executable found"). Damit braucht es eine Entscheidung: Widevine-Lizenz bei Google, eine kommerzielle Abmachung mit castLabs, Spotifys native Mac-App aufrufen, oder Spotify bleibt in der Chromium-Fassung außen vor. **Am 11.09.2026 im Quelltext BEWIESEN, nicht mehr vermutet:** der Schalter `enable_cdm_host_verification` ist in `media/media_options.gni` fest an `is_chrome_branded` gebunden und steht bei uns auf `false`. Ihn einzuschalten hilft nicht — er ruft `third_party/widevine/scripts/signature_generator.py` auf, und dieser Ordner ist in unserem Quelltext LEER; laut `README.chromium` kommt er aus `chrome-internal.googlesource.com`, Googles privatem Speicher, und braucht zusätzlich ein Signier-Zertifikat. Werkzeug und Schlüssel liegen beide nur bei Google. Selbst herstellen ist damit ausgeschlossen. (09.09.2026, bewiesen 11.09.2026)
- **Chromium-Fassung: rote Ungelesen-Zahl in der Leiste fehlt (Freddy, 02.10.2026).** Bei Stackfield und WhatsApp soll wieder die rote Zahl am App-Symbol erscheinen, sobald eine Mitteilung kommt – „hat vorher wunderbar funktioniert" (Electron). **Stand 05.10.2026 (Freddy): WhatsApp zeigt die Zahl, nur Stackfield fehlt.** Ursache bekannt: der Stackfield-Favico-Haken war Electron-Code (`view-preload.js`) und fehlt in der Chromium-Fassung. (02.10.2026)
- **Chromium-Fassung: Update muss sich wie EIN Werkzeug anfühlen (Freddy, 01.10.2026, vor allem anderen).** Beim Update auf 1.2.5 erlebt: Update erst nach „Nach Updates suchen" in den Einstellungen angeboten, dann öffnet sich ein Browserfenster, „wird installiert", nach Neustart passiert nichts, dazu taucht eine DMG im Download-Fenster auf. „Fühlt sich zerhackt an." Ziel: Knopf drücken, Vertis Updater installiert selbst, dann „Neu starten" - kein Fenster mit Adresse, kein DMG-Download. **Freddys Vorgabe fürs Aussehen (03.10.2026, mit Bildschirmfoto):** eigenes Fenster OHNE Mac-Ampelknöpfe, nicht wegklickbar, OHNE Vertis Seitenleiste und Kopfzeile, „völlig autark" - wie das rahmenlose Update-Fenster der Electron-Fassung. Heute erscheint es als Browser-Popup mit Adresszeile `chrome-extension://…/update.html`, Ampel und kompletter Verti-Leiste (die zeichnet der Patch in jedes Fenster). Braucht eine Brücke aus dem Browserprozess (Updater anstoßen, installierte Fassung lesen, neu starten). (01.10.2026)
- **Chromium-Fassung: das Update-Fenster zeigt eine Adressleiste.** Am 08.09.2026 fotografiert: über dem lila Dialog steht `chrome-extension://llkndemojk…bmkegbopmaafiach/update.html`. In der Electron-Fassung war das ein rahmenloses Fenster ohne Adresse. Ursache ist `chrome.windows.create({type:'popup'})` — Chromium zeigt bei Popups immer den Ursprung. Für ein Produkt, das verkauft wird, sieht das unfertig aus. Möglicher Weg: den Dialog nicht als eigenes Fenster öffnen, sondern wie Bibliothek und Einstellungen als Überlagerung IN sidebar.html (die Mechanik dafür gibt es seit dem 08.09.2026). (08.09.2026)
- **Chromium-Fassung: der Update-Dialog bietet Herunterladen an, obwohl der Updater schon getauscht hat.** Seit 08.09.2026 tauscht Vertis eigener Updater die App selbst aus (bewiesen, 1.2.1 → 1.2.2). Der lila Dialog kennt das nicht und bietet weiter die DMG zum Herunterladen an — 244 MB umsonst, wenn die neue Fassung längst auf der Platte liegt. Richtig wäre dann „Verti neu starten". Dafür muss die Erweiterung die INSTALLIERTE Fassung sehen können, und das geht nur über eine Brücke aus dem Browserprozess (die Erweiterung kennt nur die laufende). (08.09.2026)
- **Chromium-Fassung: Admin-Zugang fehlt.** In der Electron-Fassung entscheidet `istAdminRechner()` am Rechnernamen (`/frederic|freddy/i`) oder `VERTI_ADMIN=1`, ob Einstellungen den Admin-Bereich zeigt (Verbesserungen-Panel, Kompatibilitäts-Check). Eine Chromium-Erweiterung kommt an den Rechnernamen nicht heran, deshalb meldet `get-app-info` dort fest `admin: false` — beide Einträge sind für Freddy unerreichbar. Das Admin-Panel selbst liegt öffentlich unter …github.io/verti/admin.html und ist weiterhin direkt aufrufbar; es fehlt nur der bequeme Weg. Braucht eine Entscheidung, woher die Kennung kommen soll (Schalter beim Start, gespeicherte Einstellung, oder der Browserprozess reicht sie durch). (08.09.2026)

## Umgesetzt, noch nicht veröffentlicht

## Blockiert

- (nichts)

## Ideen, noch nicht entschieden

- (alle bisherigen Ideen sind seit 06.10.2026 oben unter „Offen" nach Verkaufswert einsortiert)

## Verschoben / verworfen

- Wispr Flow als App: verworfen (23.08.2026). Es gibt keine Web-Oberfläche für Verlauf/Wörterbuch, nur Konto-, Admin- und API-Portale; das Diktieren funktioniert in Verti ohnehin systemweit.
- Account-System für App-Sync zwischen Geräten (wäre Supabase): verschoben, das Team nutzt je ein Gerät.
- Einklappbare Sidebar: als App-Feature verworfen, lebt nur als Demo auf der Landingpage.

## Veröffentlicht

### 1.1.30 (09.12.2026)

- Verbindungs-Wächter: reißt die Live-Verbindung einer App ab (z. B. Stackfield bei Lisa: keine Zahl, keine Mitteilung), lädt Verti sie nach 3 Min im Hintergrund selbst neu; Verbindungen und stündlicher Lagebericht stehen im Mitteilungs-Protokoll (09.12.2026)

### 1.1.29 (09.12.2026)

- **Mitteilungs-Protokoll und Test-Mitteilung (09.12.2026, wegen Lisa).** Bei Lisa kommen trotz erlaubter Mac-Mitteilungen (Banner, Ton an, Screenshot geprüft) keine Stackfield-Mitteilungen. Statt zu raten schreibt Verti jetzt mit, was mit jeder Zahl und jeder Mitteilung passiert: Zahl gestiegen, warum keine Meldung (Schonfrist, stumm, App offen, App hat selbst gemeldet), Meldung abgeschickt, von macOS angezeigt oder ABGELEHNT. Menü Verti → „Test-Mitteilung senden“ und „Mitteilungs-Protokoll zeigen“ (öffnet die Datei im Finder zum Weiterschicken). In Verti geprüft (09.12.2026)

- **Google Meet immer in Chrome (Freddys Wunsch 09.12.2026).** Ein Klick auf einen Meet-Link in einer beliebigen App (Kalender „Mit Google Meet teilnehmen“, Stackfield, WhatsApp …) öffnet den Anruf ausdrücklich in Google Chrome, nicht in Verti und nicht im Standardbrowser. Gilt für neue Tabs, Popups, leere Fenster und normale Links, auch g.co/meet-Kurzlinks. Die Meet-App in Verti selbst bleibt nutzbar. Ohne Chrome geht der Link an den Standardbrowser. In Verti geprüft (alle drei Klick-Arten → Chrome, Kalender bleibt stehen) (09.12.2026)

### 1.1.28 (09.12.2026)

- **Mitteilung mit Ton für alle Apps, auch wenn die App selbst schweigt (Lisa/Freddy, 09.12.2026).** Lisa bekam bei Stackfield die Zahl, aber weder Mitteilung noch Ton. Stackfield schickt eigene Mitteilungen nur, wenn im Stackfield-Profil „Desktop-Benachrichtigungen“ an sind (pro Person). Jetzt gilt: Steigt die ungelesene Zahl einer App und die App meldet sich nicht binnen 4 s selbst, schickt Verti eine Mitteilung „Stackfield – 3 ungelesene Nachrichten“ mit Ton und App-Logo, Klick springt zur App. Nicht beim Start/Neuladen (30 s Schonfrist), nicht wenn die App gerade offen vor einem liegt, nicht doppelt bei Apps, die selbst melden. Abschaltbar über „Benachrichtigungen pro App“ (Meldung/Ton). In Verti mit drei Test-Apps geprüft; mit echtem Stackfield noch ungeprüft (09.12.2026)

- **Ton-Schalter pro App für Mitteilungen (Freddy, 18.11.2026, drittes Mal Ton-Ärger).** Ursache gefunden: Freddy hatte bei WhatsApp den Ton-Schalter unter „Downloads pro App“ ausgeschaltet, der gilt nur für Downloads. Für Mitteilungen gab es nur „ganz aus“. Jetzt hat „Benachrichtigungen pro App“ zwei Schalter: Meldung (aus = ganz stumm, keine Zahl) und Ton (aus = Meldung und Zahl bleiben, aber lautlos, und die App selbst gibt keinen Ton aus, außer nach eigenem Klick wie bei Sprachnachrichten). Wer beim Download-Ton schon „aus“ hatte, bekommt das einmalig auch für Mitteilungen übernommen. Tippen gibt den Ton nicht mehr frei, nur noch Klicks. In Verti mit Test-App geprüft (lautlose Meldung, stumme App, Schalter wieder an = Ton zurück, Bildschirmfoto) (18.11.2026)

### 1.1.26 (11.11.2026)

- **Drive: Dokumente bleiben in Verti (Freddy, 11.11.2026).** Ein Dokument aus Drive öffnete im Systembrowser, weil Docs/Sheets auf einem anderen Host liegen (docs.google.com). Jetzt bleiben zusammengehörige Seiten in Verti: Ist die Ziel-App installiert (z.B. Google Docs), springt Verti dorthin, sonst lädt es in der Drive-Ansicht. Gilt auch für Microsoft 365 (Outlook/SharePoint/OneDrive), Atlassian, Notion und allgemein für Links in eine andere installierte App. Weiterleitungen wie google.com/url und Meet gehen weiter in den Browser. In Verti mit Testprofil geprüft (window.open, leeres Fenster, Weiterleitung) (11.11.2026)

- **Ungelesen-Zahl bei allen Kommunikations-Apps (Freddys Wunsch 11.11.2026).** Telegram zeigte nie eine Zahl: es schreibt sie nicht in den Titel, sondern meldet sie über die Badge-Schnittstelle des Browsers (im Telegram-Quellcode nachgelesen), die Verti jetzt für alle Apps abfängt. Dazu liest Verti die Zähler direkt aus der Seite (nach den Ferdium-Rezepten): Telegram, Slack, Discord, Teams, Google Chat, Outlook, Proton Mail, Webex, LinkedIn, Instagram, Threads, X, Xing. Es zählt die größte Zahl aus Titel, Badge-Schnittstelle und Seite. Geprüft mit nachgestellten Zählern auf echtem Telegram/Webex; mit echten Konten noch ungeprüft. GMX/Web.de/Zoom/Meet ohne bekannte Zählstelle, dort zählen weiter die Mitteilungen (11.11.2026)

- **Stumm heißt still, jetzt endgültig (Cindy, zweites Mal gemeldet 11.11.2026).** Der Fix aus 1.1.23 hielt nur einzelne Abspielwege an, WhatsApp kam über einen zweiten Web-Audio-Weg trotzdem durch (in Electron nachgewiesen). Jetzt schaltet Verti bei stummen Apps den kompletten Ton der App ab, wie das Lautsprecher-Symbol am Browser-Tab, das erfasst jeden Weg. Ton gibt es nur nach eigenem Klick oder Tastendruck in der App (Sprachnachricht, Video), solange etwas läuft, danach wieder still. Mit Test-Apps geprüft: Hintergrund still, vorne ohne Klick still, nach Klick hörbar, danach wieder still, laute App unverändert. Am echten WhatsApp noch ungeprüft (11.11.2026)

### 1.1.25 (03.11.2026)

- Canva: Projekte öffneten sich in einem eigenen Fenster statt in Verti. Links mit „noopener“ und Fenster, die erst leer aufgehen und dann eine Seite der eigenen App laden, bleiben jetzt in der App-Ansicht. Anmelde-Popups bleiben Popups (03.11.2026)

### 1.1.24 (02.11.2026)

- Mitteilungen zeigen, aus welcher App sie kommen: App-Name als Unterzeile unter dem Absender, Klick öffnet die richtige App. Das App-Logo wird mitgeschickt, macOS zeigt es aber nicht an (in der gebauten App geprüft), siehe offener Punkt (02.11.2026)
- Google Drive ausgeloggt: „Anmelden“ auf der Drive-Werbeseite öffnete Chrome statt die Anmeldung in Verti. Links zurück zur eigenen App bleiben jetzt in Verti (02.11.2026)

### 1.1.23 (22.10.2026)

- **Stummgeschaltete Apps sind jetzt wirklich still (Cindy, 22.10.2026).** War bei einer App (z. B. WhatsApp) „Benachrichtigungen" aus, verschwand zwar die rote Zahl, der Nachrichtenton kam aber weiter, weil WhatsApp ihn selbst in der Seite abspielt. Jetzt darf eine stummgeschaltete App im Hintergrund keinen Ton von sich aus abspielen. Ist sie geöffnet, läuft alles normal (z. B. Sprachnachrichten anhören). Mit Testseiten geprüft: stumm + Hintergrund still, normale App im Hintergrund mit Ton, stumme App geöffnet mit Ton. Am echten WhatsApp noch ungeprüft. (22.10.2026)

### 1.1.22 (19.10.2026)

- **Downloads: Meldung und Ton pro App einstellbar, und sie kommen bei allen an (Freddy, 19.10.2026).** Vorher hing der Download-Ton an der macOS-Mitteilung: Wer Vertis Mitteilungen aus hat (bei Cindy), bekam weder Meldung noch Ton. Jetzt spielt Verti den Ton selbst und zeigt oben in der Kopfzeile kurz „Datei · Im Finder zeigen", beides auch ohne Mitteilungs-Erlaubnis. In den Einstellungen unter „Downloads pro App" je App zwei Schalter (Meldung, Ton), Standard beides an. In der Dev-Version mit echten Downloads geprüft. (19.10.2026)

### 1.1.21 (15.10.2026)

- **Apps laden nicht mehr bei jedem Klick neu (Freddy, 15.10.2026).** Nach jedem Aufwachen des Macs lud jede App beim nächsten Anklicken komplett neu (kurz Inhalt, dann schwarz, dann Neuladen), WhatsApp und Todoist mussten sich jedes Mal neu aufbauen. Ursache: Seit 1.1.10 markiert Verti nach dem Aufwachen ALLE Apps zum Neuladen, und macOS weckt den Mac oft im Hintergrund („DarkWake", am 15.10. 58-mal neben 4 echten Aufwachen). Jetzt zeichnet Verti die App nur neu und lädt sie ausschließlich dann neu, wenn sie wirklich schwarz ist (Bild der Ansicht geprüft). Getestet mit nachgestelltem Aufwachen: helle und dunkle App (#121212 wie Spotify) bleiben stehen, nur eine schwarze Seite lädt neu. (15.10.2026)

### 1.1.20 (06.10.2026)

- LastPass ist in der App-Bibliothek (Kategorie Produktivität, öffnet den Tresor unter lastpass.com/vault). Eigenes Logo eingebaut, weil der automatische Logo-Dienst für LastPass nichts liefert. In der Dev-Version geprüft: Anmeldeseite lädt. (06.10.2026)

- Neues IMPERIO-Tools-Symbol: schräger Gabelschlüssel in Schwarz (#2e2d2d) auf Sand (#ede5d6) mit zwei Griffstreifen in IMPERIO-Luxe-Orange (#fe805a), flach und schlicht. Von Freddy nach drei Runden freigegeben, in der Leiste geprüft. (06.10.2026)

### 1.1.19 (06.10.2026)

- **Verti-Browser ist weg (fest aus, nicht löschbar für Nutzer).** Kein Browser-Symbol mehr in Leiste und Bibliothek, Links aus Apps öffnen immer in Chrome bzw. Safari, die Ersteinrichtung hat nur noch zwei Schritte (Willkommen, Apps). Wer Verti als Standardbrowser eingestellt hatte, wird automatisch abgemeldet. Der Code bleibt drin und lässt sich von uns mit einer Zeile wieder einschalten. Geprüft im Testprofil mit vorher aktivem Browser. (06.10.2026)
- Anmelde-Cookies werden verschlüsselt gespeichert (Electron-Fuse EnableCookieEncryption, vorher 556 von 557 im Klartext). Upgrade mit einer Kopie von Freddys altem Profil geprüft: Google Kalender bleibt angemeldet, 557 von 560 Cookies erhalten. (02.09.2026, geprüft 06.10.2026)

### 1.2.1 bis 1.2.4 (Chromium-Testfassung, ruht seit 06.10.2026)

- **Spotify: der Entschlüssler lädt wieder.** Es meldete „Wiedergabe von geschützten Inhalten ist nicht aktiviert", obwohl der Entschlüssler vollständig im Profil lag. Ursache: kein Helfer-Prozess trug `disable-library-validation`, also verbot macOS bei gehärteter Laufzeit das Laden. Der allgemeine Helfer hat den Schalter jetzt. Dazu nötig: **Chromiums „Aperitif"-Helfer sind fest abgeschaltet** — ein Google-Feldversuch hatte sie aktiviert (20 laufende Prozesse), und ausgerechnet die können den Schalter NICHT bekommen, weil sie `libaperitif.dylib` über `@executable_path` laden (der Versuch hat die App beim Start zerlegt). Beweis: 1.2.3 antwortet auf `com.widevine.alpha` mit `NotSupportedError`, 1.2.4 mit `JA`, und ein echter geschützter Stream läuft 8 Sekunden durch. **ABER Spotify spielt trotzdem nicht** — dafür fehlt die Plattform-Signatur, siehe den offenen Punkt dazu. (08.09.2026)
- **Meldungen kommen an.** In Electron meldete die Laufzeit die Melde-Berechtigung von sich aus als erteilt; Chromium fragt, und die Frage sieht in einem angehefteten Hintergrund-Tab niemand — im Profil stand WhatsApp deshalb gar nicht drin. Verti erlaubt Meldungen jetzt selbst, für genau die Apps in der Leiste und für keine anderen (`chrome.contentSettings`, beim Start und beim Hinzufügen). In der gebauten App gegengefragt: WhatsApp, Google Kalender und ChatGPT stehen auf `allow`. (08.09.2026)
- **Der Verti Browser öffnet wieder etwas.** Er lief auf eine Fehlerseite („DNS_PROBE_FINISHED_NXDOMAIN"), weil im Katalog die Platzhalter-Adresse `https://verti.browser/` steht, die in Electron `main.js` abgefangen hat. Chromium bringt Tabs, Adressleiste, Verlauf und Lesezeichen selbst mit — der Knopf öffnet deshalb einen gewöhnlichen, nicht angehefteten Tab. Nachgeprüft: `chrome://newtab/`, nicht angeheftet. (08.09.2026)
- **Der lila Update-Hinweis erscheint wieder.** Er blieb bei Vorab-Fassungen still: `sw.js` fragte `/releases/latest`, und da lässt GitHub Vorab-Fassungen weg — dieselbe Falle, die der Update-Server schon hatte. Gemessen nach der Veröffentlichung von 1.2.2: `/releases/latest` lieferte v1.1.18 (Electron), älter als die installierte 1.2.1, also kam kein Hinweis. Der Updater tauschte trotzdem aus, aber still — und „nichts still im Hintergrund" ist Freddys Regel. Jetzt wie beim Server: die Liste holen (`/releases?per_page=15`) und das erste Release nehmen, das ein CRX3-Paket mitbringt. Damit beschreibt die Meldung immer genau die Fassung, die der Updater auch installiert. Gegen das echte GitHub geprüft: gewählt wird v1.2.2 statt v1.1.18. (08.09.2026)

### 1.2.6 (03.10.2026, Chromium-Testfassung, Vorab-Release)

- Spotify öffnet die Spotify-App auf dem Mac statt im Verti-Tab (dort verstummte es nach Sekunden, fehlende VMP-Signatur). Ohne Rückfrage, nur auf Klick, alter Spotify-Tab wird weggeräumt. castLabs-Zertifizierung wäre möglich (Antwort 03.10.), geparkt bis zum Verkauf von Verti, siehe CASTLABS-ANFRAGE.md. (02.10.2026)

### 1.1.18 (31.08.2026)

- Verti ist als Standard etwas heller (Dunkelmodus von #22242c auf #2a2c36 angehoben). (31.08.2026)
- Sechs Farbwelten zur Auswahl (Graphit, Marine, Wald, Kupfer, Pflaume, Rubin), wie bei Shift. Zu finden unter Einstellungen → Darstellung → Farbe und in der Browser-Seitenkarte. Jede Farbe hat einen dunklen und einen hellen Satz, passt also zu beiden Modi, und färbt Sidebar, Browser-Leiste und Fensterhintergrund gemeinsam. (31.08.2026)
- Bild-Großansichten funktionieren wieder: In ChatGPT (und überall sonst) ließ sich ein erzeugtes Bild nicht groß ansehen. Ursache waren zwei Fälle in der Fenster-Regel – eine `blob:`-Adresse trägt den Ursprung der Seite und hätte die App-Ansicht weggeblättert, eine `data:`-Adresse hat gar keinen Ursprung und wurde still verworfen. Beide öffnen jetzt ein eigenes Vorschau-Fenster, die App bleibt stehen. Mit zwei neuen Testfällen abgesichert und in der echten App gegengeprüft. (31.08.2026)
- Kompatibilitäts-Check um den Bereich „Bilder & Vorschau" erweitert (Overlay, `<dialog>`, Object-URL, neues Fenster per blob: und data:, Vollbild) – damit fällt genau diese Fehlerklasse künftig beim Vorab-Test auf. (31.08.2026)

### 1.1.17 (31.08.2026)

- Browser-Seitenkarte (Zahnrad in der Browser-Leiste, Vorbild Shifts „Quick Settings"): Neuer Tab, Erweiterungen, Downloads-Ordner öffnen, Verlauf löschen, alle Verti-Einstellungen und ein Hell/Dunkel-Schalter. Getrennt von den allgemeinen Einstellungen – vorher landete man beim Klick einfach dort. Das Puzzle steht jetzt nur noch für Erweiterungen, das Zahnrad für Einstellungen. (31.08.2026)
- Ersteinrichtung beim allerersten Start (vier Schritte, Shift-Vorbild): Willkommen, dann die Frage „Soll Verti dein Standardbrowser werden?" als eigener Schritt, dann Lesezeichen aus Chrome, Edge oder Brave übernehmen, dann Apps auswählen (IMPERIO-Apps schon angehakt, nach Kategorien sortiert, „Ohne Apps starten" möglich). Zum Schluss startet Verti mit der Auswahl neu. Überspringen jederzeit möglich. Importiert werden NUR Lesezeichen – Anmeldungen und Passwörter fasst Verti nicht an. (31.08.2026)
- App-Kennzeichnung in der Bibliothek: jede App zeigt „Geprüft" (mit Datum im Tooltip), „Unterstützt" oder „Experimentell". Die Stufe beschreibt UNSERE Zusage, nicht die Qualität der fremden App – kein Wettbewerber zeigt so etwas. Gepflegt wird die Liste in `app-status.json`, ohne Code-Änderung. Aktuell als geprüft eingetragen: Google Kalender, Google Drive, Canva, ChatGPT. **Freddy sollte die Liste erweitern, sobald er eine App wirklich durchgespielt hat** (anmelden, Kernfunktion, Badges). (31.08.2026)
- Störungsmeldung pro App: Rechtsklick auf ein Sidebar-Icon → „Diese App funktioniert nicht …". Das Formular ist mit dem App-Namen vorbelegt und stellt eine Pflichtfrage: „Geht es in deinem normalen Browser?" Diese eine Antwort trennt einen Verti-Fehler von einer Änderung beim App-Anbieter – ohne sie landet jede fremde Web-App-Änderung bei uns. Meldung geht wie bisher ins Admin-Panel. (31.08.2026)
- Kompatibilitäts-Check: eine Seite mit 25 Prüfpunkten, die alle Berührungsflächen zwischen Verti und beliebigen Web-Apps durchspielt (Fenster öffnen, Meldungen, Downloads, Medien, Anmeldung inkl. Passkeys, Zwischenablage, Darstellung, Meeting-Links). Zahnrad → Einstellungen → „Kompatibilität prüfen". Damit ist der Test vor einem Release ein einziger Seitenaufruf statt Handarbeit – besonders nach jedem Electron-Update. (31.08.2026)
- Die Fenster-Regel (öffnet sich etwas als Tab in der Ansicht oder als eigenes Fenster?) ist jetzt durch eine Testtabelle mit 16 Fällen abgesichert, `npm test`. Genau dort saß der Canva-Fehler. Dabei aufgefallen und behoben: das ausgelagerte Modul fehlte in der Paket-Liste, die gebaute App wäre nicht gestartet. (29.08.2026)

### 1.1.16 (29.08.2026)

- Rechtschreibprüfung spricht jetzt Deutsch. Vorher war sie zwar an, prüfte aber gegen Englisch – in jeder App standen rote Wellen unter korrektem Deutsch. (29.08.2026)
- Meeting- und Telefon-Links funktionieren: Zoom, Teams, Webex, Slack, Kalender-Abos, tel: und sms: wurden vorher still verworfen und passierten einfach nichts. (29.08.2026)
- Abgestürzte oder nicht geladene Apps laden sich jetzt einmal automatisch neu, statt weiß stehen zu bleiben, bis man es selbst merkt. (29.08.2026)
- Automatischer Katalog-Durchlauf (`scripts/catalog-sweep.js`): prüft alle 209 Apps in rund 15 Minuten und meldet, welche nicht mehr laden. Hat sofort Calendly (404) gefunden. Läuft nicht mit im Programm, ist ein Werkzeug für uns. (29.08.2026)
- Admin-Panel für die Verbesserungs-Meldungen ist jetzt aus Verti erreichbar: Zahnrad → Einstellungen → „Admin-Panel öffnen", geht im Verti-Browser auf. Nur auf Freddys Rechnern sichtbar. Einmal bei Supabase anmelden, danach bleibt die Anmeldung erhalten. (29.08.2026)
- Das Update-Fenster blieb liegen, wenn man Verti verschob – der dunkle Schleier war dann vom Fenster abgekoppelt. Es folgt jetzt beim Verschieben und beim Ändern der Größe. (29.08.2026)

### 1.1.15 (29.08.2026)

- Canva „Im Editor öffnen" riss ein zweites Fenster auf, statt in der Canva-Ansicht zu bleiben. Verti unterscheidet jetzt sauber, ob eine Seite wirklich ein eigenes Fenster will (echtes Popup, Login-Fenster, Formular-Versand) oder nur „mach das auf" meint – Letzteres öffnet in der bestehenden Ansicht. Betrifft alle Apps, nicht nur Canva. (29.08.2026)
- Entwicklerwerkzeuge unter „Ansicht" (Alt+Cmd+I bzw. Strg+Shift+I) für die gerade sichtbare App. Bisher gab es sie nirgends, dadurch war jeder Fehler innerhalb einer Web-App nur über eigens gebaute Sonden zu untersuchen. (29.08.2026)
- Apps im Hintergrund laufen jetzt ungebremst weiter. Verti versteckt immer alle Apps bis auf eine, und Chromium drosselt versteckte Seiten – dadurch konnten abgerissene Verbindungen sich nicht mehr selbst erholen. Bester Erklärungsansatz für den ChatGPT-Hänger (Enter schickt nichts mehr ab, Text bleibt im Feld stehen); hilft außerdem Badges und Benachrichtigungen im Hintergrund. **Noch nicht bewiesen – beobachten, ob der Hänger wiederkommt.** (29.08.2026)
- Calendly ließ sich nicht öffnen (Fehler 404) – die hinterlegte Adresse stimmte nicht mehr. Korrigiert. Gefunden vom neuen automatischen Katalog-Durchlauf. (29.08.2026)

### 1.1.14 (28.08.2026)

- **Google-Anmeldung repariert.** Neue Google-Konten ließen sich seit dem 22.08. nicht mehr anmelden („Dieser Browser oder diese App ist unter Umständen nicht sicher"). Ursache war nicht Google, sondern Verti selbst: Auf Googles Anmeldeseiten lief zusätzlicher Verti-Code mit (Badge-Brücke, Autoplay-Riegel, Stummschaltung), der Standard-Funktionen der Seite überschreibt – Google wertet das als manipulierten Browser. Dort läuft jetzt nur noch die Browser-Kennung, sonst nichts; in allen anderen Apps bleiben Badges, Meldungen und Autoplay-Riegel unverändert. Mit einem echten Konto gegengetestet: Anmeldung läuft durch, Google Kalender ist drin. (28.08.2026)
- Hinweis für den Support: Google fragt bei der Anmeldung teils nach einem **Passkey**, den Electron nicht kann. Ausweg auf der Google-Seite: „Andere Option wählen" → Passwort. (28.08.2026)

### 1.1.13 (28.08.2026)

- Der „Verbesserung"-Knopf funktioniert jetzt zuverlässig: Das Formular öffnete sich vorher unsichtbar hinter der geöffneten App und schien „tot". (28.08.2026)
- App-Icon war in kleinen Größen verpixelt/kaputt (auch das Icon der Installationsdatei) – jetzt scharfe, saubere Icons für Mac und Windows. (28.08.2026)
- Update-Hinweis: der Schatten des kleinen Popups läuft jetzt weich aus statt mit harter Kante. (28.08.2026)

### 1.1.12 (28.08.2026)

- Fehler behoben: Der neue „Verbesserung"-Knopf lag auf den Navigationspfeilen und ließ sich nicht anklicken. Er sitzt jetzt sauber oben rechts neben dem Zahnrad und öffnet das Formular zuverlässig. (28.08.2026)
- Updates werden jetzt wirklich erzwungen: Sobald ein Update bereitliegt und Verti im Vordergrund ist, dunkelt ein Pflicht-Popup die App ab, bis man aktualisiert – auch wenn Verti (wie auf dem Mac üblich) tagelang durchläuft. Vorher blieb es oft beim bloßen Update-Knopf. (28.08.2026)

### 1.1.10 (27.08.2026)

- Kein schwarzer/kaputter Bildschirm mehr nach dem Ruhezustand: Apps laden sich beim Aufwachen automatisch neu (die sichtbare sofort, die übrigen beim nächsten Öffnen). (27.08.2026)
- „Verbesserung"-Button oben in der Leiste: Mitarbeiter melden Wünsche direkt über ein kleines Popup-Formular (Thema + Vorschlag), landet bei Freddy im Admin-Panel. (27.08.2026)
- App-Bibliothek: „Mehr sehen" sitzt jetzt klar in der Kategorie-Überschrift („Alle N zeigen") und klappt sanft auf statt ruckartig. (27.08.2026)
- Update-Download-Cache wird beim Start aufgeräumt, damit sich keine alten Installer auf der Platte ansammeln. (27.08.2026)

### 1.1.9 (25.08.2026)

- App-Bibliothek: Suchfeld oben (filtert live über alle Kategorien) und je Kategorie erst 6 Apps, den Rest per Mehr-sehen-Button (Shift-Stil). (25.08.2026)
- App-Katalog massiv erweitert (nach Vorbild von Shift): 170 neue Apps, jetzt 214 in 16 Kategorien – KI, Kommunikation, Produktivität, Cloud-Speicher, Developer-Tools, Design, Arbeit & Business, Banking & Finanzen, Unterhaltung, Soziales, News & Wetter, Lernen, Shopping, Reise, Gesundheit & Fitness. Nischen-Apps weiter per eigener URL. (25.08.2026)
- App-Bibliothek nach Kategorien sortiert: IMPERIO, KI, Kommunikation, Produktivität, Google, Design & Entwicklung, Business, Unterhaltung, Soziales. Jede App gehört zu einer Kategorie; neue Kategorien (z. B. Banking) erscheinen automatisch, sobald eine App sie bekommt, selbst hinzugefügte Seiten landen unter „Weitere". (25.08.2026)
- Fehler behoben: Öffnet eine App ein neues Fenster/Tab zur selben App (z. B. ChatGPT „neue Unterhaltung"), bleibt es jetzt in Verti, statt im externen Browser aufzugehen. Echte externe Links gehen weiter in den Browser. (25.08.2026)
- Download-Ton: Bei fertigem Download spielt jetzt ein „Speicher"-Ton statt des Standard-Mitteilungstons (aktuell „Submarine", leicht änderbar). (25.08.2026)

### 1.1.8 (25.08.2026)

- IMPERIO Tools hat ein neues App-Logo (oranges I-Icon) – in der Sidebar und in der App-Bibliothek. (25.08.2026)
- Autodesk Fusion und Bambu Lab wieder aus dem Katalog entfernt: Fusion ist im Kern eine Desktop-App, und Bambu Lab war nur die Firmen-Webseite – beides bringt in Verti keinen Mehrwert. (25.08.2026)

### 1.1.7 (25.08.2026)

- Fehler behoben: Das Badge einer Titel-App (z. B. WhatsApp) konnte nach dem Öffnen verschwinden und kam nicht zurück. Jetzt zeigt Verti zuverlässig die echte Ungelesen-Zahl: am gerade offenen Icon ausgeblendet, im Hintergrund wieder sichtbar. (25.08.2026)
- Fehler behoben: Beim Installieren eines Updates konnte sich Verti aufhängen (eine Web-App blockierte mit einem Seite-verlassen-Dialog das Beenden). Verti ignoriert solche Blockaden jetzt, plus ein Sicherheitsnetz. (25.08.2026)
- Fehler behoben: Stackfield zeigte manchmal eine Phantom-1, obwohl nichts ungelesen war (ein reiner Favicon-Punkt wurde als 1 gezählt). Jetzt ergeben nur echte Zahlen ein Badge. (25.08.2026)
- Verti-Browser: die dunkle Leiste (Werkzeugleiste, Tabs, Adressfeld) ist einen Tick heller, damit sich der Browser klarer von dunklen Apps abhebt. (25.08.2026)

### 1.1.6 (25.08.2026)

- Einstellungen zeigen jetzt die installierte Versionsnummer und haben einen Knopf „Nach Updates suchen" (meldet: neueste Version, Update verfügbar oder Suche fehlgeschlagen; bei verfügbarem Update direkt „Jetzt aktualisieren"). (25.08.2026)
- Updates werden erzwungen: Steht beim Start ein Update bereit, blockiert ein Pflicht-Popup die Arbeit, bis aktualisiert wurde – kein „Später". Sicherer Notausgang: klappt das Update mal nicht (z. B. offline), gibt es „Erneut versuchen" und „Später weiterarbeiten" (beim nächsten Start fragt Verti wieder), niemand wird dauerhaft ausgesperrt. (25.08.2026)
- Benachrichtigungen pro App: In den Einstellungen lässt sich jede App einzeln stummschalten – dann kommen von ihr weder ein Badge noch Meldungen. (25.08.2026)

### 1.1.5 (24.08.2026)

- Kein Auto-Start von Medien mehr beim Öffnen: YouTube (und andere) spielen nach dem Neuöffnen von Verti nicht mehr von allein los, sondern erst nach einem Klick, wie in Chrome (autoplay-policy). (24.08.2026)
- Einstellungsseite (Grundgerüst): Zahnrad oben rechts öffnet die Einstellungen. Zwei Schalter – Darstellung (Dunkel bzw. helles Sandgrau; färbt Sidebar, Browser-Leiste und Dialoge um, die Web-Apps behalten ihr eigenes Design) und Externe Links (im Verti-Browser oder im System-Browser öffnen). Beides wird sofort gespeichert. (24.08.2026)
- Vier neue Apps im Katalog (unter Weitere Apps hinzufügbar): GetResponse, weclapp (CRM), Autodesk Fusion und Bambu Lab. (24.08.2026)
- Externe Links (z. B. aus WhatsApp) öffnen jetzt standardmäßig im Verti-Browser: das aktive Icon springt hoch zum Browser, der Link öffnet in einem neuen Tab. Die Umschaltung auf den System-Browser (Chrome/Safari) kommt mit der Einstellungsseite (Schalter schon im State: externalLinks). (24.08.2026)
- Verti Browser: Adressleiste mit Google-Vorschlägen und Verlauf – Dropdown wie in Chrome, das beim Tippen deinen Verlauf mit den Google-Autocomplete-Vorschlägen mischt (Pfeiltasten, Enter, Klick). (24.08.2026)
- Verti Browser: Verlauf – besuchte Seiten werden gemerkt und fließen in die Adressleisten-Vorschläge ein. (24.08.2026)
- Verti Browser: Leiste (Tabs, Adressleiste, Pfeile, Aktualisieren, Lesezeichen) 10 % größer für mehr Komfort. (24.08.2026)

### 1.1.4 (24.08.2026)

- Verti Browser sitzt fix oben in der Sidebar-Ecke, getrennt von den (weiter unten sortierbaren) Apps – auch bei nur wenigen Apps. Nicht verschiebbar, nicht entfernbar. (24.08.2026)
- Verti Browser (Stufe 2): Neuer-Tab-Seite mit Suchfeld (Logo + Suche), Ladebalken beim Laden, Chrome-Tastenkürzel (Cmd/Strg+T neuer Tab, +W Tab schließen, +L Adresse, +R neu laden), und offene Tabs werden gemerkt und nach dem Neustart wiederhergestellt. (24.08.2026)
- Verti Browser (Lesezeichen): Stern in der Adressleiste zum Merken/Entfernen, eigene Lesezeichenleiste unter der Adresszeile (erscheint automatisch, sobald Lesezeichen da sind); Klick öffnet, × entfernt. (24.08.2026)
- Verti Browser (Stufe 1): eigene, vorinstallierte Browser-App mit eigenem Logo (V + Weltkugel im Lila-Look). Echte Tabs (öffnen, schließen, wechseln), Adressleiste mit Web-Suche, Zurück/Vorwärts/Neu-laden – wie ein schlanker Chrome, im Verti-Dark-Look. (24.08.2026)

### 1.1.3 (23.08.2026)

- Zoom-Prozentanzeige: Beim Vergrößern/Verkleinern (Cmd +/−) erscheint kurz eine gläserne Prozentzahl mittig über der App (100 % = Originalgröße, 10-%-Schritte, 50–200 %), Cmd 0 zurück auf 100 %. Die Stufe wird je App gemerkt. (23.08.2026)
- Flackern behoben: Bei Musik an/aus (Spotify/YouTube) und bei Badge-Änderungen wurde die ganze Seitenleiste neu gezeichnet, wodurch Logos mit Online-Symbol (Google Kalender, Google Drive) kurz aufblitzten. Jetzt werden nur die betroffenen Zeichen (Equalizer, Badge) aktualisiert, die Icons bleiben stehen. (23.08.2026)

### 1.1.2 (23.08.2026)

- „Spielt gerade"-Zeichen in der Sidebar: Gibt eine App Ton aus (Spotify/YouTube im Hintergrund), erscheint ein gläserner Equalizer (Frosted Glass, das Logo schimmert durch) an der unteren Ecke des App-Icons, damit man sieht, woher die Musik kommt. (23.08.2026)
- Klick aufs Sidebar-Icon gibt der App sofort den Tastatur-Fokus: App-Tastenkürzel wie Leertaste (Play/Pause bei Spotify) wirken direkt, ohne erst ins Fenster zu klicken. (23.08.2026)

### 1.1.1 (23.08.2026)

- Rechtsklick-Menü in den Apps: Rechtschreibvorschläge und „Zum Wörterbuch hinzufügen", Rückgängig/Ausschneiden/Kopieren/Einfügen/Alles auswählen, „Link im Browser öffnen"/„Link kopieren", „Bild kopieren"/„Bild in Downloads sichern", „Neu laden". (23.08.2026)
- Letzte Seite pro App merken: Nach einem Neustart macht jede App dort weiter, wo man war; Anmeldeseiten und fremde Seiten werden nicht gemerkt, „Zur Startseite" führt zurück zur Startseite. (23.08.2026)
- Zoom pro App: Cmd +, Cmd −, Cmd 0 im Menü „Ansicht", Stufe wird je App gemerkt. (23.08.2026)
- Downloads landen ohne Nachfrage im Downloads-Ordner (bei gleichem Namen „(2)"), danach Mitteilung; Klick darauf zeigt die Datei im Finder. (23.08.2026)
- Spotify läuft in Verti: Umstieg auf castLabs' Electron mit Widevine-DRM und EVS-Produktionssignatur. Mac-Probe-Build spielt durch, Windows-Build signiert ebenfalls korrekt. Nutzer merken nur: Spotify spielt; beim ersten Start lädt die App einmal das DRM-Modul (10 MB) nach. (23.08.2026)
- Dev-Version ist als solche erkennbar: rotes Etikett „Dev-Version" neben dem Verti-Logo und Fenstertitel „Verti (Dev)", nur bei `npx electron .`, nie in der installierten App. (22.08.2026)
- Fehler behoben: Nach dem Start war kein App-Icon in der Sidebar als aktiv markiert (lila Balken kam erst nach dem ersten Klick), Wettlauf beim Laden. (22.08.2026)
- Sidebar-Sortierung wie auf dem iPhone: Das gezogene Icon hebt sich ab und folgt dem Zeiger, die anderen rutschen animiert in ihre neue Position, beim Loslassen gleitet es in die Lücke. (22.08.2026)
- Mac: Fenster schließen versteckt es nur noch, die Apps laufen weiter. Dock-Badge (Ungelesen-Zahl) und Benachrichtigungen kommen auch bei geschlossenem Fenster; Klick aufs Dock-Icon holt es zurück, Cmd+Q beendet. (22.08.2026)
- App-Bibliothek: Pfeil zurück und Home-Taste oben schließen die Bibliothek (bisher nur das ✕); auch Maus-Zurück, Cmd+[ und Cmd+Shift+H. Vorwärts ist in der Bibliothek aus. (22.08.2026)

### 1.0.20 (22.08.2026)

- Stackfield zeigt die Zahl ungelesener Benachrichtigungen als Badge in der Seitenleiste (Favico.js-Hook, exakt, sinkt beim Lesen).
- Maus-Seitentasten (Zurück/Vorwärts) funktionieren in allen Apps: echte Maustasten, Logitech-Wischgeste am Mac, Drei-Finger-Wischen am Trackpad, `app-command` unter Windows.
- Web-Benachrichtigungen per `showNotification` (Service-Worker-API), die Electron verschluckt hat, werden angezeigt; Klick auf eine Meldung holt Verti nach vorn und öffnet die App.

### 1.0.19 (22.08.2026)

- Google-Login repariert (Firefox-Tarnung per webFrame, Preload auch in Popups).
- Todoist startet in „Demnächst", Notion geht direkt in die App.
- Nur eine Verti-Instanz pro Profil (Single-Instance-Sperre).
