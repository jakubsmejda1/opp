//1. úkol

class obdelnik {
    //hodnoty
    stranaA;
    stranaB;
    //constructor
    constructor(stranaA, stranaB) {
        this.stranaA = stranaA;
        this.stranaB = stranaB;
    }
    //metody
    obsah() {
        return this.stranaA * this.stranaB;
    }
    obvod() {
        return 2 * (this.stranaA + this.stranaB);
    }
    jeCtverec() {
        return this.stranaA === this.stranaB;
    }
}

//2. úkol

class bankovniUcet {
    //hodnoty
    majitel;
    zustatek;
    //constructor
    constructor(majitel, zustatek) {
        this.majitel = majitel;
        this.zustatek = zustatek;
        this.cisloUctu = Math.floor(Math.random() * 10000000000) + "/" + 3230;
    }
    //metody
    vlozit(vklad) {
        if (vklad < 0) {
            throw new Error("Vklad nemůže být záporný.");
        } else {
            this.zustatek += vklad;
        }
    }
    vybrat(vyber) {
        if (vyber > this.zustatek) {
            //chyba
            throw new Error("Nedostatek prostředků na účtu.");
        }
        else {
            this.zustatek -= vyber;
        }
    }
}
const ucet1 = new bankovniUcet("50cent", 1)
console.log(ucet1.cisloUctu)

//3. úkol

class skladoveZasoby {
    //hodnoty
    nazevZbozi;
    pocetKusu;
    cenaZaKus;
    //constructor
    constructor(nazevZbozi, pocetKusu, cenaZaKus) {
        this.nazevZbozi = nazevZbozi;
        if (pocetKusu < 0) {
            throw new Error("Počet kusů nemůže být záporný.");
        }
        else {
        this.pocetKusu = pocetKusu;
        }
        if (cenaZaKus < 0) {
            throw new Error("Cena za kus nemůže být záporná.");
        }
        else {
        this.cenaZaKus = cenaZaKus;
        }
    }
    //metody
    prodat(mnozstvi) {
        if (mnozstvi > this.pocetKusu) {
            //chyba
            throw new Error("Nedostatek zboží na skladě.");
        }
        else {
            this.pocetKusu -= mnozstvi;
        }
    }
    vratCelkovouHodnotu() {
        return this.pocetKusu * this.cenaZaKus;
    }
    doplnitSklad(mnozstvi) {
        this.pocetKusu += mnozstvi;
    }
}

//4. úkol

class zkousenizak {
    //hodnoty
    jmeno;
    soucetZnamek;
    pocetZnamek;
    //constructor
    constructor(jmeno) {
        this.jmeno = jmeno;
        this.soucetZnamek = 0;
        this.pocetZnamek = 0;
    }
    //metody
    pridejznamku(znamka) {
        if(znamka < 1 || znamka > 5) {
            throw new Error("Znamka musí být mezi 1 a 5.");
        }
        else {
            this.soucetZnamek += znamka;
            this.pocetZnamek++;
        }
    }
    vypocitejPrumer() {
        if (this.pocetZnamek === 0) {
            throw new Error("Nelze vypočítat průměr, protože nebyly přidány žádné známky.");
        }
        else {
            return this.soucetZnamek / this.pocetZnamek;
        }
    }
}