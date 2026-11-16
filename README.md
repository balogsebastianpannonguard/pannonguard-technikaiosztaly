# PannonGuard Technikai osztály

Meghívásos, kétlépcsős azonosítással védett alrendszer a Technikai osztály munkakörhöz, a PannonGuard Komplex része.

## Működés

- **Meghívás:** az Elosztóban (pannonguard-iranyitokozpont) a `Technikai osztály` munkakörre küldött meghívó regisztrációs linkje ide mutat (`/regisztracio?token=…`).
- **Regisztráció:** név és jelszó, majd hitelesítő alkalmazás (TOTP) beállítása. A link egyszer használható, 7 napig érvényes.
- **Belépés:** jelszó + hatjegyű kód. Az Elosztóban visszavont hozzáférés azonnal érvényes, a hitelesítő és a jelszó onnan visszaállítható.
- **Saját adattér:** minden technikai munkatárs elkülönített adatteret kap (`workspaces`); a modulok adatait kizárólag a `src/lib/workspace.ts` `ownedCollection` segédjén keresztül szabad olvasni és írni, így senki sem látja a másik adatait.
- **Munkaterületek (fejlesztés alatt, zárolva):**
  1. Pályázati anyagok összeállítása során nagyobb mértékű átláthatóság
  2. Készülékek kompatibilitásának ellenőrzése
  3. Szerelők leterheltségének kimutatása
  4. És még sok minden más…

## Környezeti változók

| Változó | Leírás |
| --- | --- |
| `MONGODB_URI` | MongoDB kapcsolat (közös fürt) |
| `MONGODB_DB` | A Technikai osztály saját adatbázisa (`pannonguard_technikai`) |
| `INVITES_DB` | Az Elosztó adatbázisa (`pannonguard_eloszto`) |
| `TOTP_ENCRYPTION_KEY` | 64 hex karakter; `npm run setup:secrets` generálja |

## Fejlesztés

```bash
npm install
npm run setup:secrets
npm run dev   # http://localhost:3006
```
