param(
  [int]$Port = 8000
)

Set-Location -LiteralPath $PSScriptRoot
python -m http.server $Port
