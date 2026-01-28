$content = Get-Content -Path "index.html" -Encoding UTF8
$newContent = $content[0..106] + '    <link rel="stylesheet" href="src/style.css">' + $content[5934..($content.Length-1)]
$newContent | Set-Content -Path "index.html" -Encoding UTF8
Write-Output "Successfully updated index.html"
