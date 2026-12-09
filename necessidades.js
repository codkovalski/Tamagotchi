const necessidades = {
    fome: 50,
    energia: 15,
    felicidade: 50,
    tedio: 50
};







function alimentarpet() {
    necessidades.fome = Math.min(100, necessidades.fome + 25)
    necessidades.energia = Math.min(100, necessidades.energia + 3)
    necessidades.felicidade = Math.min(100, necessidades.felicidade + 3)
    necessidades.tedio = Math.max(0, necessidades.tedio - 5)
return {
    mensagem: 'pet comeu',
    fome: necessidades.fome,
    energia: necessidades.energia,
    felicidade: necessidades.felicidade,
    tedio: necessidades.tedio
};
}




function dormirpet() {
    fome = Math.max(0, fome - 10)
necessidades.energia = Math.min(100, necessidades.energia + 20);
    felicidade = Math.max(0, felicidade - 10)
    tedio = Math.min(100, tedio + 10)
    return { mensagem: 'pet dormiu ', fome, energia, felicidade, tedio };
}



function brincarpet() {
    if (energia < 20) {
        return { mensagem: "estou cansado", energia };
    } else if (fome < 20) {
        return { mensagem: "estou com fome", fome }
    } else {
        fome = Math.max(0, fome - 10)
        energia = Math.max(0, energia - 15)
        felicidade = Math.min(100, felicidade + 15)
        tedio = Math.max(0, tedio - 15)
        return { mensagem: "pet brincou ", felicidade, energia, fome, tedio }
    }
}

module.exports = {
    alimentarpet,
    dormirpet,
    brincarpet,
    fome,
    energia
};