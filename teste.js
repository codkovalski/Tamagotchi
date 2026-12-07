let energia = 55;
let fome = 50;
let felicidade = 50;
let tedio  = 50



function alimentarpet() {
    fome = Math.min(100, fome + 25)
    tedio =Math.max(0, tedio -5)
    return fome
}
function dormirpet() {
    energia = Math.min(100, energia + 20);
    fome = Math.max(0, fome - 10)
    tedio=Math.min(100, tedio + 10)
    return { energia, fome};
}
function brincarpet() {
    if (energia < 20) {
        return { mensagem: "estou cansado", energia };
    } else if (fome < 20) {
        return { mensagem: "estou com fome", fome }
    } else {
        felicidade = Math.min(100, felicidade + 15 )
        energia = Math.max(0, energia - 5)
        fome = Math.max(0, fome - 10)
        tedio = Math.max(0, tedio -15)
        return { felicidade, energia, fome }
    }
}

//  console.log('pet dormindo', domirpet());
// console.log('pet alimentado', alimentarpet())
// console.log('brincado com o pet', brincarpet())

function decidiracao() {
    if (fome <= 20) {
        alimentarpet()
        return { mensagem: "pet comeu, fome + 15", fome };
    }
    else if (energia <= 20) {
        dormirpet()
        return { mensagem: "pet dormiu , energia +20", energia }
    }
    else {
        brincarpet()
        return { mensagem: "pet esta bem, pet foi brincar", energia, fome, felicidade }
    }
}


// Ação	Alteração da fome
// Brincar	        -15
// Dormir	        -20
// Comer	        +20





for (let i = 0; i < 10; i++) {
    console.log("Repetição:", i, decidiracao());
}


// console.log('pet decide ', decidiracao())
