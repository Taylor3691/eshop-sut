<#
.SYNOPSIS
    Run a single HW05 JMeter scenario against local EShop backend and generate raw .jtl + HTML report.
.EXAMPLE
    .\hw05\run-scenario.ps1 -Scenario Load
    .\hw05\run-scenario.ps1 -Scenario Stress
    .\hw05\run-scenario.ps1 -Scenario Spike
    .\hw05\run-scenario.ps1 -Scenario Endurance
#>
param(
    [Parameter(Mandatory = $true)]
    [ValidateSet("Load", "Stress", "Spike", "Endurance")]
    [string]$Scenario,

    [string]$StudentId = "23120146",
    [string]$DateTag = "20261122",
    [string]$JMeterBat = "D:\tools\apache-jmeter-5.6.3\apache-jmeter-5.6.3\bin\jmeter.bat"
)

$ErrorActionPreference = "Stop"
$hwDir = Join-Path $PSScriptRoot "."
$planFile = Join-Path $hwDir "test-plans\${StudentId}_${Scenario}_${DateTag}.jmx"
$resultsDir = Join-Path $hwDir "results"
$jtlFile = Join-Path $resultsDir "${StudentId}_${Scenario}_${DateTag}.jtl"
$logFile = Join-Path $resultsDir "${StudentId}_${Scenario}_${DateTag}_jmeter.log"
$htmlDir = Join-Path $resultsDir "${StudentId}_${Scenario}_${DateTag}_html"

if (-not (Test-Path $planFile)) {
    throw "Test plan not found: $planFile"
}
if (-not (Test-Path $JMeterBat)) {
    throw "JMeter executable not found: $JMeterBat"
}

New-Item -ItemType Directory -Force -Path $resultsDir | Out-Null

# Clean previous outputs for this scenario so JMeter -e -o succeeds
if (Test-Path $jtlFile) { Remove-Item $jtlFile -Force }
if (Test-Path $htmlDir) { Remove-Item $htmlDir -Recurse -Force }

Write-Host "==================================================" -ForegroundColor Cyan
Write-Host " Running HW05 Scenario: $Scenario" -ForegroundColor Cyan
Write-Host " Plan   : $planFile"
Write-Host " JTL    : $jtlFile"
Write-Host " HTML   : $htmlDir"
Write-Host " Note   : Make sure backend (node server.js) is running on http://localhost:3000" -ForegroundColor Yellow
Write-Host "          and restarted fresh between Stress/Spike runs to reset account lockout!" -ForegroundColor Yellow
Write-Host "==================================================" -ForegroundColor Cyan

& $JMeterBat -n -t $planFile -l $jtlFile -j $logFile -e -o $htmlDir

if ($LASTEXITCODE -ne 0) {
    throw "JMeter exited with code $LASTEXITCODE. Check log: $logFile"
}

Write-Host "`nDone! Open HTML dashboard: $htmlDir\index.html" -ForegroundColor Green
