# Changelog

## 2.2.3

- **Security**: `zbus` updated to 5.19.2 (RUSTSEC-2026-0724). An unusual message from another program on the machine could cut the app off from D-Bus.
- **Linux**: links and the update check now use the `MrAurevo` addresses.

## 2.2.2

- **Linux**: the update check keeps working after the repository moves from `Mr-Aurevo-X` to `MrAurevo`.
- **Linux**: the title bar shows the app name and its version. The author is displayed as Mr-Aurevo.

## 2.2.1

- **Linux**: the task bar (KDE Plasma and others) now attaches the window to the app's icon. The window class (Wayland app ID, X11 WM_CLASS) is now `org.mraurevox.PluriView`, the Flatpak app ID, and the `.desktop` file declares the same `StartupWMClass`. Windows and Android are unchanged.

## 2.2.0

- **Linux**: first Linux edition, in its own repository `Mr-Aurevo-X/PluriView-Linux`. Flatpak on the GNOME 51 runtime, settings and caches in the XDG folders, opt-in version check (off by default) against this repository, opaque window with a square frame, icon in the suite style. Windows and Android are unchanged.

## 2.1.0

- Earlier history: see the Windows repository `Mr-Aurevo-X/PluriView`.
