let daftarKursi = JSON.parse(localStorage.getItem("kursiPuskesmas")) || [null, null, null, null, null];

function simpanData() {
  localStorage.setItem("kursiPuskesmas", JSON.stringify(daftarKursi));
}

function tampilkanPesan(pesan) {
  console.log(pesan);
}

function cekKursiKosong() {
  let statusKursi = [];

  daftarKursi.forEach((kursi, index) => {
    let nomorKursi = index + 1;
    if (kursi === null) {
      statusKursi.push(`Kursi ${nomorKursi}: kosong`);
    } else {
      statusKursi.push(`Kursi ${nomorKursi}: ${kursi}`);
    }
  });

  let apakahAdaKursiKosong = daftarKursi.some(kursi => kursi === null);

  if (!apakahAdaKursiKosong) {
    tampilkanPesan("⚠️ Semua kursi sudah terisi!");
  } else {
    tampilkanPesan("✅ Status Kursi:");
    statusKursi.forEach(k => tampilkanPesan(k));
  }
}

function pilihKursi() {
  let nama = document.getElementById("namaPasien").value.trim();
  let kursi = Number(document.getElementById("nomorKursi").value);

  if (!nama || isNaN(kursi)) {
    tampilkanPesan("❌ Nama dan nomor kursi wajib diisi!");
    return;
  }

  if (kursi < 1 || kursi > 5) {
    tampilkanPesan("❌ Nomor kursi hanya dari 1 sampai 5!");
    return;
  }

  let indexKursi = kursi - 1;

  if (daftarKursi.includes(nama)) {
    tampilkanPesan(`❌ Pasien ${nama} sudah terdaftar!`);
    return;
  }

  if (daftarKursi[indexKursi] !== null) {
    tampilkanPesan(`❌ Kursi ${kursi} sudah terisi!`);
    return;
  }

  daftarKursi[indexKursi] = nama;
  tampilkanPesan(`✅ ${nama} berhasil mendaftar di kursi ${kursi}`);
  simpanData();
  cekKursiKosong();
}

function panggilPasien() {
  let nama_1 = document.getElementById("panggil").value.trim();
  let indexKursi = daftarKursi.indexOf(nama_1);

  if (!nama_1) {
    tampilkanPesan("❌ Masukkan nama pasien!");
    return;
  }

  if (indexKursi === -1) {
    tampilkanPesan(`❌ Pasien ${nama_1} tidak ditemukan!`);
    return;
  }

  daftarKursi[indexKursi] = null;
  tampilkanPesan(`📢 Memanggil pasien ${nama_1} dari kursi ${indexKursi + 1}`);
  simpanData();
  cekKursiKosong();
}

// Tampilkan status saat halaman pertama dibuka
cekKursiKosong();
