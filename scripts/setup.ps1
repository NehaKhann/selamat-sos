param([switch]$OfflinePackages)
. (Join-Path $PSScriptRoot 'common.ps1')
New-Item -ItemType Directory -Force -Path $state | Out-Null
$node=(Get-Command node -ErrorAction Stop).Source
$npm=(Get-Command npm.cmd -ErrorAction Stop).Source
$nodeVersion = (& $node --version).TrimStart('v')
if ([version]$nodeVersion -lt [version]'24.0.0') { throw 'Node.js 24 or newer is required.' }
Write-Host "Node.js $nodeVersion"
Run $npm @('--version')
Push-Location $backend
try {
 if(!(Test-Path .env)){Copy-Item -LiteralPath .env.example -Destination .env}
 $native=Get-Command python -ErrorAction SilentlyContinue
 $selected=$null
 if($native -and (& $native.Source --version) -match '^Python 3\.12\.'){
  try{
   Run $native.Source @('-c','import sys; assert sys.version_info[:2] == (3, 12)')
   if(!(Test-Path '.venv\Scripts\python.exe')){Run $native.Source @('-m','venv','.venv')}
   $candidate=Join-Path $backend '.venv\Scripts\python.exe'
   Run $candidate @('--version')
   if(!$OfflinePackages){Run $candidate @('-m','pip','install','-r','requirements.txt')}
   $selected=$candidate
  }catch{Write-Host 'Standard Python setup unavailable. Checking uv.'}
 }
 if(!$selected){
  $uv=(Get-Command uv -ErrorAction Stop).Source
  $env:UV_CACHE_DIR=Join-Path $env:TEMP 'selamat-uv-cache'
  $env:UV_PYTHON_INSTALL_DIR=Join-Path $env:TEMP 'selamat-uv-python'
  if(!$OfflinePackages){Run $uv @('python','install','3.12')}
  $selected=(Get-ChildItem -LiteralPath $env:UV_PYTHON_INSTALL_DIR -Recurse -Filter python.exe -File | Where-Object FullName -Match 'cpython-3\.12' | Select-Object -First 1).FullName
  if(!$selected){throw 'Python 3.12 is unavailable.'}
  if(!$OfflinePackages){Run $uv @('pip','install','--target','.runtime','--python',$selected,'-r','requirements.txt')}
 }
 Set-Content -LiteralPath (Join-Path $state 'python.txt') -Value $selected -Encoding UTF8
 Use-Python
 Run $python @('-c',"from app.config import settings; assert settings().database_url.startswith('sqlite:'), 'Team setup requires a local SQLite URL'")
 Run $python @('-m','alembic','upgrade','head')
 Run $python @('-m','scripts.seed_demo')
}finally{Pop-Location}
Push-Location $frontend
try{
 if(!(Test-Path .env)){Copy-Item -LiteralPath .env.example -Destination .env}
 if(!$OfflinePackages){Run $npm @('ci')}
 Run $npm @('run','build')
}finally{Pop-Location}
Write-Host 'Set DEMO_DISPATCHER_PASSWORD in backend/.env, then run scripts/start.ps1.'
