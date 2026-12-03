# Renders the link preview images from og/card.html into site/og/ with headless Edge.
# Run from the apps folder:  powershell -File og\render.ps1
$edge = "C:\Program Files (x86)\Microsoft\Edge\Application\msedge.exe"
$card = (Resolve-Path "$PSScriptRoot\card.html").Path -replace '\\', '/'
$out = Join-Path $PSScriptRoot "..\site\og"
New-Item -ItemType Directory -Force $out | Out-Null
foreach ($v in "home", "raise") {
  $png = Join-Path (Resolve-Path $out) "$v.png"
  & $edge --headless=new --disable-gpu --hide-scrollbars --allow-file-access-from-files `
    --window-size=1200,630 --virtual-time-budget=8000 "--screenshot=$png" "file:///$card`?v=$v" | Out-Null
  # Save a JPEG copy too: WhatsApp skips previews over about 300 KB.
  Add-Type -AssemblyName System.Drawing
  $img = [System.Drawing.Image]::FromFile($png)
  $codec = [System.Drawing.Imaging.ImageCodecInfo]::GetImageEncoders() | Where-Object { $_.MimeType -eq "image/jpeg" }
  $params = New-Object System.Drawing.Imaging.EncoderParameters 1
  $params.Param[0] = New-Object System.Drawing.Imaging.EncoderParameter ([System.Drawing.Imaging.Encoder]::Quality, [long]86)
  $jpg = [System.IO.Path]::ChangeExtension($png, ".jpg")
  $img.Save($jpg, $codec, $params); $img.Dispose(); Remove-Item $png
  Write-Output "$v -> $jpg"
}
