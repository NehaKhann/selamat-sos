. (Join-Path $PSScriptRoot 'common.ps1')
if(!(Test-Path -LiteralPath $manifest)){Write-Host 'No tracked processes.';return}
foreach($item in (Get-Content -Raw -LiteralPath $manifest | ConvertFrom-Json)){
 $process=Get-Process -Id $item.Pid -ErrorAction SilentlyContinue
 if($process -and $process.StartTime.ToUniversalTime().Ticks.ToString() -eq $item.Started){
  Stop-Process -InputObject $process
  Write-Host "Stopped tracked PID $($item.Pid)."
 }
}
Remove-Item -LiteralPath $manifest
