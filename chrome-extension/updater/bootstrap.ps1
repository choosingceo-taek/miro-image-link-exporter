# RACK collector - first-time setup of the one-click updater, for an extension folder that has no updater\ yet.
# Paste this one line into PowerShell:
#   irm https://raw.githubusercontent.com/choosingceo-taek/miro-image-link-exporter/main/chrome-extension/updater/bootstrap.ps1 | iex
# What it does:
#   1. Finds the RACK extension folder(s) that Chrome / Edge loaded (from the browser's Preferences files).
#      If none is found it asks for the folder path.
#   2. Puts the updater files into <folder>\updater\ (downloaded from GitHub main, read-only, no token).
#   3. Runs the updater once (newest extension files into the folder) and makes a "RACK update" desktop shortcut.
# It writes only inside the extension folder and the desktop shortcut. Keep this file ASCII only.
$ErrorActionPreference = 'Stop'
$ProgressPreference = 'SilentlyContinue'
[Net.ServicePointManager]::SecurityProtocol = [Net.SecurityProtocolType]::Tls12
try { [Net.WebRequest]::DefaultWebProxy.Credentials = [Net.CredentialCache]::DefaultNetworkCredentials } catch {}
$rackRaw = 'https://raw.githubusercontent.com/choosingceo-taek/miro-image-link-exporter/main/chrome-extension'
$rackHdr = @{ 'User-Agent' = 'rack-updater' }

function Test-RackFolder([string]$dir) {
  $m = Join-Path $dir 'manifest.json'
  if (-not (Test-Path -LiteralPath $m)) { return $false }
  $t = Get-Content -Raw -Encoding UTF8 -LiteralPath $m
  return ($t -match '"name"\s*:\s*"RACK') -and (Test-Path -LiteralPath (Join-Path $dir 'background.js'))
}

Write-Host 'RACK collector - one-click updater setup'
Write-Host ''
$found = New-Object System.Collections.ArrayList
$roots = @((Join-Path $env:LOCALAPPDATA 'Google\Chrome\User Data'), (Join-Path $env:LOCALAPPDATA 'Microsoft\Edge\User Data'))
foreach ($root in $roots) {
  if (-not (Test-Path -LiteralPath $root)) { continue }
  foreach ($prof in Get-ChildItem -LiteralPath $root -Directory -ErrorAction SilentlyContinue) {
    foreach ($pf in @('Secure Preferences', 'Preferences')) {
      $p = Join-Path $prof.FullName $pf
      if (-not (Test-Path -LiteralPath $p)) { continue }
      $txt = ''
      try { $txt = [IO.File]::ReadAllText($p) } catch { continue }
      foreach ($mm in [regex]::Matches($txt, '"path"\s*:\s*"([A-Za-z]:\\\\[^"]+)"')) {
        $dir = $mm.Groups[1].Value -replace '\\\\', '\'
        if ((Test-RackFolder $dir) -and -not ($found -contains $dir)) { [void]$found.Add($dir) }
      }
    }
  }
}
if ($found.Count -eq 0) {
  Write-Host 'Could not find the RACK extension folder automatically.'
  Write-Host 'Open chrome://extensions, find "RACK", and copy the folder shown after "Loaded from" (or "Source").'
  $dir = (Read-Host 'Paste the folder path here and press Enter').Trim().Trim('"')
  if (-not (Test-RackFolder $dir)) { Write-Host "[FAILED] $dir is not the RACK extension folder (no RACK manifest.json there)."; return }
  [void]$found.Add($dir)
}

$ok = 0
foreach ($dir in $found) {
  Write-Host "Extension folder: $dir"
  try {
    $up = Join-Path $dir 'updater'
    New-Item -ItemType Directory -Path $up -Force | Out-Null
    foreach ($f in @('rack-update.ps1', 'update-now.bat', 'install-auto-update.bat', 'uninstall-auto-update.bat', 'files.txt')) {
      Invoke-WebRequest -UseBasicParsing -Headers $rackHdr -Uri ("$rackRaw/updater/$f" + '?t=' + (Get-Random)) -OutFile (Join-Path $up $f)
    }
    $ps1 = Join-Path $up 'rack-update.ps1'
    & powershell.exe -NoProfile -ExecutionPolicy Bypass -File $ps1 -Show
    if ($LASTEXITCODE -ne 0) { throw 'the updater reported a failure (see the lines above)' }
    $desk = [Environment]::GetFolderPath('Desktop')
    $s = (New-Object -ComObject WScript.Shell).CreateShortcut((Join-Path $desk 'RACK update.lnk'))
    $s.TargetPath = (Join-Path $up 'update-now.bat')
    $s.WorkingDirectory = $up
    $s.Save()
    $ok++
  } catch {
    Write-Host "[FAILED] $($_.Exception.Message)"
    Write-Host '         Take a screenshot of this window and send it.'
  }
  Write-Host ''
}
if ($ok -gt 0) {
  Write-Host '[OK] Updater installed. A "RACK update" shortcut is on the desktop - double-click it for future updates.'
  Write-Host '     Now open chrome://extensions and press the reload button on the RACK card once'
  Write-Host '     (older versions cannot switch by themselves; from now on it switches within a minute).'
}
