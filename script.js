function prosesTopUp() {
    const game = document.getElementById("game").value;
    const playerId = document.getElementById("playerId").value;
    const nominal = document.getElementById("nominal").value;
    const hasil = document.getElementById("hasil");

    // Validasi
    if (game === "" || playerId === "" || nominal === "") {
        hasil.innerHTML = "⚠️ Harap lengkapi semua data!";
        hasil.style.color = "yellow";
        return;
    }

    // Nama game
    let namaGame = "";
    if (game === "ml") namaGame = "Mobile Legends";
    else if (game === "ff") namaGame = "Free Fire";
    else if (game === "pubg") namaGame = "PUBG Mobile";

    // Simulasi loading
    hasil.style.color = "white";
    hasil.innerHTML = "⏳ Memproses transaksi...";

    setTimeout(() => {
        hasil.innerHTML = `
            ✅ Transaksi Berhasil!<br><br>
            🎮 Game: ${namaGame} <br>
            🆔 ID: ${playerId} <br>
            💎 Nominal: ${nominal} Diamond <br><br>
            Terima kasih sudah top up!
        `;
        hasil.style.color = "#00ffd5";
    }, 1500);
}function prosesTopUp() {
    const game = document.getElementById("game").value;
    const playerId = document.getElementById("playerId").value;
    const nominal = document.getElementById("nominal").value;
    const pembayaran = document.getElementById("pembayaran").value;
    const hasil = document.getElementById("hasil");

    // Validasi
    if (game === "" || playerId === "" || nominal === "" || pembayaran === "") {
        hasil.innerHTML = "⚠️ Lengkapi semua data dulu!";
        hasil.style.color = "yellow";
        return;
    }

    // Nama game
    let namaGame = "";
    if (game === "ml") namaGame = "Mobile Legends";
    else if (game === "ff") namaGame = "Free Fire";
    else if (game === "pubg") namaGame = "PUBG Mobile";

    // Harga (contoh)
    let harga = 0;
    if (nominal == 10) harga = 3000;
    else if (nominal == 50) harga = 12000;
    else if (nominal == 100) harga = 20000;

    // Format rupiah
    let rupiah = "Rp " + harga.toLocaleString("id-ID");

    // Loading
    hasil.style.color = "white";
    hasil.innerHTML = "⏳ Menghubungkan ke server pembayaran...";

    setTimeout(() => {
        hasil.innerHTML = `
            🧾 Detail Transaksi<br><br>
            🎮 Game: ${namaGame} <br>
            🆔 ID: ${playerId} <br>
            💎 Nominal: ${nominal} Diamond <br>
            💳 Pembayaran: ${pembayaran.toUpperCase()} <br>
            💰 Total: ${rupiah} <br><br>
            
            ⚡ Silakan lakukan pembayaran!<br>
            (Ini masih simulasi ya 😄)
        `;
        hasil.style.color = "#00ffd5";
    }, 1500);
}
function bayarDana() {
    const nomorDana = "085926054478";
    const wa = "62882001246070";

    navigator.clipboard.writeText(nomorDana);

    document.getElementById("notifCopy").innerHTML =
        "✅ Nomor DANA disalin, lanjut kirim bukti ya!";

    let pesan = encodeURIComponent("Saya sudah bayar via DANA, ini bukti nya");
    window.open(`https://wa.me/${wa}?text=${pesan}`, "_blank");
}
