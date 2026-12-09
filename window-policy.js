// Entscheidet, was passiert, wenn eine Seite ein Fenster oeffnen will.
//
// Bewusst in einer EIGENEN Datei ohne Electron-Abhaengigkeit: dadurch laesst
// sich die Regel ohne laufende App durchtesten (scripts/test-window-policy.js).
// Genau hier steckte der Canva-Fehler (29.08.2026) - ein Tab-Wunsch wurde als
// Fenster-Wunsch behandelt und riss ein zweites Fenster auf.

// Will die Seite WIRKLICH ein eigenes Fenster, oder nur "mach das woanders auf"?
// Chromium meldet echte Skript-Popups als 'new-window'; ein target=_blank-Link
// oder window.open OHNE Fenstermasse kommt als 'foreground-tab'/'default' an -
// das ist ein Tab-Wunsch, kein Fenster-Wunsch.
// Die vier Ja-Faelle MUESSEN ein echtes Fenster bekommen, sonst gehen
// OAuth-Flows kaputt (sie brauchen das zurueckgegebene Fensterobjekt, reden per
// window.opener mit der Ursprungsseite und schliessen sich selbst per
// window.close()) bzw. ginge bei einem POST der Formularinhalt verloren.
function wantsRealWindow({ url, disposition, features, postBody } = {}) {
  if (!url || url === 'about:blank') return true;  // OAuth startet oft leer
  if (disposition === 'new-window') return true;   // echtes Skript-Popup
  if (echteFensterMerkmale(features)) return true;  // window.open mit Massen
  if (postBody) return true;                       // <form target=_blank>
  if (istVorschau(url)) return true;               // Bild-Grossansicht, s.u.
  return false;
}

// „noopener"/„noreferrer" sagen nur, dass die neue Seite den Opener nicht
// sehen soll, das ist kein Fenster-Wunsch. Canva oeffnet Projekte genau so
// (window.open(url, '_blank', 'noopener')) und bekam deshalb bis 1.1.24 ein
// eigenes Fenster statt in der Canva-Ansicht zu bleiben (gemeldet 03.11.2026).
function echteFensterMerkmale(features) {
  return String(features || '').split(',')
    .map((f) => f.trim().split('=')[0].trim().toLowerCase())
    .some((f) => f && f !== 'noopener' && f !== 'noreferrer' && f !== 'opener');
}

// Grossansichten von Bildern und Dateien laufen ueber blob: oder data:.
// Die MUESSEN ein eigenes Fenster bekommen:
//  - blob: traegt den Ursprung der Seite (blob:https://chatgpt.com/... hat den
//    origin https://chatgpt.com), galt damit als "gleiche App" und haette die
//    App-Ansicht WEGNAVIGIERT - der Chat waere verschwunden.
//  - data: hat gar keinen Ursprung, landete deshalb beim externen Oeffnen und
//    wurde dort still verworfen (nicht in der Protokoll-Liste) - es passierte
//    schlicht nichts.
// Gemeldet am 31.08.2026: In ChatGPT liess sich ein erzeugtes Bild nicht gross
// ansehen. Genau das war die Ursache.
function istVorschau(url) {
  return /^(blob:|data:)/i.test(String(url || ''));
}

// deps: { isAuthUrl, isInstalledAppUrl, isOwnAppUrl, zielApp, inAppLaden, immerInChrome, inChromeOeffnen, popupWindowOptions, browserOpenExternal, log }
// Gemeinsame Regel fuer App-Views UND deren Popups: Auth bleibt in der App,
// App-Popouts bleiben in der App, alles andere geht in den Browser.
function makeWindowOpenPolicy(deps) {
  const { isAuthUrl, isInstalledAppUrl, isOwnAppUrl, zielApp, inAppLaden, immerInChrome, inChromeOeffnen, popupWindowOptions, browserOpenExternal, log } = deps;
  return function windowOpenPolicy(openerContents) {
    return (details) => {
      const { url, disposition } = details;
      if (log) {
        log('[fenster]', disposition, 'features=' + JSON.stringify(details.features || ''),
          'post=' + !!details.postBody, String(url).slice(0, 90));
      }
      // Google-Meet-Anrufe immer in Chrome (Freddys Wunsch 09.12.2026): dort
      // laufen Kamera, Bildschirmfreigabe und Hintergruende am zuverlaessigsten.
      // Steht VOR allem anderen, auch vor „gleiche App"/„installierte App".
      if (immerInChrome && immerInChrome(url)) {
        (inChromeOeffnen || browserOpenExternal)(url);
        return { action: 'deny' };
      }
      if (isAuthUrl(url)) {
        // Skript-Popups melden sich beim Opener zurueck und schliessen sich
        // selbst -> kleines Fenster. Normale Login-Links (target=_blank)
        // dagegen in der Ansicht selbst laden, dort geht es danach weiter.
        if (wantsRealWindow(details)) {
          return { action: 'allow', overrideBrowserWindowOptions: popupWindowOptions(520, 680) };
        }
        openerContents.loadURL(url);
        return { action: 'deny' };
      }
      // Neue Fenster/Tabs zur SELBEN App (gleicher Ursprung wie der Opener)
      // oder zu einer anderen installierten App bleiben IN Verti statt im
      // externen Browser. Ein reiner Tab-Wunsch wird dabei IN der bestehenden
      // Ansicht geoeffnet (Canva "Im Editor oeffnen" bekam sonst ein zweites
      // Fenster); nur echte Skript-Popups erhalten ein eigenes Fenster (z.B.
      // ChatGPT "neue Unterhaltung", die per window.open mit Massen aufgeht).
      let sameApp = false;
      try { sameApp = !!url && new URL(url).origin === new URL(openerContents.getURL()).origin; } catch (e) {}
      // Auch zurueck zur EIGENEN App zaehlt als gleiche App: Ausgeloggt zeigt
      // Google Drive die Werbeseite workspace.google.com, deren „Anmelden"
      // per target=_blank auf drive.google.com zeigt. Das landete bis 1.1.23
      // im Systembrowser, angemeldet war man dann dort statt in Verti
      // (gemeldet 02.11.2026 von einem frisch eingerichteten Mac).
      if (!sameApp && isOwnAppUrl) sameApp = !!isOwnAppUrl(url, openerContents);
      if (sameApp) {
        if (wantsRealWindow(details)) {
          return { action: 'allow', overrideBrowserWindowOptions: popupWindowOptions(1100, 800) };
        }
        openerContents.loadURL(url);
        return { action: 'deny' };
      }
      // Gehoert die Adresse zu einer anderen installierten App oder zur selben
      // Anbieter-Familie (Drive -> Docs/Sheets, Outlook -> SharePoint), bleibt
      // sie ebenfalls in Verti. Bis 1.1.25 oeffnete ein Dokument aus Drive
      // heraus im Systembrowser, weil docs.google.com ein anderer Host ist
      // (gemeldet 11.11.2026).
      const ziel = !sameApp && zielApp ? zielApp(url, openerContents) : null;
      if (ziel) {
        if (wantsRealWindow(details)) {
          return { action: 'allow', overrideBrowserWindowOptions: popupWindowOptions(1100, 800) };
        }
        if (ziel.id && inAppLaden) inAppLaden(ziel.id, url);
        else openerContents.loadURL(url);
        return { action: 'deny' };
      }
      if (disposition === 'new-window' && isInstalledAppUrl(url)) {
        return { action: 'allow', overrideBrowserWindowOptions: popupWindowOptions(1100, 800) };
      }
      // data:-Vorschauen haben keinen Ursprung und faenden sonst hier ihr Ende
      // (der externe Weg laesst nur bekannte Protokolle durch, data: nicht).
      if (istVorschau(url)) {
        return { action: 'allow', overrideBrowserWindowOptions: popupWindowOptions(1100, 800) };
      }
      browserOpenExternal(url);
      return { action: 'deny' };
    };
  };
}

module.exports = { wantsRealWindow, istVorschau, makeWindowOpenPolicy };
