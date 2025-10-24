# Simple HTTP Server using PowerShell
$port = 8080
$ipAddress = "0.0.0.0"

# Get local IP address
$localIP = (Get-NetIPAddress -AddressFamily IPv4 -InterfaceAlias "Wi-Fi").IPAddress

Write-Host "Starting HTTP Server..." -ForegroundColor Green
Write-Host "Server will be accessible at:" -ForegroundColor Yellow
Write-Host "  Local: http://localhost:$port" -ForegroundColor White
Write-Host "  Network: http://${localIP}:$port" -ForegroundColor White
Write-Host ""
Write-Host "On your phone, open browser and go to:" -ForegroundColor Cyan
Write-Host "  http://${localIP}:$port" -ForegroundColor Magenta
Write-Host ""
Write-Host "Press Ctrl+C to stop the server" -ForegroundColor Gray
Write-Host ""

# Start the server
$listener = New-Object System.Net.HttpListener
$listener.Prefixes.Add("http://*:$port/")
$listener.Start()

Write-Host "Server started successfully!" -ForegroundColor Green

try {
    while ($listener.IsListening) {
        $context = $listener.GetContext()
        $request = $context.Request
        $response = $context.Response
        
        # Get requested file path
        $path = $request.Url.LocalPath
        if ($path -eq "/") { $path = "/index.html" }
        
        $filePath = Join-Path $PSScriptRoot $path.TrimStart('/')
        
        if (Test-Path $filePath -PathType Leaf) {
            # Determine content type
            $extension = [System.IO.Path]::GetExtension($filePath).ToLower()
            $contentType = switch ($extension) {
                ".html" { "text/html" }
                ".css" { "text/css" }
                ".js" { "application/javascript" }
                ".png" { "image/png" }
                ".jpg" { "image/jpeg" }
                ".jpeg" { "image/jpeg" }
                ".gif" { "image/gif" }
                ".ico" { "image/x-icon" }
                default { "text/plain" }
            }
            
            # Read and serve file
            $content = [System.IO.File]::ReadAllBytes($filePath)
            $response.ContentType = $contentType
            $response.ContentLength64 = $content.Length
            $response.StatusCode = 200
            $response.OutputStream.Write($content, 0, $content.Length)
        } else {
            # File not found
            $notFound = "404 - File Not Found: $path"
            $content = [System.Text.Encoding]::UTF8.GetBytes($notFound)
            $response.ContentType = "text/plain"
            $response.ContentLength64 = $content.Length
            $response.StatusCode = 404
            $response.OutputStream.Write($content, 0, $content.Length)
        }
        
        $response.OutputStream.Close()
        
        # Log request
        $timestamp = Get-Date -Format "yyyy-MM-dd HH:mm:ss"
        Write-Host "[$timestamp] $($request.HttpMethod) $($request.Url.LocalPath) - $($response.StatusCode)" -ForegroundColor Gray
    }
} catch {
    Write-Host "Server stopped." -ForegroundColor Yellow
} finally {
    $listener.Stop()
    $listener.Dispose()
}