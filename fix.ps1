$path = ".\apps\web\app\page.tsx"

if (!(Test-Path -LiteralPath $path)) {
    throw "Cannot find $path. Make sure you are in the EnterpriseX project folder."
}

$fullPath = (Resolve-Path -LiteralPath $path).Path
$content  = [System.IO.File]::ReadAllText($fullPath)

$oldIntegration = '<button className="btn" onClick={async()=>setData((d:any)=>({...d,integration:await request(''integrations/status'')}))}>Check adapter status</button>'

$newIntegration = @'
<button
  className="btn"
  onClick={async () => {
    const integration = await request('integrations/status');
    setData((d: any) => ({
      ...d,
      integration
    }));
  }}
>
  Check adapter status
</button>
'@

$oldDiagnostics = '<button className="btn" onClick={async()=>setData((d:any)=>({...d,diagnostics:await request(''incidents/diagnostics'')}))}>Run diagnostics</button>'

$newDiagnostics = @'
<button
  className="btn"
  onClick={async () => {
    const diagnostics = await request('incidents/diagnostics');
    setData((d: any) => ({
      ...d,
      diagnostics
    }));
  }}
>
  Run diagnostics
</button>
'@

if (!$content.Contains($oldIntegration)) {
    throw "Integration code was not found. No changes were saved."
}
if (!$content.Contains($oldDiagnostics)) {
    throw "Diagnostics code was not found. No changes were saved."
}

$content = $content.Replace($oldIntegration, $newIntegration)
$content = $content.Replace($oldDiagnostics, $newDiagnostics)

[System.IO.File]::WriteAllText($fullPath, $content, [System.Text.UTF8Encoding]::new($false))

Write-Host "`nSUCCESS: Both errors have been fixed." -ForegroundColor Green
Write-Host "Updated file: $fullPath"

Select-String -LiteralPath $path -Pattern "integration:await|diagnostics:await"