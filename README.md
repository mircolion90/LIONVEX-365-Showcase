<p align="center"><img src="docs/img/banner.png" alt="LIONVEX 365, di Mirco Morelli" width="100%"></p>

<p align="center">
  <b>Italiano</b> · <a href="README.en.md">English</a><br>
  <a href="https://mircolion90.github.io/LIONVEX-365-Showcase/it/">Manuale online</a> ·
  <a href="https://mircolion90.github.io/LIONVEX-365-Showcase/it/video.html">Video</a> ·
  <a href="#galleria-3d">Galleria 3D</a> ·
  <a href="#assistenza-e-segnalazioni">Assistenza</a>
</p>

LIONVEX 365 è un programma per Windows che fa due cose. Ricostruisce in tre dimensioni il computer su cui gira, con i componenti che trova davvero e i valori letti in quel momento. E raccoglie in una sola finestra gli strumenti che di solito stanno sparsi: diagnosi, pulizia, backup, ripristino, driver, rete, privacy.

Lo ha ideato e lo sviluppa **Mirco Morelli**. La versione attuale è la **5.9.0 Beta**, la prima pubblica.

> [!IMPORTANT]
> Questo repository serve a presentare il programma: contiene immagini, video e documentazione. **Il codice sorgente è privato.**
>
> **[Scarica la Beta gratuita](https://lionvex365.pages.dev/it/download/)** oppure vai alle [Release](https://github.com/mircolion90/LIONVEX-365-Showcase/releases). È completa e ancora in prova: può contenere errori. L'installer non ha una firma Authenticode, quindi Windows mostra un avviso: prima di aprirlo confronta l'impronta SHA-256.

[![Guarda il video di presentazione](docs/img/copertina-video.jpg)](https://mircolion90.github.io/LIONVEX-365-Showcase/it/video.html)

Dura due minuti e mezzo, con voce italiana e sottotitoli in italiano e in inglese. Nella [stessa pagina](https://mircolion90.github.io/LIONVEX-365-Showcase/it/video.html) c'è anche il trailer di 30 secondi, orizzontale e verticale.

## Indice

[Digital Twin](#digital-twin) · [Gli altri moduli 3D](#gli-altri-moduli-3d) · [Il resto del programma](#il-resto-del-programma) · [Galleria 3D](#galleria-3d) · [PC Passport](#pc-passport) · [Requisiti](#requisiti-di-sistema) · [Tecnologie](#tecnologie) · [Lingue](#lingue) · [Sicurezza e privacy](#sicurezza-e-privacy) · [Compatibilità](#compatibilità-hardware) · [Limiti](#limiti-attuali) · [Roadmap](#roadmap) · [Domande frequenti](#domande-frequenti) · [Assistenza](#assistenza-e-segnalazioni) · [Copyright](#copyright-e-contatti)

## Digital Twin

<p align="center"><img src="docs/img/gif/digital-twin.gif" width="600" alt="Il computer si apre, si scompone nei suoi pezzi e si rimonta"></p>

Il modello non è un'immagine preparata: si monta all'avvio, leggendo da Windows processore, scheda madre, memoria, dischi, scheda grafica e tipo di case. Lo si ruota, lo si apre, lo si scompone. Un clic su un pezzo lo isola e mostra i suoi valori.

Accanto a ogni valore c'è un segno che dice da dove viene: **misurato**, **stimato** o **illustrativo**. Se Windows non fornisce un dato, il programma scrive «Non disponibile».

| Modalità | Che cosa mostra |
|---|---|
| **Hardware Lab** | Uso di processore, core, memoria, dischi e rete, direttamente sui pezzi |
| **Power Flow** | Il percorso dell'energia e i watt di processore e grafica; memoria e alcuni dischi sono stimati dalle schede tecniche |
| **Data Flow** | I dati letti, scritti, ricevuti e inviati, mentre si muovono |
| **AirFlow** | Il percorso dell'aria nel case. Il percorso è illustrativo, il calore da portare via è misurato |
| **Thermal Vision** | Quanto calore produce ogni pezzo. Il grigio vuol dire «sconosciuto», non «freddo» |
| **Cyber Radar** | Le connessioni aperte e i programmi che le usano. Un pulsante nasconde gli indirizzi |
| **Disk Vision** | Lo spazio occupato, cartella per cartella |
| **Boot Replay** | L'ultimo avvio di Windows, rivisto con i tempi del registro di sistema |
| **Time Machine** | Lo stato del PC negli ultimi quattordici giorni, per i periodi in cui il modulo era aperto |
| **Ventole** | I giri e, sui PC compatibili, il comando: quattro velocità più quella automatica |

| | |
|---|---|
| ![Power Flow](docs/img/gif/power-flow.gif) | ![Cyber Radar](docs/img/gif/cyber-radar.gif) |
| **Power Flow** · letture del PC usato per le riprese | **Cyber Radar** · connessioni d'esempio |
| ![Thermal Vision](docs/img/gif/thermal-vision.gif) | ![Ventola in movimento](docs/img/gif/ventole.gif) |
| **Thermal Vision** | **Ventole** · giri simulati, modalità dimostrativa |

### Le ventole, senza equivoci

Leggere e comandare una ventola richiede un driver. LIONVEX 365 usa [PawnIO](https://github.com/namazso/PawnIO), che è **facoltativo**, non è incluso nell'installer e si aggiunge solo su richiesta dalla pagina «Ventole». Il comando compare soltanto se il computer espone giri, controllo e temperatura, e solo dopo una verifica guidata della singola ventola. Non si scende mai sotto il 30% e, se il programma si ferma, la ventola torna al firmware.

Dove manca una di queste condizioni i tasti muovono solo il modello, e sullo schermo c'è scritto **DIMOSTRAZIONE**. Il programma non riproduce rumori finti dalle casse.

## Gli altri moduli 3D

| Modulo | A che cosa serve |
|---|---|
| **Upgrade Simulator** | Prova un pezzo nuovo dentro il modello e dice se è compatibile, che cosa resta da verificare e quale componente farebbe da freno |
| **Energy Center** | Consumo e costo con la propria tariffa. Misurato e stimato restano sempre distinti |
| **Network Twin** | La rete di casa in 3D: dispositivi, traffico, apparecchi mai visti prima, diagnosi della connessione |
| **AI Doctor** | Cerca nel registro di Windows ciò che non va e mostra le prove. Le cause sono presentate come ipotesi. Funziona con regole locali, senza Internet |
| **Predict** | Segue l'usura dei dischi e propone la manutenzione. Non annuncia la data di un guasto |
| **Black Box** | Registra il carico del PC, solo dopo che l'utente l'ha accesa, e ricostruisce i minuti prima di un blocco. Non registra tasti, schermate, titoli di finestre o nomi di file |
| **Gaming Lab** | Fotogrammi al secondo misurati durante la partita, tempi peggiori, confronto fra due sessioni |
| **PC Passport** | Il libretto del computer, in PDF |

| | |
|---|---|
| ![Upgrade Simulator](docs/img/it/upgrade-scelta.webp) | ![Energy Center](docs/img/it/energia-adesso.webp) |
| **Upgrade Simulator** | **Energy Center** · letture del PC usato per le riprese |
| ![Network Twin](docs/img/it/rete-mappa.webp) | ![AI Doctor](docs/img/it/doctor.webp) |
| **Network Twin** · rete d'esempio | **AI Doctor** · eventi d'esempio |
| ![Predict](docs/img/it/predict.webp) | ![Gaming Lab](docs/img/it/gaming-partita.webp) |
| **Predict** · contatori d'esempio | **Gaming Lab** · partita d'esempio |

## Il resto del programma

![Dashboard di LIONVEX 365](docs/img/it/programma-dashboard.webp)

Sotto i moduli 3D c'è il programma da cui LIONVEX 365 è nato. Le pagine sono 62 in tutto. Con la visualizzazione **Semplice** il menu mostra solo quelle di uso comune, con **Esperto** compaiono le altre; la ricerca (`Ctrl+K`) le trova tutte.

<details open>
<summary><b>Tutte le funzioni, gruppo per gruppo</b></summary>

| Gruppo | Funzioni |
|---|---|
| **Panoramica** | Dashboard con voto spiegato punto per punto, uso delle risorse, stato delle protezioni, cose da risolvere in ordine di importanza |
| **Prestazioni** | Smart Optimize (analizza, propone, applica solo ciò che si sceglie, poi misura di nuovo) · Memoria RAM · Prestazioni e piani energetici · Live Monitor · Power Monitor · Gaming Center |
| **Pulizia e spazio** | Pulizia disco con anteprima · Spazio su disco, file grandi e duplicati · Sensore memoria · Advanced Uninstaller, con ricerca dei residui e quarantena · Advanced Cleaner |
| **Diagnosi** | Diagnosi di Windows · Lion Doctor · Prevenzione · cronologia degli arresti · Hardware Live · Troubleshooter su venti aree · Driver Doctor · System Manager · Network Monitor · Network Optimizer · Strumenti · Report HTML e TXT |
| **Sicurezza e ripristino** | Backup firmati · Restore Center · Undo Center · Safe Repair · Safe Queue · Emergency Center, con nove guide passo per passo · Lion Guardian · System History · PC Timeline · Privacy Center · Defender Shield · Integrità e registro |
| **Sistema** | Theme Studio · Sound Studio · Personalizzazione · Lingua · Rete e modalità offline · Aggiornamenti da file firmati · Update Catalog · Upgrade Advisor · Compatibility Center · VPN Center · Lion Weather · Linux Advisor e Linux Guide · USB Rescue · USB Creator |

</details>

Alcune funzioni sono parziali o ancora spente: sono elencate fra i [limiti attuali](#limiti-attuali).

| | |
|---|---|
| ![Smart Optimize](docs/img/it/programma-optimize.webp) | ![Emergency Center](docs/img/it/programma-emergenza.webp) |
| **Smart Optimize** · nulla è già selezionato | **Emergency Center** · guide per tornare a un PC che funziona |

## Galleria 3D

Scene riprese dal programma, senza ritocchi. Ogni superficie è disegnata dal codice: nel progetto non ci sono fotografie né immagini prese da altri produttori.

| | | |
|---|---|---|
| ![PC scomposto](docs/img/galleria/pc-esploso.webp) | ![Interno](docs/img/galleria/pc-aperto.webp) | ![Struttura trasparente](docs/img/galleria/pc-trasparente.webp) |
| ![Processore](docs/img/galleria/pezzo-cpu.webp) | ![Interno del processore](docs/img/galleria/pezzo-core.webp) | ![Scheda madre](docs/img/galleria/pezzo-board.webp) |
| ![Memoria](docs/img/galleria/pezzo-ram0.webp) | ![Dissipatore](docs/img/galleria/pezzo-cooler.webp) | ![Alimentatore](docs/img/galleria/pezzo-psu.webp) |

**Configurazioni d'esempio.** Il motore monta ogni computer con i suoi pezzi. Queste sono simulate e usate nei collaudi: non sono PC provati dal vero.

| | | |
|---|---|---|
| ![Torre con raffreddamento a liquido](docs/img/galleria/esempio-liquido.webp) | ![Postazione con due schede grafiche](docs/img/galleria/esempio-workstation.webp) | ![Portatile da gioco](docs/img/galleria/esempio-gaming.webp) |
| Torre con raffreddamento a liquido | Postazione con due schede grafiche | Portatile da gioco |

## PC Passport

Otto pagine A4 con la carta d'identità del computer: componenti, collegamenti, consumi, stato di salute, aggiornamenti possibili e manutenzione. Si esporta in PDF in 17 lingue. I numeri di serie non vengono letti.

![Pagine del libretto PC Passport](docs/img/passport.webp)

## Requisiti di sistema

| | |
|---|---|
| **Sistema** | Windows 10 dalla versione 1809 oppure Windows 11, a 64 bit (x64) |
| **Runtime** | Microsoft .NET Desktop Runtime 10. È dentro l'installer e viene aggiunto solo se manca |
| **Memoria** | 8 GB consigliati per i moduli 3D |
| **Grafica** | Basta una scheda integrata con DirectX. Il programma sceglie da solo la qualità e la abbassa se le immagini restano indietro |
| **Permessi** | L'installazione chiede l'amministratore. L'uso quotidiano no: Windows lo chiede solo per le operazioni che lo richiedono |
| **Internet** | Non serve |

## Tecnologie

- **C# e .NET 10.** Finestra principale in Windows Forms, moduli 3D in WPF.
- **Motore 3D proprio,** senza Unity, Unreal o librerie grafiche esterne: geometrie in millimetri, superfici disegnate dal codice, ombre, etichette che non si coprono.
- **PowerShell** per il motore diagnostico, avviato senza il profilo personale e limitato a un catalogo chiuso di comandi.
- **Un processo per modulo.** Un modulo 3D parte quando si apre la sua pagina e termina quando la si lascia. Se si blocca, il resto del programma continua.
- **Firme.** Motore e pacchetti di aggiornamento sono firmati con ECDSA P-256 e controllati prima dell'uso.
- **Componenti di terzi:** LibreHardwareMonitorLib, DiskInfoToolkit, BlackSharp.Core e RAMSPDToolkit-NDD (MPL-2.0), HidSharp (Apache-2.0), moduli PawnIO (LGPL-2.1), .NET (MIT), Inno Setup per l'installazione.

## Lingue

Interfaccia e PC Passport sono disponibili in 17 lingue, scelte dal programma e senza scaricare nulla: italiano, inglese, spagnolo, francese, tedesco, portoghese (Portogallo e Brasile), polacco, rumeno, olandese, turco, ucraino, russo, giapponese, cinese semplificato, coreano e arabo, con la scrittura da destra a sinistra.

L'italiano è la lingua originale. Le altre traduzioni sono **preliminari** e non sono ancora state riviste da madrelingua: chi trova un errore può [segnalarlo](../../issues/new/choose). Schede di aiuto e guida a Linux sono in italiano e in inglese.

## Sicurezza e privacy

- **Nessuna telemetria.** Il programma non raccoglie dati d'uso, non ha server propri e non chiede account.
- **Offline alla prima apertura.** Le funzioni che usano la rete (meteo, VPN, ricerca dei driver, misure della connessione) restano spente finché non si danno il consenso e la connessione. Prima di ogni consenso si legge a chi vanno i dati. Un registro locale elenca le richieste.
- **Nessuna modifica automatica.** Ogni intervento mostra prima che cosa cambierà. Dove Windows lo permette si può annullare, con backup firmati e punti di ripristino.
- **Le protezioni di Windows restano come sono.** L'installazione non tocca Defender, firewall o servizi. LIONVEX 365 non è un antivirus e non ne sostituisce uno.
- **I dati restano sul PC,** nella cartella dell'utente, e si possono eliminare durante la disinstallazione.

Per segnalare un problema di sicurezza: [SECURITY.md](SECURITY.md).

## Compatibilità hardware

Digital Twin riconosce processori Intel e AMD, grafica NVIDIA, AMD e Intel, memorie da DDR a DDR5, dischi SATA e NVMe, torri, mini PC, portatili e computer tutto in uno. La fedeltà di ogni pezzo è dichiarata:

| Livello | Significato |
|---|---|
| **Modello esatto** | Ricostruito sui documenti di quel prodotto. Per ora solo pochi componenti, quelli del PC di sviluppo |
| **Rappresentativo** | Tipo, misure e contatti giusti; i dettagli sono tipici |
| **Schema generico** | Il pezzo c'è, ma Windows non dice com'è fatto |

Windows non comunica dissipatori, ventole e alimentatori comuni. Il programma non li inventa: usa uno schema oppure ciò che l'utente indica. Il controllo delle ventole dipende dalla scheda madre; su molti portatili e PC di marca non è possibile.

## Limiti attuali

- **Un solo computer reale provato** fino a oggi, un Lenovo ThinkCentre M72e con Core i5-2400. Altre 14 configurazioni sono state simulate. Windows 10, previsto dai requisiti, non è ancora stato provato dal vero.
- **Sperimentali, provate solo in simulazione:** profilo temporaneo di Gaming Center, installazione dei pacchetti di Update Catalog, limiti di Privacy Center, Smart VPN.
- **Spente:** installazione dei driver da Driver Doctor, applicazione dei profili di Defender Shield, scrittura di USB Creator, riparazioni di USB Rescue. Le pagine analizzano e spiegano, ma non eseguono.
- **VPN gratuita:** usa i server pubblici di VPN Gate, gestiti da volontari che registrano le connessioni. Non serve a restare anonimi.
- **Installer senza firma Authenticode:** Windows SmartScreen mostra un avviso.
- **Traduzioni preliminari** in tutte le lingue tranne l'italiano.
- Nessuna versione per ARM.

I collaudi superati riducono i difetti, non li escludono.

## Roadmap

Nessuna data promessa: una funzione arriva quando è stata provata davvero.

1. Collaudi su altri computer reali, compresi portatili, Windows 10 e schede grafiche dedicate.
2. Completamento delle funzioni sperimentali o spente, una alla volta.
3. Revisione delle traduzioni con madrelingua.
4. Firma digitale dell'installer.
5. Prima versione stabile.

## Domande frequenti

<details><summary><b>Si può già scaricare?</b></summary><br>Sì, è una Beta gratuita: dalla <a href="https://lionvex365.pages.dev/it/download/">pagina Download</a> o dalle <a href="https://github.com/mircolion90/LIONVEX-365-Showcase/releases">Release</a> di questo repository. Un installer trovato altrove non viene dall'autore: non aprirlo.</details>

<details><summary><b>È open source?</b></summary><br>No. Il codice è privato e tutti i diritti sono riservati. Questo repository contiene solo la presentazione.</details>

<details><summary><b>Quanto costerà?</b></summary><br>La Beta è gratuita, per intero e senza scadenza. Per il futuro sono previste più edizioni: contenuti e prezzi non sono decisi.</details>

<details><summary><b>Le immagini e i video sono veri?</b></summary><br>Sì. Le riprese sono della versione 5.8.0, registrate un fotogramma alla volta per avere un movimento regolare anche su un processore del 2011. Dove servivano dati che non è giusto mostrare, come connessioni, rete di casa o cronologia dei problemi, sono stati usati dati d'esempio, indicati nelle didascalie. La velocità dal vivo dipende dal computer.</details>

<details><summary><b>Il modello 3D sarà identico al mio PC?</b></summary><br>Non sempre. I componenti sono i suoi; l'aspetto è spesso rappresentativo, e il programma indica quanto è fedele ogni pezzo.</details>

<details><summary><b>Perché vedo «Non disponibile»?</b></summary><br>Perché quel computer non fornisce il dato. Il programma preferisce scriverlo che mettere un numero plausibile.</details>

<details><summary><b>Posso comandare le ventole del mio PC?</b></summary><br>Solo se la scheda madre lo permette e solo con il driver facoltativo PawnIO. La pagina «Ventole» dice che cosa ha trovato.</details>

<details><summary><b>Rende il PC più veloce?</b></summary><br>Dipende da che cosa lo rallenta. Smart Optimize misura prima e dopo; se non c'è nulla da migliorare, lo dice.</details>

Altre risposte nel [manuale](https://mircolion90.github.io/LIONVEX-365-Showcase/it/domande.html).

## Assistenza e segnalazioni

| Per | Dove |
|---|---|
| Imparare a usare il programma | [Manuale online](https://mircolion90.github.io/LIONVEX-365-Showcase/it/), anche da telefono |
| Segnalare un difetto, un'incompatibilità, un problema grafico o un errore di traduzione | [Apri una segnalazione](../../issues/new/choose) |
| Proporre una funzione | [Apri una segnalazione](../../issues/new/choose), modulo «Suggerimento» |
| Tutto il resto | [mircomorelli862@gmail.com](mailto:mircomorelli862@gmail.com) |

> [!WARNING]
> Le segnalazioni sono pubbliche. Non scrivere password, indirizzi, numeri di serie o altri dati personali, e non allegare registri o rapporti senza averli prima letti e ripuliti.

Che cosa aspettarsi: [SUPPORT.md](SUPPORT.md).

## Copyright e contatti

**LIONVEX 365** · © 2026 **Mirco Morelli**. Tutti i diritti riservati. Condizioni complete in [COPYRIGHT.md](COPYRIGHT.md).

Autore: **Mirco Morelli** · Email: [mircomorelli862@gmail.com](mailto:mircomorelli862@gmail.com)

Intel, AMD, NVIDIA, Lenovo, Kingston, EMTEC, Windows e gli altri nomi citati appartengono ai rispettivi proprietari. Compaiono solo per identificare l'hardware e il software riconosciuti: nessuno di loro ha rapporti con questo progetto.
