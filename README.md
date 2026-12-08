# TD8 – Tests end-to-end avec TestCafe

## Use case
1. `public/index.php` : formulaire avec un champ texte `nom` et un bouton **Enregistrer**.
2. Le clic envoie le formulaire (POST) vers `public/resultat.php`.
3. `resultat.php` affiche le nom **en majuscules** (`mb_strtoupper`, accents compris).

## Lancer en local (Chromebook / Debian)

```bash
sudo apt install -y php-cli php-mbstring nodejs npm chromium
npm install
```

Terminal 1 – le serveur :
```bash
npm start            # http://localhost:8000
```

Terminal 2 – les tests :
```bash
npm test             # testcafe chromium:headless tests/
```

## Tests (`tests/formulaire.test.js`)
| Test | Vérifie |
|---|---|
| nom simple | `enzo` → page suivante affiche `ENZO` |
| espaces / casse mixte | `  Jean Dupont ` → `JEAN DUPONT` |
| accents | `éloïse` → `ÉLOÏSE` |
| champ vide | le formulaire ne s'envoie pas |

## GitHub Action (`.github/workflows/e2e.yml`)
À chaque push : installe PHP + Node, `npm ci`, démarre `php -S` en arrière-plan,
lance `npx testcafe chrome:headless tests/`. En cas d'échec, les captures d'écran
sont publiées en artefact.
