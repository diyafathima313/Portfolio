# Publish the portfolio to GitHub and trigger GitHub Pages deploy.
# Usage (from the repo root):
#   powershell -ExecutionPolicy Bypass -File .\scripts\publish.ps1
#   powershell -ExecutionPolicy Bypass -File .\scripts\publish.ps1 -Message "Update portfolio"

param(
  [string]$Message = "Publish portfolio"
)

$ErrorActionPreference = "Stop"
Set-Location (Split-Path -Parent $PSScriptRoot)

$remoteUrl = "https://github.com/diyafathima313/Portfolio.git"

if (-not (git rev-parse --is-inside-work-tree 2>$null)) {
  git init
  git branch -M main
}

$origin = git remote get-url origin 2>$null
if (-not $origin) {
  git remote add origin $remoteUrl
} elseif ($origin -ne $remoteUrl) {
  git remote set-url origin $remoteUrl
}

git add -A
$pending = git status --porcelain
if ($pending) {
  git commit -m $Message
}

git branch -M main
git push -u origin main

Write-Host ""
Write-Host "Pushed to $remoteUrl"
Write-Host "GitHub Actions will build and deploy after Pages is enabled."
Write-Host "Live site: https://diyafathima313.github.io/Portfolio/"
Write-Host "Pages settings: https://github.com/diyafathima313/Portfolio/settings/pages"
