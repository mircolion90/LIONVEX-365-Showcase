<p align="center"><img src="docs/img/banner.en.png" alt="LIONVEX 365, by Mirco Morelli" width="100%"></p>

<p align="center">
  <a href="README.md">Italiano</a> · <b>English</b><br>
  <a href="https://mircolion90.github.io/LIONVEX-365-Showcase/en/">Online manual</a> ·
  <a href="https://mircolion90.github.io/LIONVEX-365-Showcase/en/video.html">Video</a> ·
  <a href="#3d-gallery">3D gallery</a> ·
  <a href="#support-and-reports">Support</a>
</p>

LIONVEX 365 is a Windows program that does two things. It rebuilds, in three dimensions, the computer it is running on, using the components it actually finds and the values it reads at that moment. And it brings into one window the tools that are usually scattered around: diagnostics, clean-up, backup, recovery, drivers, network, privacy.

It is designed and developed by **Mirco Morelli**. The current version is **5.9.0 Beta**, the first public one.

> [!IMPORTANT]
> This repository presents the program: it contains images, videos and documentation. **The source code is private.**
>
> **[Download the free Beta](https://lionvex365.pages.dev/en/download/)** or go to the [Releases](https://github.com/mircolion90/LIONVEX-365-Showcase/releases). It is complete and still being tested: it may contain errors. The installer has no Authenticode signature, so Windows shows a warning: compare the SHA-256 checksum before opening it.

[![Watch the presentation video](docs/img/copertina-video.en.jpg)](https://mircolion90.github.io/LIONVEX-365-Showcase/en/video.html)

Two and a half minutes, with Italian narration and subtitles in Italian and English. The [same page](https://mircolion90.github.io/LIONVEX-365-Showcase/en/video.html) also has the 30-second trailer, landscape and vertical.

The video is narrated in Italian, with subtitles in English and Italian.

## Contents

[Digital Twin](#digital-twin) · [The other 3D modules](#the-other-3d-modules) · [The rest of the program](#the-rest-of-the-program) · [3D gallery](#3d-gallery) · [PC Passport](#pc-passport) · [Requirements](#system-requirements) · [Technology](#technology) · [Languages](#languages) · [Security and privacy](#security-and-privacy) · [Compatibility](#hardware-compatibility) · [Limits](#current-limits) · [Roadmap](#roadmap) · [FAQ](#faq) · [Support](#support-and-reports) · [Copyright](#copyright-and-contacts)

## Digital Twin

<p align="center"><img src="docs/img/gif/digital-twin.gif" width="600" alt="The computer opens, comes apart into its components and is put back together"></p>

The model is not a prepared picture: it is assembled at start-up from what Windows reports about the processor, motherboard, memory, drives, graphics card and type of case. You can turn it, open it and take it apart. Clicking a part isolates it and shows its values.

Next to each value a mark says where it comes from: **measured**, **estimated** or **illustrative**. If Windows does not provide a figure, the program says “Not available”.

| Mode | What it shows |
|---|---|
| **Hardware Lab** | Load on processor, cores, memory, drives and network, right on the parts |
| **Power Flow** | The path of the power and the watts used by processor and graphics; memory and some drives are estimated from their data sheets |
| **Data Flow** | Data read, written, received and sent, as it moves |
| **AirFlow** | The path of the air through the case. The path is illustrative, the heat to be removed is measured |
| **Thermal Vision** | How much heat each part produces. Grey means “unknown”, not “cold” |
| **Cyber Radar** | Open connections and the programs using them. One button hides the addresses |
| **Disk Vision** | The space in use, folder by folder |
| **Boot Replay** | The last Windows start-up, replayed with the times from the system log |
| **Time Machine** | The state of the PC over the last fourteen days, for the periods when the module was open |
| **Fans** | The speed and, on compatible PCs, the control: four speeds plus an automatic one |

| | |
|---|---|
| ![Power Flow](docs/img/gif/power-flow.gif) | ![Cyber Radar](docs/img/gif/cyber-radar.gif) |
| **Power Flow** · readings from the PC used for filming | **Cyber Radar** · sample connections |
| ![Thermal Vision](docs/img/gif/thermal-vision.gif) | ![Spinning fan](docs/img/gif/ventole.gif) |
| **Thermal Vision** | **Fans** · simulated speed, demonstration mode |

### Fans, without misunderstandings

Reading and controlling a fan requires a driver. LIONVEX 365 uses [PawnIO](https://github.com/namazso/PawnIO), which is **optional**, is not included in the installer and is added only on request from the “Fans” page. Control is offered only if the computer exposes speed, control and temperature, and only after a guided check of that single fan. It never goes below 30% and, if the program stops, the fan goes back to the firmware.

Where any of these conditions is missing, the keys move only the model, and the screen says **DEMONSTRATION**. The program does not play fake noise through the speakers.

## The other 3D modules

| Module | What it is for |
|---|---|
| **Upgrade Simulator** | Tries a new part inside the model and says whether it is compatible, what still needs checking and which component would hold it back |
| **Energy Center** | Consumption and cost at your own rate. Measured and estimated are always kept apart |
| **Network Twin** | The home network in 3D: devices, traffic, devices never seen before, connection diagnostics |
| **AI Doctor** | Looks through the Windows log for what is wrong and shows the evidence. Causes are presented as hypotheses. It works with local rules, without the Internet |
| **Predict** | Follows drive wear and suggests maintenance. It does not announce the date of a failure |
| **Black Box** | Records the load on the PC, only after the user has switched it on, and reconstructs the minutes before a freeze. It does not record keys, screens, window titles or file names |
| **Gaming Lab** | Frames per second measured while you play, worst times, comparison between two sessions |
| **PC Passport** | The computer's booklet, as a PDF |

| | |
|---|---|
| ![Upgrade Simulator](docs/img/en/upgrade-scelta.webp) | ![Energy Center](docs/img/en/energia-adesso.webp) |
| **Upgrade Simulator** | **Energy Center** · readings from the PC used for filming |
| ![Network Twin](docs/img/en/rete-mappa.webp) | ![AI Doctor](docs/img/en/doctor.webp) |
| **Network Twin** · sample network | **AI Doctor** · sample events |
| ![Predict](docs/img/en/predict.webp) | ![Gaming Lab](docs/img/en/gaming-partita.webp) |
| **Predict** · sample counters | **Gaming Lab** · sample session |

## The rest of the program

![LIONVEX 365 dashboard](docs/img/en/programma-dashboard.webp)

Beneath the 3D modules is the program LIONVEX 365 grew out of. There are 62 pages in all. In **Simple** view the menu shows only the everyday ones, **Expert** adds the others; search (`Ctrl+K`) finds them all.

<details open>
<summary><b>Every feature, group by group</b></summary>

| Group | Features |
|---|---|
| **Overview** | Dashboard with a score explained point by point, resource use, protection status, things to fix in order of importance |
| **Performance** | Smart Optimize (analyses, proposes, applies only what you choose, then measures again) · RAM · Performance and power plans · Live Monitor · Power Monitor · Gaming Center |
| **Clean-up and space** | Disk clean-up with preview · Disk space, large files and duplicates · Storage Sense · Advanced Uninstaller, with leftover search and quarantine · Advanced Cleaner |
| **Diagnostics** | Windows diagnostics · Lion Doctor · Prevention · shutdown history · Hardware Live · Troubleshooter over twenty areas · Driver Doctor · System Manager · Network Monitor · Network Optimizer · Tools · HTML and TXT reports |
| **Security and recovery** | Signed backups · Restore Center · Undo Center · Safe Repair · Safe Queue · Emergency Center, with nine step-by-step guides · Lion Guardian · System History · PC Timeline · Privacy Center · Defender Shield · Integrity and log |
| **System** | Theme Studio · Sound Studio · Personalisation · Language · Network and offline mode · Updates from signed files · Update Catalog · Upgrade Advisor · Compatibility Center · VPN Center · Lion Weather · Linux Advisor and Linux Guide · USB Rescue · USB Creator |

</details>

Some features are partial or still switched off: they are listed under [current limits](#current-limits).

| | |
|---|---|
| ![Smart Optimize](docs/img/en/programma-optimize.webp) | ![Emergency Center](docs/img/en/programma-emergenza.webp) |
| **Smart Optimize** · nothing is preselected | **Emergency Center** · guides for getting back to a working PC |

## 3D gallery

Scenes taken from the program, not retouched. Every surface is drawn by the code: the project contains no photographs and no images taken from other manufacturers.

| | | |
|---|---|---|
| ![Exploded PC](docs/img/galleria/pc-esploso.webp) | ![Inside](docs/img/galleria/pc-aperto.webp) | ![Transparent structure](docs/img/galleria/pc-trasparente.webp) |
| ![Processor](docs/img/galleria/pezzo-cpu.webp) | ![Inside the processor](docs/img/galleria/pezzo-core.webp) | ![Motherboard](docs/img/galleria/pezzo-board.webp) |
| ![Memory](docs/img/galleria/pezzo-ram0.webp) | ![Cooler](docs/img/galleria/pezzo-cooler.webp) | ![Power supply](docs/img/galleria/pezzo-psu.webp) |

**Sample configurations.** The engine assembles each computer from its own parts. These are simulated and used in testing: they are not PCs that have been tried for real.

| | | |
|---|---|---|
| ![Liquid-cooled tower](docs/img/galleria/esempio-liquido.webp) | ![Workstation with two graphics cards](docs/img/galleria/esempio-workstation.webp) | ![Gaming laptop](docs/img/galleria/esempio-gaming.webp) |
| Liquid-cooled tower | Workstation with two graphics cards | Gaming laptop |

## PC Passport

Eight A4 pages with the computer's identity card: components, connections, consumption, health, possible upgrades and maintenance. It exports to PDF in 17 languages. Serial numbers are not read.

![Pages of the PC Passport booklet](docs/img/passport.en.webp)

## System requirements

| | |
|---|---|
| **System** | Windows 10 version 1809 or later, or Windows 11, 64-bit (x64) |
| **Runtime** | Microsoft .NET Desktop Runtime 10. It is inside the installer and is added only if missing |
| **Memory** | 8 GB recommended for the 3D modules |
| **Graphics** | Integrated graphics with DirectX is enough. The program picks the quality by itself and lowers it if frames fall behind |
| **Permissions** | Installation asks for administrator rights. Daily use does not: Windows asks only for the operations that need them |
| **Internet** | Not needed |

## Technology

- **C# and .NET 10.** Main window in Windows Forms, 3D modules in WPF.
- **Its own 3D engine,** without Unity, Unreal or external graphics libraries: geometry in millimetres, surfaces drawn by code, shadows, labels that do not cover each other.
- **PowerShell** for the diagnostic engine, started without the personal profile and limited to a closed catalogue of commands.
- **One process per module.** A 3D module starts when its page is opened and ends when you leave it. If it freezes, the rest of the program carries on.
- **Signatures.** The engine and the update packages are signed with ECDSA P-256 and checked before use.
- **Third-party components:** LibreHardwareMonitorLib, DiskInfoToolkit, BlackSharp.Core and RAMSPDToolkit-NDD (MPL-2.0), HidSharp (Apache-2.0), PawnIO modules (LGPL-2.1), .NET (MIT), Inno Setup for installation.

## Languages

The interface and PC Passport are available in 17 languages, chosen inside the program with nothing to download: Italian, English, Spanish, French, German, Portuguese (Portugal and Brazil), Polish, Romanian, Dutch, Turkish, Ukrainian, Russian, Japanese, Simplified Chinese, Korean and Arabic, with right-to-left writing.

Italian is the original language. The other translations are **preliminary** and have not yet been reviewed by native speakers: if you find a mistake you can [report it](../../issues/new/choose). Help cards and the Linux guide are in Italian and English.

## Security and privacy

- **No telemetry.** The program collects no usage data, has no servers of its own and asks for no account.
- **Offline when first opened.** Features that use the network (weather, VPN, driver search, connection measurements) stay off until you give consent and a connection. Before each consent you can read who receives the data. A local log lists the requests.
- **No automatic changes.** Every action first shows what will change. Where Windows allows it, it can be undone, with signed backups and restore points.
- **Windows protections stay as they are.** Installation does not touch Defender, the firewall or services. LIONVEX 365 is not an antivirus and does not replace one.
- **Data stays on the PC,** in the user's folder, and can be removed during uninstallation.

To report a security problem: [SECURITY.md](SECURITY.md).

## Hardware compatibility

Digital Twin recognises Intel and AMD processors, NVIDIA, AMD and Intel graphics, memory from DDR to DDR5, SATA and NVMe drives, towers, mini PCs, laptops and all-in-one computers. The accuracy of each part is stated:

| Level | Meaning |
|---|---|
| **Exact model** | Rebuilt from that product's documents. For now only a few components, those of the development PC |
| **Representative** | Right type, size and contacts; details are typical |
| **Generic outline** | The part is there, but Windows does not say what it looks like |

Windows does not report ordinary coolers, fans and power supplies. The program does not invent them: it uses an outline, or what the user specifies. Fan control depends on the motherboard; on many laptops and brand-name PCs it is not possible.

## Current limits

- **Only one real computer tested** so far, a Lenovo ThinkCentre M72e with a Core i5-2400. Another 14 configurations have been simulated. Windows 10, included in the requirements, has not yet been tested for real.
- **Experimental, tested only in simulation:** the temporary profile in Gaming Center, package installation in Update Catalog, Privacy Center limits, Smart VPN.
- **Switched off:** driver installation from Driver Doctor, applying Defender Shield profiles, writing with USB Creator, repairs in USB Rescue. The pages analyse and explain, but do not act.
- **Free VPN:** it uses the public VPN Gate servers, run by volunteers who log connections. It does not make you anonymous.
- **Installer without an Authenticode signature:** Windows SmartScreen shows a warning.
- **Preliminary translations** in every language except Italian.
- No ARM version.

Passing tests reduces defects; it does not rule them out.

## Roadmap

No promised dates: a feature arrives when it has really been tested.

1. Testing on other real computers, including laptops, Windows 10 and dedicated graphics cards.
2. Completing the experimental or switched-off features, one at a time.
3. Reviewing the translations with native speakers.
4. Digital signature of the installer.
5. First stable version.

## FAQ

<details><summary><b>Can I download it already?</b></summary><br>Yes, it is a free Beta: from the <a href="https://lionvex365.pages.dev/en/download/">Download page</a> or from the <a href="https://github.com/mircolion90/LIONVEX-365-Showcase/releases">Releases</a> of this repository. An installer found elsewhere does not come from the author: do not open it.</details>

<details><summary><b>Is it open source?</b></summary><br>No. The code is private and all rights are reserved. This repository contains only the presentation.</details>

<details><summary><b>How much will it cost?</b></summary><br>The Beta is free, in full and with no expiry. More editions are planned for the future: contents and prices are not decided.</details>

<details><summary><b>Are the pictures and videos real?</b></summary><br>Yes. The footage is of version 5.8.0, recorded one frame at a time to get smooth motion even on a 2011 processor. Where the data should not be shown, such as connections, the home network or the history of problems, sample data was used and the captions say so. Live speed depends on the computer.</details>

<details><summary><b>Will the 3D model be identical to my PC?</b></summary><br>Not always. The components are yours; their appearance is often representative, and the program says how accurate each part is.</details>

<details><summary><b>Why do I see “Not available”?</b></summary><br>Because that computer does not provide the figure. The program would rather say so than show a plausible number.</details>

<details><summary><b>Can I control my PC's fans?</b></summary><br>Only if the motherboard allows it, and only with the optional PawnIO driver. The “Fans” page says what it found.</details>

<details><summary><b>Does it make the PC faster?</b></summary><br>That depends on what is slowing it down. Smart Optimize measures before and after; if there is nothing to improve, it says so.</details>

More answers in the [manual](https://mircolion90.github.io/LIONVEX-365-Showcase/en/faq.html).

## Support and reports

| For | Where |
|---|---|
| Learning to use the program | [Online manual](https://mircolion90.github.io/LIONVEX-365-Showcase/en/), also on a phone |
| Reporting a bug, an incompatibility, a graphics problem or a translation error | [Open an issue](../../issues/new/choose) |
| Suggesting a feature | [Open an issue](../../issues/new/choose), “Feature suggestion” form |
| Anything else | [mircomorelli862@gmail.com](mailto:mircomorelli862@gmail.com) |

> [!WARNING]
> Issues are public. Do not write passwords, addresses, serial numbers or other personal data, and do not attach logs or reports without reading and cleaning them first.

What to expect: [SUPPORT.md](SUPPORT.md).

## Copyright and contacts

**LIONVEX 365** · © 2026 **Mirco Morelli**. All rights reserved. Full terms in [COPYRIGHT.md](COPYRIGHT.md).

Author: **Mirco Morelli** · Email: [mircomorelli862@gmail.com](mailto:mircomorelli862@gmail.com)

Intel, AMD, NVIDIA, Lenovo, Kingston, EMTEC, Windows and the other names mentioned belong to their respective owners. They appear only to identify the hardware and software that the program recognises: none of them is connected with this project.
