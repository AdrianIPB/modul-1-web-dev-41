//2. ARRAY AND FUNCTION.

// A.

function evaluasiPenjualan(dataHarian) {
  let total = 0;
  let average = 0;
  let hariSepi = [];

  for (let i = 0; i < dataHarian.length; i++) {
    total += dataHarian[i];
  }
  average = total / dataHarian.length;

  for (let i = 0; i < dataHarian.length; i++) {
    if (average > dataHarian[i]) {
      hariSepi.push(i + 1);
    }
  }

  return `Total: ${total}, rata-rata: ${average.toFixed(2)}, hariSepi: ${hariSepi}`;
}

console.log(evaluasiPenjualan([40, 55, 30, 60, 75, 90, 50]));
//total: 400, avg: 57.14, hariSepi: [1, 2, 3, 7]

// B.

const seleksiBeasiswa = (daftarMahasiswa) => {
  let chosenMahasiswa = [];

  for (let i = 0; i < daftarMahasiswa.length; i++) {
    if (
      daftarMahasiswa[i].ipk >= 3.25 &&
      daftarMahasiswa[i].penghasilanOrtu <= 5000000 &&
      daftarMahasiswa[i].beasiswaLain === false
    ) {
      chosenMahasiswa.push(daftarMahasiswa[i].nama);
    }
  }
  return chosenMahasiswa;
};

const pendaftar = [
  { nama: "Zaki", ipk: 3.5, penghasilanOrtu: 4000000, beasiswaLain: false },
  { nama: "Budi", ipk: 3.1, penghasilanOrtu: 3000000, beasiswaLain: false },
  { nama: "Andi", ipk: 3.8, penghasilanOrtu: 4500000, beasiswaLain: false },
  { nama: "Siti", ipk: 3.9, penghasilanOrtu: 3500000, beasiswaLain: true },
];

const pendaftar2 = [
  { nama: "Koru", ipk: 3.3, penghasilanOrtu: 2000000, beasiswaLain: false },
  { nama: "Davis", ipk: 3.0, penghasilanOrtu: 4200000, beasiswaLain: false },
];

console.log(seleksiBeasiswa(pendaftar2));
