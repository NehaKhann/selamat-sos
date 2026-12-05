param([switch]$NoBrowser)
. (Join-Path $PSScriptRoot 'common.ps1')
if(Test-Path $manifest){throw 'Run stop.ps1 before starting again.'}
if(!(Test-Path (Join-Path $frontend 'dist/index.html'))){throw 'Run setup.ps1 first.'}
Use-Python
Push-Location $backend
try{Run $python @('-c',"from app.config import settings; assert settings().demo_dispatcher_password, 'Set DEMO_DISPATCHER_PASSWORD in backend/.env'")}finally{Pop-Location}
$node=(Get-Command node -ErrorAction Stop).Source
if(netstat -ano -p tcp | Select-String ':(8000|5173)\s+\S+\s+LISTENING'){throw 'Port 8000 or 5173 is already in use.'}
$owned=@()
function Start-Owned($binary,$params,$folder,$label){
 $p=Start-Process -FilePath $binary -ArgumentList $params -WorkingDirectory $folder -WindowStyle Hidden -PassThru -RedirectStandardOutput (Join-Path $state "$label.out.log") -RedirectStandardError (Join-Path $state "$label.err.log")
 @{Pid=$p.Id;Started=$p.StartTime.ToUniversalTime().Ticks.ToString()}
}
try{
 $owned+=Start-Owned $python @('-m','uvicorn','app.main:app','--host','127.0.0.1','--port','8000','--no-access-log') $backend 'backend'
 ConvertTo-Json -InputObject $owned | Set-Content -LiteralPath $manifest
 Wait-Http "$api/api/health" | Out-Null
 $owned+=Start-Owned $node @('node_modules/vite/bin/vite.js','preview','--host','127.0.0.1','--port','5173','--strictPort','--configLoader','native') $frontend 'frontend'
 ConvertTo-Json -InputObject $owned | Set-Content -LiteralPath $manifest
 Wait-Http $web | Out-Null
}catch{ & (Join-Path $PSScriptRoot 'stop.ps1'); throw }
Write-Host "Caller: $web/ | Responder guide: $web/dispatch/login | Dispatcher sign-in: $web/dispatch/authenticate | Health: $api/api/health | API docs: $api/docs"
if(!$NoBrowser){Start-Process -FilePath "$web/"}
