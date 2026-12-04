$ErrorActionPreference='Stop'
$root=Split-Path -Parent $PSScriptRoot
$backend=Join-Path $root 'backend'
$frontend=Join-Path $root 'frontend'
$state=Join-Path $root '.team-local'
$manifest=Join-Path $state 'processes.json'
$api='http://127.0.0.1:8000'
$web='http://127.0.0.1:5173'
function Run($exe,$argv){ & $exe @argv; if($LASTEXITCODE -ne 0){throw "$exe failed (exit $LASTEXITCODE)."} }
function Use-Python {
 $script:python=(Get-Content -LiteralPath (Join-Path $state 'python.txt') -Raw).Trim()
 if(!(Test-Path -LiteralPath $script:python)){throw 'Run setup.ps1 first.'}
 if($script:python -ne (Join-Path $backend '.venv\Scripts\python.exe')){$env:PYTHONPATH=Join-Path $backend '.runtime'}
}
function Wait-Http($url,$attempts=40){
 for($i=0;$i -lt $attempts;$i++){try{return Invoke-WebRequest -UseBasicParsing -TimeoutSec 2 $url}catch{Start-Sleep -Milliseconds 500}}
 throw "Unavailable: $url. Check .team-local logs."
}
