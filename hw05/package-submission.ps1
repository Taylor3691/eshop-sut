<#
.SYNOPSIS
    Package all mandatory HW05 deliverables into <StudentID>_HW05_AI_Performance_<SelfAssessedGrade>.zip.
    Excludes raw local video recordings (hw05/videos) because Moodle submission uses YouTube links.
.EXAMPLE
    .\hw05\package-submission.ps1 -SelfAssessedGrade 100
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

# Refresh git-log.txt in UTF-8
$gitLogPath = Join-Path $hwDir "git-log.txt"
Push-Location $repoRoot
git log -n 20 --stat --date=iso | Out-File -FilePath $gitLogPath -Encoding utf8
Pop-Location

# Refresh PDFs
python (Join-Path $hwDir "export-pdfs.py")

# Verify no leftover YouTube placeholders
foreach ($doc in @("main-report.md", "README.md")) {
    $txt = Get-Content (Join-Path $hwDir $doc) -Raw -Encoding UTF8
    if ($txt -match "INSERT_.*LINK_HERE") {
        throw "Unfilled placeholder found in $doc!"
    }
}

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
    "data\users_load.csv",
    "data\users_stress.csv",
    "data\categories.csv",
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
    "screenshots\github-issues\issue-244.png",
    "screenshots\github-issues\issue-245.png",
    "screenshots\github-issues\issue-246.png",
    "screenshots\github-issues\issues-list.png",
    "skill\performance-testing-eshop\SKILL.md",
    "skill\performance-testing-eshop\scripts\analyze_jtl.py"
)

foreach ($rel in $required) {
    $full = Join-Path $hwDir $rel
    if (-not (Test-Path $full)) {
        throw "MISSING REQUIRED FILE: $full"
    }
}

# Include everything in hw05 except raw OBS videos folder (uploaded to YouTube)
$itemsToZip = Get-ChildItem -Path $hwDir | Where-Object { $_.Name -notin @("videos") } | ForEach-Object { $_.FullName }

if (Test-Path $zipPath) { Remove-Item $zipPath -Force }
Compress-Archive -Path $itemsToZip -DestinationPath $zipPath -CompressionLevel Optimal
Write-Host "`nPACKAGED SUCCESSFULLY: $zipPath" -ForegroundColor Green
Write-Host ("Size: {0:N2} MB" -f ((Get-Item $zipPath).Length / 1MB)) -ForegroundColor Cyan
