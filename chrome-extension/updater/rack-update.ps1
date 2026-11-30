# RACK collector - updater.
#   * Hourly from Windows Task Scheduler (install-auto-update.bat), silent.
#   * On demand: update-now.bat (double-click, or the "RACK update" desktop shortcut) runs it with -Show.
# Compares this folder's manifest.json with GitHub main. When main is newer, downloads the
# chrome-extension folder to a temp folder, checks it, copies the changed files here and writes
# manifest.json LAST. The extension notices the higher version and reloads itself within a minute
# when it is not collecting.
# Read-only on GitHub (public repo, no token). Writes only inside this extension folder.
# Keep this file ASCII only: Windows PowerShell 5.1 reads a file without BOM as the ANSI code page.
param([switch]$Show)
$ErrorActionPreference = 'Stop'
$ProgressPreference = 'SilentlyContinue'   # the progress bar makes Invoke-WebRequest very slow on 5.1
$repo   = 'choosingceo-taek/miro-image-link-exporter'
$branch = 'main'
$ext    = Split-Path -Parent $PSScriptRoot          # ...\chrome-extension
$logf   = Join-Path $PSScriptRoot 'update-log.txt'
$raw    = "https://raw.githubusercontent.com/$repo/$branch/chrome-extension"
function Log([string]$m) { Add-Content -Path $logf -Value ("{0}  {1}" -f (Get-Date -Format 'yyyy-MM-dd HH:mm'), $m) }
function Say([string]$m) { if ($Show) { Write-Host $m } }
[Net.ServicePointManager]::SecurityProtocol = [Net.SecurityProtocolType]::Tls12
# Office networks often sit behind a proxy that wants the Windows login - use it if there is one.
try { [Net.WebRequest]::DefaultWebProxy.Credentials = [Net.CredentialCache]::DefaultNetworkCredentials } catch {}
$hdr = @{ 'User-Agent' = 'rack-updater' }

function Get-Text([string]$url) {
  $sep = '?'; if ($url.Contains('?')) { $sep = '&' }
  return (Invoke-WebRequest -UseBasicParsing -Headers $hdr -Uri ($url + $sep + 't=' + (Get-Random))).Content
}
# File list: updater/files.txt on raw.githubusercontent.com (one request, no API rate limit).
# Older trees without files.txt: walk the GitHub contents API.
function Get-List {
  try {
    $txt = Get-Text "$raw/updater/files.txt"
    $list = @($txt -split "`r?`n" | ForEach-Object { $_.Trim() } | Where-Object { $_ -and -not $_.StartsWith('#') })
    if ($list.Count -gt 0) { return $list }
  } catch {}
  $out = New-Object System.Collections.ArrayList
  function Walk([string]$path) {
    $items = Invoke-RestMethod -Uri ("https://api.github.com/repos/{0}/contents/{1}?ref={2}" -f $repo, $path, $branch) -Headers $hdr
    foreach ($it in @($items)) {
      if ($it.type -eq 'dir') { Walk $it.path }
      elseif ($it.type -eq 'file') { [void]$out.Add($it.path.Substring('chrome-extension/'.Length)) }
    }
  }
  Walk 'chrome-extension'
  return @($out)
}
function Same([string]$a, [string]$b) {
  if (-not (Test-Path $b)) { return $false }
  return (Get-FileHash -Algorithm SHA256 -Path $a).Hash -eq (Get-FileHash -Algorithm SHA256 -Path $b).Hash
}

$step = 'reading this folder'
try {
  $local = (Get-Content -Raw -Encoding UTF8 -Path (Join-Path $ext 'manifest.json') | ConvertFrom-Json).version
  Say "Installed version : $local"
  $step = 'reading the newest version on GitHub (raw.githubusercontent.com)'
  $remote = ((Get-Text "$raw/manifest.json") | ConvertFrom-Json).version
  Say "Newest on GitHub  : $remote"
  if ([version]$remote -le [version]$local) { Say 'Already the newest version. Nothing to do.'; exit 0 }

  $step = 'downloading the file list'
  $files = Get-List
  if (-not ($files -contains 'manifest.json') -or -not ($files -contains 'background.js')) { throw 'file list is missing manifest.json or background.js' }
  $tmp = Join-Path $env:TEMP ('rack-ext-' + [guid]::NewGuid().ToString('N'))
  New-Item -ItemType Directory -Path $tmp | Out-Null
  $n = 0
  foreach ($rel in $files) {
    $step = "downloading $rel"
    $to = Join-Path $tmp ($rel -replace '/', '\')
    New-Item -ItemType Directory -Path (Split-Path -Parent $to) -Force | Out-Null
    $u = "$raw/" + (($rel -split '/' | ForEach-Object { [Uri]::EscapeDataString($_) }) -join '/')
    Invoke-WebRequest -UseBasicParsing -Headers $hdr -Uri ($u + '?t=' + (Get-Random)) -OutFile $to
    $n++
  }
  Say "Downloaded $n files."
  $step = 'checking the download'
  $got = (Get-Content -Raw -Encoding UTF8 -Path (Join-Path $tmp 'manifest.json') | ConvertFrom-Json).version
  if ($got -ne $remote) { throw "downloaded manifest $got, expected $remote" }

  # Every changed file except the top manifest.json first, then manifest.json last - Chrome must never
  # see the new version number with old files. Unchanged files are left alone (a running .bat is not rewritten).
  $step = 'copying into the extension folder'
  foreach ($rel in $files) {
    if ($rel -eq 'manifest.json') { continue }
    $from = Join-Path $tmp ($rel -replace '/', '\')
    $to = Join-Path $ext ($rel -replace '/', '\')
    if (-not (Same $from $to)) {
      New-Item -ItemType Directory -Path (Split-Path -Parent $to) -Force | Out-Null
      Copy-Item -Path $from -Destination $to -Force
    }
  }
  Copy-Item -Path (Join-Path $tmp 'manifest.json') -Destination (Join-Path $ext 'manifest.json') -Force
  Remove-Item -Path $tmp -Recurse -Force
  Log "updated $local -> $remote"
  Say "Updated $local -> $remote."
  exit 0
} catch {
  $msg = $_.Exception.Message
  Log ("failed while $step : " + $msg)
  Say ''
  Say "FAILED while $step"
  Say "  $msg"
  Say '  If it says the remote name could not be resolved, or the connection was closed or refused,'
  Say '  this network blocks raw.githubusercontent.com or api.github.com - send this screen to the person who set up RACK.'
  exit 1
}
