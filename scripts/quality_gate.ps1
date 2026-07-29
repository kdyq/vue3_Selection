param(
  [string]$BackendDir = 'D:\python\full-stack\Backend\fastapi-admin',
  [string]$PythonExe = 'D:\python\virtual\fastapi-env\Scripts\python.exe',
  [switch]$UnitOnly,
  [switch]$SkipE2E
)

$ErrorActionPreference = 'Stop'
$frontendDir = Split-Path -Parent $PSScriptRoot

function Invoke-Gate([scriptblock]$Command, [string]$Name) {
  & $Command
  if ($LASTEXITCODE -ne 0) {
    throw "$Name failed with exit code $LASTEXITCODE."
  }
}

Push-Location $BackendDir
try {
  Invoke-Gate { & $PythonExe -m ruff check app scripts tests alembic } 'Backend Ruff'
  if ($UnitOnly) {
    Invoke-Gate { & $PythonExe -m pytest tests/unit -q } 'Backend unit tests'
  } else {
    Invoke-Gate {
      & $PythonExe -m scripts.verify_stage6_migration
    } 'Isolated Stage 6 migration cycle'
    Invoke-Gate { & $PythonExe -m pytest -q } 'Backend tests'
    Invoke-Gate {
      & $PythonExe scripts/audit_schema.py --check-only --compare-baseline reports/schema_audit_stage6_final.json
    } 'Schema audit'
    Invoke-Gate {
      & $PythonExe -m scripts.benchmark_stage6 --output reports/performance_stage6_after.json
    } 'Performance benchmark'
  }
} finally {
  Pop-Location
}

Push-Location $frontendDir
try {
  Invoke-Gate { & pnpm typecheck } 'Frontend typecheck'
  Invoke-Gate { & pnpm test } 'Frontend unit tests'
  Invoke-Gate { & pnpm exec eslint . --quiet } 'Frontend ESLint'
  Invoke-Gate { & pnpm build } 'Frontend build'
  Invoke-Gate {
    & node scripts/report-build.mjs dist reports/build_stage6_after.json
  } 'Frontend build report'
  if (-not $UnitOnly -and -not $SkipE2E) {
    Invoke-Gate { & tests/run_stage6_acceptance.ps1 -BackendDir $BackendDir -PythonExe $PythonExe } 'FastAPI smoke and Playwright'
  }
} finally {
  Pop-Location
}
