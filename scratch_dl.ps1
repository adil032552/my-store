$items = @(
  @{ n="electronics.jpg"; u="https://images.unsplash.com/photo-1498049792301-6b1a3d0c72fc?auto=format&fit=crop&w=800&q=80" }
);
$dir = "public\images\categories";
foreach ($item in $items) {
  $path = Join-Path $dir $item.n
  try {
    Invoke-WebRequest -Uri $item.u -OutFile $path -UseBasicParsing -TimeoutSec 40
    $len = (Get-Item $path).Length
    if ($len -lt 8000) { Write-Host ("SMALL " + $item.n + " " + $len); Remove-Item $path -Force } else { Write-Host ("ok " + $item.n + " " + $len) }
  } catch { Write-Host ("FAIL " + $item.n) }
}
