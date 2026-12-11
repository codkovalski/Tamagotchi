export const necessidades = {
    fome: 50,
    energia: 15,
    felicidade: 50,
    tedio: 50
};

export function alimentarpet() {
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




export function dormirpet() {
    necessidades.fome = Math.max(0, necessidades.fome - 10);
    necessidades.energia = Math.min(100, necessidades.energia + 20);
    necessidades.felicidade = Math.max(0, necessidades.felicidade - 10)
    necessidades.tedio = Math.min(100, necessidades.tedio + 10)
    return {
        mensagem: 'pet dormiu',
        fome: necessidades.fome,
        energia: necessidades.energia,
        felicidade: necessidades.felicidade,
        tedio: necessidades.tedio
    };
}



export function brincarpet() {
    if (necessidades.energia < 20) {
        return { mensagem: "estou cansado", energia: necessidades.energia };
    } else if (necessidades.fome < 20) {
        return { mensagem: "estou com fome", fome: necessidades.fome }
    } else {
        necessidades.fome = Math.max(0, necessidades.fome - 10)
        necessidades.energia = Math.max(0, necessidades.energia - 15)
        necessidades.felicidade = Math.min(100, necessidades.felicidade + 15)
        necessidades.tedio = Math.max(0, necessidades.tedio - 15)
        return {
            mensagem: "pet brincou ",
            felicidade: necessidades.felicidade,
            energia: necessidades.energia,
            fome: necessidades.fome,
            tedio: necessidades.tedio
        }
    }
}
