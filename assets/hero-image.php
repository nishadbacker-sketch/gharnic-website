<?php
// Serve the original uploaded PNG without re-encoding or altering the artwork.
$encoded = '';
for ($i = 0; $i < 15; $i++) {
    $part = file_get_contents(__DIR__ . '/hero-parts/' . sprintf('%02d', $i) . '.b64');
    if ($part === false) { http_response_code(503); exit; }
    $encoded .= $part;
}
$image = base64_decode($encoded, true);
if ($image === false || substr($image, 0, 8) !== "\x89PNG\r\n\x1a\n") { http_response_code(503); exit; }
header('Content-Type: image/png');
header('Cache-Control: public, max-age=86400');
header('Content-Length: ' . strlen($image));
echo $image;
