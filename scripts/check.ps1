. (Join-Path $PSScriptRoot 'common.ps1')
Run (Get-Command node).Source @('--version')
Run (Get-Command npm.cmd).Source @('--version')
Use-Python
Push-Location $backend
try{Run $python @('-c',"from app.config import settings; c=settings(); print('Dispatcher configured:', bool(c.demo_dispatcher_password)); print('Groq key configured:', bool(c.groq_api_key)); print('Mock policy:', c.mock_ai)")}finally{Pop-Location}
$health=(Wait-Http "$api/api/health" 2).Content | ConvertFrom-Json
if($health.status -ne 'ok'){throw 'Database health failed.'}
Write-Host "Database: $($health.status) | AI: $($health.mode) | Frontend HTTP: $((Wait-Http $web 2).StatusCode)"
