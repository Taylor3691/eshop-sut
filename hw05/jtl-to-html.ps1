<#
.SYNOPSIS
    Convert one or all .jtl files in hw05\results\ into JMeter HTML Dashboard reports.
.EXAMPLE
    .\hw05\jtl-to-html.ps1
    .\hw05\jtl-to-html.ps1 -JtlFile .\hw05\results\23120146_Stress_20261122.jtl
#>
param(
    [string]$JtlFile = "",
    [string]$JMeterBat = "D:\Tools\apache-jmeter-5.6.3\apache-jmeter-5.6.3\bin\jmeter.bat"
)

$ErrorActionPreference = "Stop"
$resultsDir = Join-Path $PSScriptRoot "results"

if ($JtlFile -ne "") {
    $files = @(Get-Item $JtlFile)
} else {
    $files = Get-ChildItem -Path $resultsDir -Filter "*.jtl"
}

if ($files.Count -eq 0) {
    Write-Host "No .jtl files found in $resultsDir" -ForegroundColor Yellow
    exit 0
}

foreach ($f in $files) {
    $outDir = Join-Path $f.DirectoryName ($f.BaseName + "_html")
    if (Test-Path $outDir) {
        Remove-Item $outDir -Recurse -Force
    }
    Write-Host "Generating HTML report for $($f.Name) -> $outDir ..." -ForegroundColor Cyan
    & $JMeterBat -g $f.FullName -o $outDir
    if ($LASTEXITCODE -eq 0 -and (Test-Path (Join-Path $outDir "index.html"))) {
        Write-Host "  OK: $(Join-Path $outDir 'index.html')" -ForegroundColor Green
    } else {
        Write-Host "  FAILED for $($f.Name)" -ForegroundColor Red
    }
}
