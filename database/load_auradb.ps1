param(
  [switch]$SkipReset
)

$ErrorActionPreference = "Stop"

if (-not (Get-Command cypher-shell -ErrorAction SilentlyContinue)) {
  throw "cypher-shell was not found in PATH. Install Neo4j Cypher Shell, then run this script again."
}

if (-not $env:NEO4J_URI) {
  throw "Missing NEO4J_URI environment variable."
}

if (-not $env:NEO4J_USERNAME) {
  throw "Missing NEO4J_USERNAME environment variable."
}

if (-not $env:NEO4J_PASSWORD) {
  throw "Missing NEO4J_PASSWORD environment variable."
}

$databaseDir = Split-Path -Parent $MyInvocation.MyCommand.Path

$files = @()

if (-not $SkipReset) {
  $files += Join-Path $databaseDir "reset.cypher"
}

$files += @(
  (Join-Path $databaseDir "schema\constraints.cypher"),
  (Join-Path $databaseDir "seed\create_skills.cypher"),
  (Join-Path $databaseDir "seed\create_courses.cypher"),
  (Join-Path $databaseDir "seed\create_certificates.cypher"),
  (Join-Path $databaseDir "seed\create_learners.cypher"),
  (Join-Path $databaseDir "seed\create_relationships.cypher")
)

foreach ($file in $files) {
  if (-not (Test-Path $file)) {
    throw "Missing file: $file"
  }

  Write-Host "Running $file"
  cypher-shell `
    -a $env:NEO4J_URI `
    -u $env:NEO4J_USERNAME `
    -p $env:NEO4J_PASSWORD `
    -f $file
}

Write-Host "AuraDB load completed."
