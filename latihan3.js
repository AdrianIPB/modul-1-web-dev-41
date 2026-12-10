class RekeningBank {
  nomorRekening = "";
  nama = "";
  saldo = 0;

  constructor(nomorRekening, nama, saldo) {
    this.nomorRekening = nomorRekening;
    this.nama = nama;
    this.saldo = saldo;
  }

  set setorTunai(jumlah) {
    this.saldo += jumlah;
  }

  set tarikTunai(jumlah) {
    this.saldo -= jumlah;
  }

  transferTunai(jumlah, rekeningTujuan) {}
}

const daftarBank = new RekeningBank("001", "Rin", 10000);

// console.log(daftarBank); //output test: RekeningBank {noRek: '001', nama: 'Rin', saldo}

daftarBank.setorTunai = 20000; //20000 masuk ke parameter jumlah, jadi this.saldo[10000] + 20000.

console.log(daftarBank);
