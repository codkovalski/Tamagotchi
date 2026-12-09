
let sociabilidade = 50;
let teimosia = 50;
let curiosidade = 50;









function interagir() {

    if (Math.floor(Math.random() * 100) + 1 <= sociabilidade / 2) {

        return {mensagem:'ignoradooooooooooooo' };
    } else {

        sociabilidade = Math.min(100, sociabilidade + 4);
        return {mensagem:'interagido'}
    }

}
