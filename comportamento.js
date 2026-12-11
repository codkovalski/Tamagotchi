import {
    necessidades,
    alimentarpet,
    dormirpet,
    brincarpet
} from './necessidades.js';




function decidiracao() {
    if (necessidades.fome <= 20) {
        return alimentarpet();
    }
    else if (necessidades.energia <= 20) {
        return dormirpet();

    }
    else if (necessidades.tedio >= 75) {
        return brincarpet();
    } else {
        return esperar()
    }
}


const esperando = [
    "borboleta",
    "ler",
    "cochilar",
    "cantarolar",
    "observar"
];






function esperar() {
    let abacaxi = Math.floor(Math.random() * esperando.length)

    return esperando[abacaxi]
}



for (let i = 0; i < 100; i++) {
    console.log("Repetição:", i, decidiracao());
}