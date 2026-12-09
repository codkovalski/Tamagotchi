let fome = 50;
let energia = 15;
let felicidade = 50;
let tedio = 50


let sociabilidade = 50;
let teimosia = 50;
let curiosidade = 50;


function alimentarpet() {
    fome = Math.min(100, fome + 25)
    energia = Math.min(100, energia + 3)
    felicidade = Math.min(100, felicidade + 3)
    tedio = Math.max(0, tedio - 5)
    return { mensagem: 'pet comeu', fome, energia, felicidade, tedio }
}




function dormirpet() {
    fome = Math.max(0, fome - 10)
    energia = Math.min(100, energia + 20);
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




function decidiracao() {
    if (fome <= 20) {
        return alimentarpet();
    }
    else if (energia <= 20) {
        return dormirpet();

    }
    else {
        let resultado = brincarpet();
        return resultado;
    }
}


function interagir() {

    if (Math.floor(Math.random() * 100) + 1 <= sociabilidade / 2) {

        return {mensagem:'ignoradooooooooooooo' };
    } else {

        sociabilidade = Math.min(100, sociabilidade + 4);
        return {mensagem:'interagido'}
    }

}


console.log(interagir());
console.log("Sociabilidade:", sociabilidade);
// for (let i = 0; i < 10; i++) {
//     console.log("Repetição:", i, decidiracao());
// }




// Tamagotchi/
// ├── necessidades.js
// ├── comportamento.js
// ├── personalidade.js
// └── teste.js


// Arquivo	Responsabilidade
// necessidades.js	Comer, dormir, brincar e repousar.
// comportamento.js	Decidir ações, interagir e escolher o que fazer.
// personalidade.js	Alterar sociabilidade, curiosidade e teimosia.
// teste.js	Executar o programa e testar as mecânicas.