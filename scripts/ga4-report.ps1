param(
    [Parameter(Mandatory)][ValidatePattern('^[0-9]+$')][string]$PropertyId,
    [Parameter(Mandatory)][ValidateNotNullOrEmpty()][string]$QuotaProject,
    [ValidateRange(1, 365)][int]$Days = 7
)

$ErrorActionPreference = 'Stop'
if (-not (Get-Command gcloud -ErrorAction SilentlyContinue)) {
    throw 'Install the Google Cloud CLI (gcloud), then follow marketing/measurement/README.md.'
}
$token = gcloud auth application-default print-access-token
if ($LASTEXITCODE -ne 0 -or -not $token) {
    throw 'Could not obtain an access token. Check your local application-default login.'
}

$body = @{
    dateRanges = @(@{ startDate = "${Days}daysAgo"; endDate = 'yesterday' })
    dimensions = @(@{ name = 'sessionSource' }, @{ name = 'sessionMedium' }, @{ name = 'sessionCampaignName' })
    metrics = @(@{ name = 'sessions' }, @{ name = 'engagedSessions' })
    orderBys = @(@{ metric = @{ metricName = 'engagedSessions' }; desc = $true })
    limit = '100'
} | ConvertTo-Json -Depth 6

$report = Invoke-RestMethod -Method Post `
    -Uri "https://analyticsdata.googleapis.com/v1beta/properties/${PropertyId}:runReport" `
    -Headers @{ Authorization = "Bearer $token"; 'x-goog-user-project' = $QuotaProject } `
    -ContentType 'application/json' -Body $body

if (-not $report.rows) {
    Write-Warning "No GA4 rows for the last $Days complete days."
}
foreach ($row in $report.rows) {
    [pscustomobject]@{
        Source = $row.dimensionValues[0].value
        Medium = $row.dimensionValues[1].value
        Campaign = $row.dimensionValues[2].value
        Sessions = [long]$row.metricValues[0].value
        EngagedSessions = [long]$row.metricValues[1].value
    }
}
