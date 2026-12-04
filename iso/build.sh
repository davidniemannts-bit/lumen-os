#!/usr/bin/env bash
set -euo pipefail

ROOT="$(cd "$(dirname "${BASH_SOURCE[0]}")" && pwd)"
OUT="$ROOT/output"
WORK="$ROOT/work"
mkdir -p "$OUT" "$WORK"

if [[ $EUID -ne 0 ]]; then
  echo "Bitte mit sudo starten: sudo bash iso/build.sh" >&2
  exit 1
fi

for cmd in lb xorriso; do
  command -v "$cmd" >/dev/null 2>&1 || {
    echo "Fehlt: $cmd. Installiere zuerst live-build und xorriso." >&2
    exit 1
  }
done

cd "$ROOT"
lb clean --purge || true
lb config \
  --mode ubuntu \
  --distribution resolute \
  --archive-areas "main universe restricted multiverse" \
  --binary-images iso-hybrid \
  --bootloaders grub-efi \
  --debian-installer none \
  --apt-recommends true \
  --apt-options "--yes" \
  --firmware-chroot true \
  --firmware-binary true \
  --iso-application "Lumen OS" \
  --iso-volume "LUMEN_OS" \
  --bootappend-live "boot=live components quiet splash"

lb build

ISO="$(find "$ROOT" -maxdepth 1 -type f -name '*.iso' -print -quit)"
if [[ -z "$ISO" ]]; then
  echo "Build beendet, aber kein ISO gefunden." >&2
  exit 1
fi
install -m 0644 "$ISO" "$OUT/lumen-os-ubuntu.iso"
echo "ISO erstellt: $OUT/lumen-os-ubuntu.iso"
