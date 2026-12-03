# 📄 Értelmetlen Dokumentum Generátor

> Van egy kolléga, Papírfalvi Ödön, akinek az a beosztása, hogy nyomtatványokat találjon ki.
> A telephelyi páramentesítő gépnek felállíttatott egy kockás füzetet. Azóta minden tárgynak van papírja. A papíroknak is.

Egy gombnyomás – és kész egy teljesen felesleges, de szakmainak tűnő katonai dokumentum ötlete: rövid leírás arról, **miért létezik**, és a hozzá tartozó idióta **kötelező teendők**. (A kitöltött papír is megnézhető, ha nagyon kell.)

- **1091 féle dokumentum**: 20 dokumentumfajta (menetlevél, üzemóra-nyilvántartó lap, TFR F1–F4 adatlap, munkautalvány, átadás-átvételi jegyzőkönyv, kockás füzet, KPI-jelentés, kockázatértékelés…) × 53 nyilvántartott tárgy (páramentesítő gép, hólapát júliusban, gemkapocs, telephelyi pocsolya…) + 31 különleges egyedi irat („Nyilvántartás a nyilvántartásokról”, „Kérelem kérelem-nyomtatvány igényléséhez”…).
- Minden papír tartalma véletlenszerű, de **iktatószámmal visszakereshető** (ugyanaz a szám = ugyanaz a papír).
- **Értelmetlen Híradó**: minden nap 8 új, kitalált hír a világból (a dátumból generálva – egy napon mindenkinek ugyanaz), visszalapozható.
- **Ötletbörze katonáknak**: a nap 8 felesleges ötlete szavazással, és saját ötlet beadása (a telefonon marad, megosztható).
- Saját „hadi faliújság” dizájn, nagy és vastag betűk (Black Ops One + Barlow Semi Condensed, SIL OFL, a `web/fonts/` mappában).
- Teljesen offline, nincs szerver, nincs adatgyűjtés.

## 📲 Letöltés (Android APK)

<img src="qr-apk.png" width="220" alt="QR-kód az APK letöltéséhez">

Közvetlen link: https://github.com/strattila90-hue/Ertelmetlen-dokumentum-generator-/releases/latest/download/ertelmetlen-dokumentum-generator.apk

Telepítéskor engedélyezd az „ismeretlen forrásból” telepítést. (iPhone-ra APK nem telepíthető – ott a `web/index.html` böngészőben fut.)

## Felépítés

| Mappa | Tartalom |
|---|---|
| `web/` | Az app: `targyak.js` (tárgyak), `generator.js` (dokumentumfajták + különlegességek + gyártás), `hirek.js` (napi hírek), `borze.js` (ötletbörze), `app.js` (felület), `style.css`, `fonts/` |
| `android/` | Minimális WebView-s Android projekt; az APK a `web/` mappát csomagolja be |
| `tools/teszt.js` | Mind az 1091 fajtát legyártja, hibát keres (`node tools/teszt.js`) |
| `.github/workflows/apk.yml` | Minden pushnál: teszt → APK → GitHub Release (erre mutat a QR-kód) |

Új tárgy: egy sor a `web/targyak.js`-be → +20 dokumentum. Új dokumentumfajta: egy elem a `FAJTAK` listába → +53 dokumentum.

Az aláíró kulcs (`android/app/ertelmetlen.jks`) szándékosan nyilvános – ez egy vicc-app, így a frissítés a régi fölé telepíthető.

---
*Szatíra. Minden szereplő, alakulat és nyomtatvány kitalált. Nem minősített – komolyan nem.*
