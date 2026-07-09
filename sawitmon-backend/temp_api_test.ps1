$base = "http://127.0.0.1:8000/api"
function PostJson($uri, $body, $token = $null) {
    $headers = @{}
    if ($token) { $headers['Authorization'] = 'Bearer ' + $token }
    Invoke-RestMethod -Uri $uri -Method Post -ContentType 'application/json' -Body ($body | ConvertTo-Json -Depth 10) -Headers $headers -ErrorAction Stop
}
function GetJson($uri, $token = $null) {
    $headers = @{}
    if ($token) { $headers['Authorization'] = 'Bearer ' + $token }
    Invoke-RestMethod -Uri $uri -Method Get -Headers $headers -ErrorAction Stop
}
try {
    Write-Host '--- LOGIN PETANI ---'
    $petani = PostJson "$base/auth/login" @{email='petani@example.com'; password='secret123'}
    Write-Host 'PETANI MESSAGE:' $petani.message
    Write-Host 'PETANI TOKEN LEN:' $petani.data.token.Length

    Write-Host '--- LOGIN PEMILIK ---'
    $pemilik = PostJson "$base/auth/login" @{email='pemilik@example.com'; password='secret123'}
    Write-Host 'PEMILIK MESSAGE:' $pemilik.message
    Write-Host 'PEMILIK TOKEN LEN:' $pemilik.data.token.Length

    Write-Host '--- GET BLOK KEBUN (PETANI) ---'
    $blok = GetJson "$base/blok-kebun" $petani.data.token
    Write-Host 'BLOK COUNT:' $blok.data.Count

    Write-Host '--- CREATE PEMUPUKAN ---'
    $pemupukan = PostJson "$base/pemupukan" @{jenis='NPK'; jumlah=20; blok='Blok A'; tanggal=(Get-Date -Format yyyy-MM-dd); catatan='Demo petani'} $petani.data.token
    Write-Host 'PEMUPUKAN CREATED ID:' $pemupukan.data.id

    Write-Host '--- CREATE PENYIRAMAN ---'
    $penyiraman = PostJson "$base/penyiraman" @{blok='Blok A'; kondisi='Basah'; tanggal=(Get-Date -Format yyyy-MM-dd); catatan='Demo penyiraman'} $petani.data.token
    Write-Host 'PENYIRAMAN CREATED ID:' $penyiraman.data.id

    Write-Host '--- CREATE PANEN ---'
    $panen = PostJson "$base/panen" @{blok='Blok A'; jumlah=7; tanggal=(Get-Date -Format yyyy-MM-dd); catatan='Demo panen'} $petani.data.token
    Write-Host 'PANEN CREATED ID:' $panen.data.id

    Write-Host '--- DASHBOARD PEMILIK ---'
    $dashboard = GetJson "$base/dashboard" $pemilik.data.token
    Write-Host 'DASHBOARD DATA:'
    $dashboard.data | ConvertTo-Json -Depth 5 | Write-Host

    Write-Host '--- GRAFIK PANEN PEMILIK ---'
    $grafik = GetJson "$base/grafik/panen" $pemilik.data.token
    $grafik.data | ConvertTo-Json -Depth 5 | Write-Host

    Write-Host '--- RIWAYAT PANEN PEMILIK ---'
    $riwayat = GetJson "$base/riwayat?jenis=panen" $pemilik.data.token
    Write-Host 'RIWAYAT PANEN COUNT:' $riwayat.data.Count

    Write-Host '--- DEMO SELESAI ---'
} catch {
    Write-Host 'ERROR:' $_.Exception.Message
    if ($_.Exception.Response) {
        $response = $_.Exception.Response | ConvertTo-Json -Depth 5
        Write-Host 'RESPONSE:' $response
    }
    exit 1
}
