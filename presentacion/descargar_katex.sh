#!/usr/bin/env bash
# Descarga KaTeX a presentacion/vendor/katex para usar la presentación SIN internet.
# Uso (desde la carpeta presentacion/):  bash descargar_katex.sh
set -euo pipefail
cd "$(dirname "$0")"
V="0.16.11"
TMP="$(mktemp -d)"
curl -fsSL "https://registry.npmjs.org/katex/-/katex-${V}.tgz" -o "$TMP/katex.tgz"
tar -xzf "$TMP/katex.tgz" -C "$TMP"
rm -rf vendor/katex
mkdir -p vendor
cp -r "$TMP/package/dist" vendor/katex
rm -rf "$TMP"
echo "Listo: KaTeX ${V} copiado en vendor/katex"
