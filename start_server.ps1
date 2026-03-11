$port = 8000;
$path = "c:\Users\Turi\Desktop\121\NEW\122NEW.html";
$listener = New-Object System.Net.HttpListener;
$listener.Prefixes.Add("http://+:$port/");
$listener.Start();
Write-Host "Listening on port $port...";

while ($listener.IsListening) {
    $context = $listener.GetContext();
    $response = $context.Response;
    $request = $context.Request;
    Write-Host "Received request for $($request.Url.LocalPath)";

    if ($request.Url.LocalPath -eq "/") {
        $filePath = $path;
    } else {
        $filePath = "c:\Users\Turi\Desktop\121\NEW\$($request.Url.LocalPath -replace "/", "\")";
    }

    if (Test-Path $filePath) {
        $buffer = [System.IO.File]::ReadAllBytes($filePath);
        $response.ContentType = (Get-Item $filePath).Extension switch (
            {".html"} { "text/html"; break }
            {".css"} { "text/css"; break }
            {".js"} { "application/javascript"; break }
            {".png"} { "image/png"; break }
            Default { "application/octet-stream" }
        );
        $response.ContentLength64 = $buffer.Length;
        $response.OutputStream.Write($buffer, 0, $buffer.Length);
    } else {
        $response.StatusCode = 404;
        $buffer = [System.Text.Encoding]::UTF8.GetBytes("404 Not Found");
        $response.ContentLength64 = $buffer.Length;
        $response.OutputStream.Write($buffer, 0, $buffer.Length);
    }
    $response.Close();
}