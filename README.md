# PluriView for Linux

[![Release](https://img.shields.io/github/v/release/MrAurevo/PluriView-Linux?style=flat-square)](https://github.com/MrAurevo/PluriView-Linux/releases/latest)
[![License: GPL-3.0-or-later](https://img.shields.io/badge/license-GPL--3.0--or--later-blue?style=flat-square)](LICENSE)
[![Platform: Linux (Flatpak)](https://img.shields.io/badge/platform-Linux%20(Flatpak)-555?style=flat-square)](#install-on-linux-flatpak)

The Linux edition of **PluriView**, a Mr-Aurevo-X "View" app: a local news reader with a neutral read and visible sources. It reads public feeds, groups articles about the same story, and shows whether a story was cross-checked by at least two distinct outlets. It does not write, summarise or rank the news, and it gives no investment advice.

This repository holds the Linux code and its releases: the app (`apps/pluriview`), the shared ViewKit core it needs (`packages/core`, `crates/viewkit-platform`) and the Flatpak packaging. The source of all three View apps, with Windows and Android, is [MrAurevo/ViewKit](https://github.com/MrAurevo/ViewKit).

![PluriView: journal page](docs/screenshots/pluriview.png)

*Journal page. Example screenshot: public headlines from the day it was taken, no personal data.*

## Features

A local news reader for Belgium, France, Luxembourg, the European Union and the rest of the world.

- **Journal**: a front page that mixes everything, then five desks: Belgium, France, Luxembourg, Europe (EU institutions and legislation only) and World. A story published by two distinct domains within 72 hours is marked *cross-checked*; otherwise it carries a *single source* badge.
- **Markets**: quotes from free sources that need no key: stock indices (BEL 20, AEX, CAC 40, DAX, Euro Stoxx 50, S&P 500), gold and Brent (Yahoo Finance), EUR/USD, EUR/GBP and EUR/CHF reference rates and ECB key rates (European Central Bank). No crypto: that is CryptoView's job. The Yahoo Finance quotes come from an unofficial, undocumented endpoint that Yahoo does not offer to third parties; it may change or be blocked at any time.
- **More**: Following, Glossary (politics, law, economics), Charter (method, sources and rights), Settings.

Articles stay in their original language (French, Dutch, German, Luxembourgish, English); translation only happens on request and is labelled as machine translation. Interface in French, English and Dutch. The curated sources are listed in [`apps/pluriview/docs/sources.md`](apps/pluriview/docs/sources.md).

## Install on Linux (Flatpak)

Flatpak is the only Linux format (app ID `org.mraurevox.PluriView`, GNOME 51 runtime). Download `org.mraurevox.PluriView-<version>.flatpak` from the [latest release](https://github.com/MrAurevo/PluriView-Linux/releases/latest), check its SHA-256 against the release notes, and install it:

```bash
sha256sum org.mraurevox.PluriView-2.2.2.flatpak
flatpak install --user org.mraurevox.PluriView-2.2.2.flatpak
flatpak run org.mraurevox.PluriView
```

Flatpak fetches the GNOME 51 runtime from Flathub if it is missing. To update, install the newer bundle the same way (`flatpak install --user --reinstall <file>`). Uninstall, data included: `flatpak uninstall --delete-data org.mraurevox.PluriView`.

The sandbox only gets what the app needs: network, Wayland/X11 and GPU access, and `~/.config/Mr-Aurevo-X` for the settings shared by the Mr-Aurevo-X apps. Data and caches stay in `~/.var/app/org.mraurevox.PluriView/`.

The in-app version check is off by default. When you turn it on, it reads the latest release of this repository and only shows a link; nothing is downloaded or installed by itself.

## Build from source

Prerequisites: Node.js 22, Rust stable 1.92 or newer, and the WebKitGTK 4.1 development packages (Arch/CachyOS: `webkit2gtk-4.1`; Debian/Ubuntu: `libwebkit2gtk-4.1-dev libgtk-3-dev libsoup-3.0-dev librsvg2-dev`).

```bash
npm ci
npm run check                      # types, lint and tests
cargo test --manifest-path crates/viewkit-platform/Cargo.toml
cargo test --locked --manifest-path apps/pluriview/src-tauri/Cargo.toml
apps/pluriview/LANCER.sh                 # development window (tauri dev)
```

Flatpak bundle (needs `flatpak-builder`; the GNOME 51 runtime and the SDK extensions come from Flathub):

```bash
packaging/build-flatpak.sh pluriview --install
```

The bundle lands in `dist/flatpak/`.

## Privacy

No account, no telemetry, no Mr-Aurevo-X server. Every request goes straight from your computer to a public feed or data provider, which sees your IP address. [`apps/pluriview/PRIVACY.md`](apps/pluriview/PRIVACY.md) lists every host the app contacts, what stays on your computer and how to delete it all. Terms of use: [`apps/pluriview/TERMS.md`](apps/pluriview/TERMS.md).

## Support the project

If the app saves you time, you can support the author: https://mraurevo.com/#support. Donations are voluntary and are not a license fee. They do not buy support, updates or any right; see [TERMS.md](apps/pluriview/TERMS.md).

## Security

Please report vulnerabilities privately: see [SECURITY.md](SECURITY.md).

## Contributing

Issues are welcome (bugs, ideas). Pull requests are not accepted.

## Disclaimer

> [!IMPORTANT]
> **Provided as is, without warranty of any kind.** You use it at your own risk. To the extent permitted by law, the author is not liable for any damage or loss of data.
>
> **The only official downloads are the [releases of this repository](https://github.com/MrAurevo/PluriView-Linux/releases).** The author is not responsible for copies, modified versions or downloads offered anywhere else.

## License

PluriView is free software under the GNU General Public License, version 3 or later: GPL-3.0-or-later, the same license as ViewKit and the Windows edition. See [LICENSE](LICENSE) (unofficial French summary: [LICENSE.fr.md](LICENSE.fr.md)). See also:
- [NOTICE](NOTICE);
- [THIRD_PARTY_NOTICES.md](apps/pluriview/THIRD_PARTY_NOTICES.md) for third-party components;
- [TRADEMARK.md](TRADEMARK.md) for the name and logo;
- [TERMS.md](apps/pluriview/TERMS.md) for the terms of use.


Copyright © 2026 Mr-Aurevo-X

---

https://mraurevo.com
