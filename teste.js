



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



// for (let i = 0; i < 10; i++) {
//     console.log("Repetição:", i, decidiracao());
// }



// Arquivo	Responsabilidade
// necessidades.js	Comer, dormir, brincar e repousar.
// comportamento.js	Decidir ações, interagir e escolher o que fazer.
// personalidade.js	Alterar sociabilidade, curiosidade e teimosia.
// teste.js	Executar o programa e testar as mecânicas.


