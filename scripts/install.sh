#!/usr/bin/env bash
# install.sh - Instala o OpenCode ECC no Linux/macOS

set -euo pipefail

PROFILE="${1:-full}"
TARGET_DIR="${2:-$HOME/.config/opencode}"

echo "=== OpenCode ECC Installer (Linux/macOS) ==="
echo "Perfil: $PROFILE"
echo "Destino: $TARGET_DIR"
echo ""

# Verifica se o OpenCode está instalado
if ! command -v opencode &>/dev/null; then
  echo "Aviso: OpenCode CLI não encontrado no PATH. Instale em https://opencode.ai antes de continuar." >&2
fi

# Cria o diretório de destino
mkdir -p "$TARGET_DIR"

# Caminho da fonte (pasta .opencode ao lado deste script)
SCRIPT_DIR="$(cd "$(dirname "${BASH_SOURCE[0]}")" && pwd)"
SOURCE_DIR="$(cd "$SCRIPT_DIR/.." && pwd)/.opencode"
DEST_DIR="$TARGET_DIR/.opencode"

# Remove instalação anterior, se existir
if [[ -d "$DEST_DIR" ]]; then
  rm -rf "$DEST_DIR"
fi

# Copia a pasta .opencode
cp -r "$SOURCE_DIR" "$DEST_DIR"
echo "Arquivos copiados para: $DEST_DIR"

# Verifica opencode.json
CONFIG="$DEST_DIR/opencode.json"
if [[ -f "$CONFIG" ]]; then
  echo "Configuração carregada: $CONFIG"
else
  echo "Aviso: opencode.json não encontrado. Verifique a instalação." >&2
fi

echo ""
echo "=== Instalação concluída ==="
echo "Reinicie o OpenCode (ou Ctrl+R no TUI) para carregar o plugin."
echo "Teste: /plan "qualquer coisa""
