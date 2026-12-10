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
    if (this.saldo < jumlah) {
      console.log("Saldo tidak mencukupi");
    } else {
      this.saldo -= jumlah;
    }
  }

  transferTunai(jumlah, rekeningTujuan) {
    for (let i = 0; i < rekeningTujuan.length; i++) {
      rekeningTujuan[i].saldo += this.saldo;
    }
  }
}

const daftarBank = new RekeningBank("001", "Rin", 10000);

// console.log(daftarBank); //output test: RekeningBank {noRek: '001', nama: 'Rin', saldo}

//daftarBank.setorTunai = 20000; //20000 masuk ke parameter jumlah, jadi this.saldo[10000] + 20000.
daftarBank.tarikTunai = 20000;
console.log(daftarBank);
