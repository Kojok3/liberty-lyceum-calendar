# Simple PowerShell HTTP Server for Liberty Calendar
param(
    [int]$Port = 8080
)

# Get the current directory
$DocumentRoot = Get-Location

# Create HTTP listener
$listener = New-Object System.Net.HttpListener
$listener.Prefixes.Add("http://+:$Port/")

try {
    $listener.Start()
    Write-Host "Liberty Calendar Server Started!" -ForegroundColor Green
    Write-Host "Access locally: http://localhost:$Port" -ForegroundColor Yellow
    Write-Host "Press Ctrl+C to stop the server" -ForegroundColor Red
    Write-Host ""

    while ($listener.IsListening) {
        # Wait for request
        $context = $listener.GetContext()
        $request = $context.Request
        $response = $context.Response
        
        # Get requested path
        $path = $request.Url.LocalPath.TrimStart('/')
        if ($path -eq "" -or $path -eq "/") {
            $path = "index.html"
        }
        
        # Full file path
        $filePath = Join-Path $DocumentRoot $path
        
        Write-Host "$(Get-Date -Format 'HH:mm:ss') - Request: $($request.HttpMethod) $($request.Url.LocalPath)" -ForegroundColor Gray
        
        if (Test-Path $filePath -PathType Leaf) {
            # File exists, serve it
            $content = [System.IO.File]::ReadAllBytes($filePath)
            
            # Set content type based on file extension
            $extension = [System.IO.Path]::GetExtension($filePath).ToLower()
            switch ($extension) {
                ".html" { $response.ContentType = "text/html" }
                ".css"  { $response.ContentType = "text/css" }
                ".js"   { $response.ContentType = "application/javascript" }
                ".json" { $response.ContentType = "application/json" }
                ".png"  { $response.ContentType = "image/png" }
                ".jpg"  { $response.ContentType = "image/jpeg" }
                ".gif"  { $response.ContentType = "image/gif" }
                ".ico"  { $response.ContentType = "image/x-icon" }
                default { $response.ContentType = "application/octet-stream" }
            }
            
            $response.StatusCode = 200
            $response.ContentLength64 = $content.Length
            $response.OutputStream.Write($content, 0, $content.Length)
        } else {
            # File not found
            $response.StatusCode = 404
            $errorHtml = "<!DOCTYPE html><html><head><title>404 - Not Found</title></head><body><h1>404 - File Not Found</h1><p>The requested file was not found.</p><p><a href='/'>Go back to Liberty Calendar</a></p></body></html>"
            $content = [System.Text.Encoding]::UTF8.GetBytes($errorHtml)
            $response.ContentType = "text/html"
            $response.ContentLength64 = $content.Length
            $response.OutputStream.Write($content, 0, $content.Length)
        }
        
        $response.Close()
    }
} catch {
    Write-Host "Error: $($_.Exception.Message)" -ForegroundColor Red
} finally {
    if ($listener.IsListening) {
        $listener.Stop()
    }
    Write-Host "Server stopped." -ForegroundColor Yellow
}