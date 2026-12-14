<#
.SYNOPSIS
  Guardia del sistema visual «Aurora clínica» (DESIGN.md) para CVCapacitación.

.DESCRIPTION
  Recorre src/ y falla (exit 1) con `archivo:línea — regla` ante:
    1. Colores hexadecimales literales en .ts/.tsx.
    2. `style={{` en JSX/TSX (CSP style-src 'self').
    3. `dangerouslySetInnerHTML` en .ts/.tsx.
    4. Tipo `any` (`: any`, `<any>`, `as any`).
    5. Tamaños o espaciados arbitrarios de Tailwind en px (`text-[13px]`, `p-[7px]`…) y texto < 12 px.
    6. En src/index.css: `#hex`, `rgb()`, `hsl()` en cualquier lugar; `oklch()` literal solo dentro de
       propiedades personalizadas (`--token`) o sombras (`box-shadow`/`text-shadow`).
    7. `font-size` en px en src/index.css (la escala vive en `body` con rem y `--font-scale`).
    8. `<button>` nativo sin texto visible ni `aria-label` + `title` (usar `IconButton`).
  Sin dependencias: PowerShell 5.1+.
#>
[CmdletBinding()]
param([string]$Root = '')

if (-not $Root) { $Root = Join-Path (Split-Path -Parent $MyInvocation.MyCommand.Path) '..\src' }

$ErrorActionPreference = 'Stop'
$Root = (Resolve-Path $Root).Path
$violations = New-Object System.Collections.Generic.List[string]

function Add-Violation([string]$file, [int]$line, [string]$rule) {
  $rel = $file.Substring($Root.Length).TrimStart('\', '/')
  $violations.Add("src/$($rel -replace '\\', '/'):$line - $rule")
}

$tsRules = @(
  @{ Pattern = '#[0-9a-fA-F]{3,8}\b(?![\w-])'; Rule = 'color hexadecimal literal (usa tokens de DESIGN.md)'; OnlyStrings = $true },
  @{ Pattern = 'style=\{\{'; Rule = 'style={{ prohibido (CSP): usa clases en src/index.css' },
  @{ Pattern = 'dangerouslySetInnerHTML'; Rule = 'dangerouslySetInnerHTML prohibido (usa renderizado seguro)' },
  @{ Pattern = ':\s*any\b|<any>|\bas any\b'; Rule = 'tipo any prohibido' },
  @{ Pattern = '\b(?:text|p[xytrbl]?|m[xytrbl]?|gap|space-[xy]|leading|tracking)-\[[0-9.]+px\]'; Rule = 'tamaño o espaciado arbitrario en px (usa la escala de 4 px / rem)' }
)

$tsFiles = Get-ChildItem -Path $Root -Recurse -File -Include *.ts, *.tsx | Where-Object { $_.Name -notlike '*.d.ts' }
foreach ($file in $tsFiles) {
  $lines = [System.IO.File]::ReadAllLines($file.FullName)
  for ($i = 0; $i -lt $lines.Length; $i++) {
    $text = $lines[$i]
    if ($text -match '^\s*(//|\*|/\*)') { continue }
    foreach ($rule in $tsRules) {
      if ($text -notmatch $rule.Pattern) { continue }
      if ($rule.OnlyStrings -and $text -notmatch ("['""``][^'""``]*" + $rule.Pattern)) { continue }
      Add-Violation $file.FullName ($i + 1) $rule.Rule
    }
  }
  if ($file.Extension -eq '.tsx') {
    $content = [System.IO.File]::ReadAllText($file.FullName)
    foreach ($match in [regex]::Matches($content, '<button\b(?<attrs>[^>]*)>(?<body>(?:(?!</button>).)*)</button>', 'Singleline')) {
      $attrs = $match.Groups['attrs'].Value
      $body = $match.Groups['body'].Value
      $visible = ($body -replace '<[^>]+>', '' -replace '\{[^}]*\}', 'x').Trim()
      $hasLabel = $attrs -match '\baria-label=' -and $attrs -match '\btitle='
      if (-not $visible -and -not $hasLabel) {
        $line = ($content.Substring(0, $match.Index) -split "`n").Length
        Add-Violation $file.FullName $line 'botón de ícono sin aria-label y title (usa IconButton)'
      }
    }
  }
}

$cssPath = Join-Path $Root 'index.css'
if (Test-Path $cssPath) {
  $css = [System.IO.File]::ReadAllText($cssPath)
  $cssNoComments = [regex]::Replace($css, '/\*.*?\*/', { param($m) ($m.Value -replace '[^\n]', ' ') }, 'Singleline')
  foreach ($match in [regex]::Matches($cssNoComments, '(?<prop>--[\w-]+|[a-z-]+)\s*:(?<value>[^;{}]*);')) {
    $prop = $match.Groups['prop'].Value
    $value = $match.Groups['value'].Value
    $line = ($cssNoComments.Substring(0, $match.Index) -split "`n").Length
    if ($value -match '#[0-9a-fA-F]{3,8}\b|\brgba?\(|\bhsla?\(') {
      Add-Violation $cssPath $line "color literal fuera de OKLCH en '$prop'"
    }
    elseif ($value -match 'oklch\(' -and -not $prop.StartsWith('--') -and $prop -notin @('box-shadow', 'text-shadow')) {
      Add-Violation $cssPath $line "oklch() literal en '$prop': decláralo como token --*"
    }
    if ($prop -eq 'font-size' -and $value -match '\d+(\.\d+)?px') {
      Add-Violation $cssPath $line 'font-size en px (usa rem con --font-scale)'
    }
  }
}

if ($violations.Count -gt 0) {
  $violations | ForEach-Object { Write-Output $_ }
  Write-Output "design_guard: $($violations.Count) hallazgo(s)."
  exit 1
}
Write-Output "design_guard: 0 hallazgos en $($tsFiles.Count) archivos TS/TSX + index.css."
exit 0
