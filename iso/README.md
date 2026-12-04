# Lumen OS – Ubuntu Live-ISO

Dieses Verzeichnis enthält einen **ISO-Build-Entwurf** für ein Ubuntu-basiertes Lumen-System. Es installiert einen normalen GNOME-Desktop und ergänzt einen Lumen-OS-Startpunkt. WLAN, Bluetooth, Audio, Anzeige und Energieverwaltung werden durch die echten Ubuntu-/GNOME-Systemdienste verwaltet – nicht durch erfundene Browser-Schalter.

## Enthaltene Systemkomponenten

- GNOME Desktop und GNOME Control Center (Systemeinstellungen)
- NetworkManager und GNOME-Netzwerkoberfläche für WLAN und Ethernet
- BlueZ und Blueman für Bluetooth
- PipeWire/WirePlumber für Audio
- Firmware, rfkill und UDisks2
- Firefox ESR als Browser für die Lumen-Weboberfläche

## Lumen starten

Im Anwendungsmenü erscheint **Lumen OS**. Der Starter öffnet `https://lumen-os-pro.base44.app` im Browser. Eine Internetverbindung ist dafür erforderlich. Der GNOME-Desktop und die Systemeinstellungen bleiben unabhängig davon verfügbar.

## ISO bauen

Voraussetzung ist ein Linux-Rechner (Ubuntu empfohlen), Internetzugang und mindestens 25 GB freier Speicherplatz.

```bash
cd iso
sudo bash build.sh
```

Das erzeugte ISO liegt anschließend unter `iso/output/lumen-os-ubuntu.iso`.

> Status: Build-Konfiguration bereitgestellt, aber noch nicht auf echter Hardware oder in einer VM erfolgreich durchgetestet. Vor einer Installation wichtige Daten sichern und zuerst in einer virtuellen Maschine testen. Dieses Projekt ist kein offizielles Ubuntu-Release.
