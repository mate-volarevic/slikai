# Renders still images of the Photo Booth from viewer.html with headless Edge.
# Usage:  powershell -File render.ps1 [-Shots "c=cream&f=gloss&v=hero", ...] [-Out renders]
param([string[]]$Shots = @(), [string]$Out = "renders", [int]$Width = 1600, [int]$Height = 1000)
$edge = "C:\Program Files (x86)\Microsoft\Edge\Application\msedge.exe"
$dir = $PSScriptRoot
$url = "file:///" + ($dir -replace '\\', '/') + "/viewer.html"
$outDir = Join-Path $dir $Out
New-Item -ItemType Directory -Force $outDir | Out-Null
$Shots = @($Shots | ForEach-Object { $_ -split ',' } | Where-Object { $_ })
if ($Shots.Count -eq 0) {
  foreach ($c in "white", "cream", "sand") { foreach ($f in "gloss", "satin") { foreach ($v in "hero", "front", "side", "back") { $Shots += "c=$c&f=$f&v=$v" } } }
}
foreach ($s in $Shots) {
  $name = ($s -replace 'c=|f=|v=|o=', '' -replace '&', '-') + ".png"
  $png = Join-Path $outDir $name
  & $edge --headless=new --hide-scrollbars --use-angle=swiftshader --enable-unsafe-swiftshader `
    "--window-size=$Width,$Height" --virtual-time-budget=15000 "--screenshot=$png" "$url`?ui=0&$s" 2>$null | Out-Null
  Write-Output $name
}
