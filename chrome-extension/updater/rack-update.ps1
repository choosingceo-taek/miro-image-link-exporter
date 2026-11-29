# RACK collector - updater (runs every hour from Windows Task Scheduler).
# Compares this folder's manifest.json with GitHub main. When main is newer, downloads the
# chrome-extension folder to a temp folder, checks it, copies the files here and writes
# manifest.json LAST. The extension notices the higher version and reloads itself when idle.
# Read-only on GitHub (public repo, no token). Writes only inside this extension folder.
$ErrorActionPreference = 'Stop'
$repo   = 'choosingceo-taek/miro-image-link-exporter'
$branch = 'main'
$ext    = Split-Path -Parent $PSScriptRoot          # ...\chrome-extension
$logf   = Join-Path $PSScriptRoot 'update-log.txt'
function Log([string]$m) { Add-Content -Path $logf -Value ("{0}  {1}" -f (Get-Date -Format 'yyyy-MM-dd HH:mm'), $m) }
[Net.ServicePointManager]::SecurityProtocol = [Net.SecurityProtocolType]::Tls12
$hdr = @{ 'User-Agent' = 'rack-updater' }

function Get-Files([string]$path, [string]$dest) {
  $items = Invoke-RestMethod -Uri ("https://api.github.com/repos/{0}/contents/{1}?ref={2}" -f $repo, $path, $branch) -Headers $hdr
  foreach ($it in @($items)) {
    $d = Join-Path $dest $it.name
    if ($it.type -eq 'dir') {
      New-Item -ItemType Directory -Path $d -Force | Out-Null
      Get-Files $it.path $d
    } elseif ($it.type -eq 'file') {
      Invoke-WebRequest -Uri $it.download_url -OutFile $d -UseBasicParsing -Headers $hdr
    }
  }
}

try {
  $local  = (Get-Content -Raw -Encoding UTF8 -Path (Join-Path $ext 'manifest.json') | ConvertFrom-Json).version
  $resp   = Invoke-WebRequest -UseBasicParsing -Headers $hdr -Uri ("https://raw.githubusercontent.com/{0}/{1}/chrome-extension/manifest.json?t={2}" -f $repo, $branch, (Get-Random))
  $remote = ($resp.Content | ConvertFrom-Json).version
  if ([version]$remote -le [version]$local) { exit 0 }

  $tmp = Join-Path $env:TEMP ('rack-ext-' + [guid]::NewGuid().ToString('N'))
  New-Item -ItemType Directory -Path $tmp | Out-Null
  Get-Files 'chrome-extension' $tmp
  $got = (Get-Content -Raw -Encoding UTF8 -Path (Join-Path $tmp 'manifest.json') | ConvertFrom-Json).version
  if ($got -ne $remote) { throw "downloaded manifest $got, expected $remote" }
  if (-not (Test-Path (Join-Path $tmp 'background.js'))) { throw 'background.js missing in download' }

  # every file except the top manifest.json first, then manifest.json last
  Get-ChildItem -Path $tmp -Recurse -File | ForEach-Object {
    $rel = $_.FullName.Substring($tmp.Length + 1)
    if ($rel -ne 'manifest.json') {
      $to = Join-Path $ext $rel
      New-Item -ItemType Directory -Path (Split-Path -Parent $to) -Force | Out-Null
      Copy-Item -Path $_.FullName -Destination $to -Force
    }
  }
  Copy-Item -Path (Join-Path $tmp 'manifest.json') -Destination (Join-Path $ext 'manifest.json') -Force
  Remove-Item -Path $tmp -Recurse -Force
  Log "updated $local -> $remote"
} catch {
  Log ("failed: " + $_.Exception.Message)
  exit 1
}
