<#
.SYNOPSIS
    Package all mandatory HW05 deliverables into <StudentID>_HW05_AI_Performance_<SelfAssessedGrade>.zip.
.EXAMPLE
    .\hw05\package-submission.ps1 -SelfAssessedGrade 100
    .\hw05\package-submission.ps1 -SelfAssessedGrade 090
#>
param(
    [string]$StudentId = "23120146",
    [string]$SelfAssessedGrade = "100"
)

$ErrorActionPreference = "Stop"
$gradePadded = $SelfAssessedGrade.PadLeft(3, '0')
$hwDir = $PSScriptRoot
$repoRoot = Split-Path -Parent $hwDir
$zipName = "${StudentId}_HW05_AI_Performance_${gradePadded}.zip"
$zipPath = Join-Path $repoRoot $zipName

# Refresh git-log.txt before packaging
$gitLogPath = Join-Path $hwDir "git-log.txt"
Push-Location $repoRoot
git log --stat --date=iso > $gitLogPath
Pop-Location

# Refresh PDFs
python (Join-Path $hwDir "export-pdfs.py")

# Verify mandatory files exist
$required = @(
    "README.md",
    "main-report.md", "main-report.pdf",
    "bug-report.md", "bug-report.pdf",
    "AI-audit-report.md", "AI-audit-report.pdf",
    "AI-critique.md", "AI-critique.pdf",
    "git-log.txt",
    "test-plans\23120146_Load_20261122.jmx",
    "test-plans\23120146_Stress_20261122.jmx",
    "test-plans\23120146_Spike_20261122.jmx",
    "test-plans\23120146_Endurance_20261122.jmx",
    "results\23120146_Load_20261122.jtl",
    "results\23120146_Stress_20261122.jtl",
    "results\23120146_Spike_20261122.jtl",
    "results\23120146_Endurance_20261122.jtl",
    "results\23120146_Load_20261122_html\index.html",
    "results\23120146_Stress_20261122_html\index.html",
    "results\23120146_Spike_20261122_html\index.html",
    "results\23120146_Endurance_20261122_html\index.html",
    "screenshots\dxdiag.png",
    "screenshots\load.png",
    "screenshots\stress.png",
    "screenshots\spike.png",
    "screenshots\endurance.png",
    "skill\performance-testing-eshop\SKILL.md"
)

foreach ($rel in $required) {
    $full = Join-Path $hwDir $rel
    if (-not (Test-Path $full)) {
        throw "MISSING REQUIRED FILE: $full"
    }
}

if (Test-Path $zipPath) { Remove-Item $zipPath -Force }
Compress-Archive -Path (Join-Path $hwDir "*") -DestinationPath $zipPath -CompressionLevel Optimal
Write-Host "`nPACKAGED SUCCESSFULLY: $zipPath" -ForegroundColor Green
Write-Host ("Size: {0:N2} MB" -f ((Get-Item $zipPath).Length / 1MB)) -ForegroundColor Cyan
