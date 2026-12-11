import {
    necessidades,
    alimentarpet,
    dormirpet,
    brincarpet
} from './necessidades.js';

const esperando = [
    "borboleta",
    "ler",
    "cochilar",
    "cantarolar",
    "observar"
];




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


function esperar() {
    let abacaxi = Math.floor(Math.random() * esperando.length)

    necessidades.fome = Math.max(0, necessidades.fome - 2)
    necessidades.energia = Math.max(0, necessidades.energia - 3)

    necessidades.felicidade = Math.min(100, Math.max(0, necessidades.felicidade + Math.floor(Math.random() * 21) - 10))
    necessidades.tedio = Math.min(100, Math.max(0, necessidades.tedio + Math.floor(Math.random() * 11) - 5))

    return esperando[abacaxi]
}



for (let i = 0; i < 100; i++) {
    console.log("Repetição:", i, decidiracao());
}

