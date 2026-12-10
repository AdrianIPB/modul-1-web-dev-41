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
      return "";
    } else if (this.saldo >= jumlah) {
      this.saldo -= jumlah;
    }
  }

  transfer(jumlah, rekeningTujuan) {
    //method untuk transfer uang.
    if (jumlah > this.saldo) console.log("tidak bisa transfer");
    else if (this.saldo > 0) {
      rekeningTujuan.saldo += jumlah;
      this.saldo -= jumlah;
      return rekeningTujuan.saldo;
    }
  }
}

const daftarBankA = new RekeningBank("001", "Rin", 100000);
const daftarBankB = new RekeningBank("002", "Min", 50000);

// console.log(daftarBank); //output test: RekeningBank {noRek: '001', nama: 'Rin', saldo}
//daftarBank.setorTunai = 20000; //20000 masuk ke parameter jumlah, jadi this.saldo[10000] + 20000.
daftarBankA.tarikTunai = 5000;
console.log(daftarBankA);
daftarBankA.transfer(11000, daftarBankB); //method A transfer uang 2000 ke B.
console.log(daftarBankA.saldo, daftarBankB.saldo);
