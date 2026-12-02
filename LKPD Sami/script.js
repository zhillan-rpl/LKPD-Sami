const form = document.getElementById("formVoucher");

form.addEventListener("submit", function(event) {
  event.preventDefault();

  const nama = document.getElementById("nama").value.trim();
  const namaKapital = nama.toUpperCase();
  const kelas = document.getElementById("kelas").value.trim();
  const kode = document.getElementById("kode").value.trim();

  const harga = Number(document.getElementById("voucher").value);
  const jumlah = Number(document.getElementById("jumlah").value);
  const bayar = Number(document.getElementById("bayar").value);

  const subtotal = harga * jumlah;
  const diskon = subtotal * 5 / 100;
  const admin = 1000;
  const total = subtotal - diskon + admin;
  const kembalian = bayar - total;

  const rupiah = angka =>
    "Rp" + angka.toLocaleString("id-ID");

  const jenisVoucher =
    document.getElementById("voucher")
    .selectedOptions[0].text.toLowerCase();

  const kodeTransaksi = "SV-" + kode;

  document.getElementById("struk").innerHTML = `
    <h2>Struk Pembayaran</h2>
    <table>
      <tr><td>Nama</td><td>${namaKapital}</td></tr>
      <tr><td>Kelas</td><td>${kelas}</td></tr>
      <tr><td>Kode</td><td>${kodeTransaksi}</td></tr>
      <tr><td>Voucher</td><td>${jenisVoucher}</td></tr>
      <tr><td>Harga</td><td>${rupiah(harga)}</td></tr>
      <tr><td>Jumlah</td><td>${jumlah}</td></tr>
      <tr><td>Subtotal</td><td>${rupiah(subtotal)}</td></tr>
      <tr><td>Diskon 5%</td><td>${rupiah(diskon)}</td></tr>
      <tr><td>Administrasi</td><td>${rupiah(admin)}</td></tr>
      <tr><td>Total Pembayaran</td><td>${rupiah(total)}</td></tr>
      <tr><td>Uang Bayar</td><td>${rupiah(bayar)}</td></tr>
      <tr><td>Kembalian</td><td>${rupiah(kembalian)}</td></tr>
    </table>
    <p style="text-align:center">
      Terima kasih telah membeli voucher!
    </p>
  `;

  console.log("=== SMART VOUCHER ===");
  console.log("Nama:", namaKapital);
  console.log("Jumlah karakter:", nama.length);
  console.log("Voucher:", jenisVoucher);
  console.log("Harga:", harga, typeof harga);
  console.log("Jumlah:", jumlah, typeof jumlah);
  console.log("Nama:", nama, typeof nama);
  console.log("Subtotal:", subtotal);
  console.log("Diskon:", diskon);
  console.log("Total:", total);
  console.log("Kembalian:", kembalian);
});