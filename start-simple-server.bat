@echo off
echo Starting simple HTTP server...
echo.
echo Your calendar will be available at:
echo   http://10.195.90.166:3000
echo.
echo On your phone, open browser and go to:
echo   http://10.195.90.166:3000
echo.
echo Press Ctrl+C to stop the server
echo.

cd /d "%~dp0"
if exist "C:\Program Files\nodejs\node.exe" (
    "C:\Program Files\nodejs\node.exe" -e "const http=require('http'),fs=require('fs'),path=require('path');http.createServer((req,res)=>{let file=req.url==='/'?'/index.html':req.url;let filePath=path.join(__dirname,file);fs.readFile(filePath,(err,data)=>{if(err){res.writeHead(404);res.end('404 Not Found');return;}let ext=path.extname(filePath);let contentType='text/html';if(ext==='.css')contentType='text/css';if(ext==='.js')contentType='application/javascript';res.writeHead(200,{'Content-Type':contentType});res.end(data);});}).listen(3000,'0.0.0.0',()=>console.log('Server running on port 3000'));"
) else (
    powershell -ExecutionPolicy Bypass -Command "& { $listener = New-Object System.Net.HttpListener; $listener.Prefixes.Add('http://*:3000/'); $listener.Start(); Write-Host 'Server running on port 3000'; while ($true) { $context = $listener.GetContext(); $request = $context.Request; $response = $context.Response; $path = $request.Url.LocalPath; if ($path -eq '/') { $path = '/index.html' }; $filePath = Join-Path $PWD $path.TrimStart('/'); if (Test-Path $filePath) { $content = [System.IO.File]::ReadAllBytes($filePath); $response.ContentLength64 = $content.Length; $response.OutputStream.Write($content, 0, $content.Length); } else { $response.StatusCode = 404; }; $response.OutputStream.Close(); } }"
)