# Install.ps1 - Instala o OpenCode ECC no Windows (PowerShell)

param(
  [string]$Profile = "full",
  [string]$TargetDir = "$env:USERPROFILE\.config\opencode"
)

Write-Host "=== OpenCode ECC Installer (Windows) ===" -ForegroundColor Cyan
Write-Host "Perfil: $Profile"
Write-Host "Destino: $TargetDir"
Write-Host ""

# Verifica se o OpenCode está instalado
$opencode = Get-Command opencode -ErrorAction SilentlyContinue
if (-not $opencode) {
  Write-Warning "OpenCode CLI não encontrado no PATH. Instale em https://opencode.ai antes de continuar."
}

# Cria o diretório de destino
if (-not (Test-Path $TargetDir)) {
  New-Item -ItemType Directory -Path $TargetDir -Force | Out-Null
  Write-Host "Diretório criado: $TargetDir" -ForegroundColor Green
}

# Copia a pasta .opencode para o destino
$source = Join-Path -Path $PSScriptRoot -ChildPath "..\.opencode"
$dest = Join-Path -Path $TargetDir -ChildPath ".opencode"

if (Test-Path $dest) {
  Remove-Item -Path $dest -Recurse -Force
}

Copy-Item -Path $source -Destination $dest -Recurse -Force
Write-Host "Arquivos copiados para: $dest" -ForegroundColor Green

# Verifica opencode.json
$config = Join-Path -Path $dest -ChildPath "opencode.json"
if (Test-Path $config) {
  Write-Host "Configuração carregada: $config" -ForegroundColor Green
} else {
  Write-Warning "opencode.json não encontrado. Verifique a instalação."
}

Write-Host ""
Write-Host "=== Instalação concluída ===" -ForegroundColor Cyan
Write-Host "Reinicie o OpenCode (ou Ctrl+R no TUI) para carregar o plugin."
Write-Host "Teste: /plan "qualquer coisa""
