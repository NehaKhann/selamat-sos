. (Join-Path $PSScriptRoot 'common.ps1')
Use-Python
Push-Location $backend
try{Run $python @('-m','scripts.seed_demo')}finally{Pop-Location}
