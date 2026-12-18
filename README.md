# MafIA

> [!NOTE]
> **🤖 Questo README è stato scritto da Claude (l'assistente AI di Anthropic), usando Claude Code.**
> I passaggi sono stati verificati su questo repository e provati su una macchina Windows, ma
> leggili tenendone conto.

MafIA è un gioco di Mafia nel browser, giocato insieme da umani e giocatori LLM. Il server è
scritto in TypeScript e gira su [Deno](https://deno.com); il front end è HTML/CSS/JS semplice,
servito dalla cartella `public/`.

---

## 💬 Conversazione con Claude

Le richieste da cui è nato questo README e i risultati di Claude.

**1. Prima richiesta e risposta di Claude**

![Prima richiesta a Claude e risultati](docs/screenshots/01-primo-messaggio-e-risultati.png)

**2. Seconda richiesta**

![Seconda richiesta a Claude](docs/screenshots/02-secondo-messaggio.png)

<!-- Incolla qui il resto della conversazione, se vuoi -->

<!-- Fine della conversazione -->

---

## Cosa ti serve

| Strumento | A cosa serve | Versione |
| --------- | ------------ | -------- |
| [Git](https://git-scm.com/downloads) | per scaricare (clonare) il progetto | qualsiasi versione recente |
| [Deno](https://deno.com) | esegue il server e scarica le dipendenze | 1.44 o successiva (provato con 1.44.0; l'immagine Docker usa la 2.1.4) |
| Chiavi API dei modelli AI | i giocatori AI sono modelli linguistici | vedi il [passo 4](#4-crea-il-file-env) |

**Non** servono Node.js né `npm install`. Deno scarica da solo tutti i pacchetti elencati in
`deno.json` (`@anthropic-ai/sdk`, `@std/dotenv`, `@std/media-types`, `@std/path`).

## 1. Installa Git

Scaricalo da <https://git-scm.com/downloads> e installalo con le opzioni predefinite.
Controlla che funzioni:

```powershell
git --version
```

## 2. Installa Deno

**Windows (PowerShell)**

```powershell
irm https://deno.land/install.ps1 | iex
```

**Windows (Prompt dei comandi / cmd)**

```bat
powershell -c "irm https://deno.land/install.ps1 | iex"
```

**macOS / Linux**

```sh
curl -fsSL https://deno.land/install.sh | sh
```

Chiudi il terminale, aprine uno nuovo (così legge il nuovo `PATH`) e controlla:

```powershell
deno --version
```

Se compare *"deno non è riconosciuto"*, il terminale usa ancora il vecchio `PATH`: chiudilo e
aprine uno nuovo. Su Windows Deno si installa in `C:\Users\<tuo-utente>\.deno\bin`.

## 3. Scarica il progetto

```powershell
git clone https://github.com/lilu1bland/MafIA-Public.git
cd MafIA-Public
```

## 4. Crea il file `.env`

Il server legge impostazioni e chiavi API da un file `.env` nella cartella del progetto. Copia il
file di esempio:

```powershell
# PowerShell
Copy-Item .env.example .env
```

```bat
:: cmd
copy .env.example .env
```

```sh
# macOS / Linux
cp .env.example .env
```

Apri `.env` con un editor di testo qualsiasi e inserisci le tue chiavi:

```ini
PORT=8000
KV_PATH=

ANTHROPIC_API_KEY=la-tua-chiave-anthropic
OPENAI_API_KEY=la-tua-chiave-openai
GOOGLE_API_KEY=la-tua-chiave-google
DEEPSEEK_API_KEY=la-tua-chiave-deepseek

KLIPY_API_KEY=la-tua-chiave-klipy
KLIPY_BASE=https://api.klipy.com/api/v1
```

| Variabile | Dove ottenerla | A cosa serve |
| --------- | -------------- | ------------ |
| `DEEPSEEK_API_KEY` | [platform.deepseek.com](https://platform.deepseek.com/api_keys) | **obbligatoria**: modelli DeepSeek Chat e DeepSeek Reasoner |
| `ANTHROPIC_API_KEY` | [console.anthropic.com](https://console.anthropic.com/settings/keys) | modelli Claude |
| `OPENAI_API_KEY` | [platform.openai.com](https://platform.openai.com/api-keys) | modelli GPT |
| `GOOGLE_API_KEY` | [aistudio.google.com](https://aistudio.google.com/apikey) | modelli Gemini |
| `KLIPY_API_KEY` | [klipy.com](https://klipy.com) | ricerca GIF in chat; senza, le GIF sono disattivate |
| `KLIPY_BASE` | — | lascia il valore predefinito |
| `PORT` | — | porta del server (predefinita `8000`) |
| `KV_PATH` | — | dove salvare il database delle statistiche; vuota = posizione predefinita di Deno |

Inserisci tutte le chiavi che hai: ogni provider compare nel gioco solo se la sua chiave è
presente **e** i suoi modelli sono elencati in `src/models.ts`. Le chiavi mancanti vengono
semplicemente ignorate.

> [!WARNING]
> Non fare mai il commit di `.env`: contiene le tue chiavi API. È già incluso in `.gitignore`.

## 5. Scarica le dipendenze

```powershell
deno cache --unstable-kv main.ts
```

Questo passaggio è facoltativo (Deno scarica tutto anche al primo avvio del server), ma ti dice
subito se c'è qualcosa che non va. Per controllare anche i tipi del codice:

```powershell
deno task check
```

## 6. Avvia il server

```powershell
deno task start
```

Mentre modifichi il codice, usa la versione che si riavvia da sola a ogni salvataggio:

```powershell
deno task dev
```

Quando è pronto vedrai:

```
MafIA listening on http://localhost:8000
```

Apri **<http://localhost:8000>** nel browser. Ferma il server con `Ctrl + C`.

## 7. Controlla che funzioni

- <http://localhost:8000/api/health> deve rispondere `{"ok":true,...}`.
- <http://localhost:8000/api/models> elenca i modelli AI che il server può usare. Se mostra `[]`,
  nessuna chiave valida è stata letta da `.env`: controlla che il file sia nella cartella del
  progetto e che `DEEPSEEK_API_KEY` sia compilata.

## Giocare in locale

- Una partita richiede **almeno 3 giocatori umani** (fino a 15).
- Il browser ricorda la tua sessione in `localStorage`, quindi due schede dello stesso browser
  contano come **lo stesso giocatore**. Per provare da solo, usa browser diversi o finestre in
  incognito.
- Altri dispositivi sulla tua rete possono entrare da `http://<IP-del-tuo-computer>:8000` (su
  Windows trovi l'IP con `ipconfig`; se Windows lo chiede, consenti a Deno di passare dal firewall).

## Problemi?

| Problema | Soluzione |
| -------- | --------- |
| `deno` non è riconosciuto | apri un nuovo terminale dopo aver installato Deno |
| `AddrInUse` / porta già in uso | qualcos'altro usa la porta 8000: cambia `PORT` in `.env` o chiudi l'altro programma |
| `[env] no .env file found` | non hai creato `.env` (passo 4), oppure non sei nella cartella del progetto |
| I giocatori AI non parlano | controlla le chiavi in `.env` e che il tuo account del provider abbia credito |
| Errori di permessi | avvia sempre con `deno task start` / `deno task dev`: passano i flag `--allow-*` giusti |

## Facoltativo: Docker

```powershell
docker build -t mafia .
docker run --env-file .env -e KV_PATH=/data/kv.sqlite3 -p 8000:8000 -v mafia-data:/data mafia
```

---

<sub>🤖 README scritto da Claude con [Claude Code](https://claude.com/claude-code).</sub>
