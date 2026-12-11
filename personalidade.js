export const personalidade = {
sociabilidade:50 ,
 teimosia: 50,
 curiosidade: 50
};



export function interagir() {

    if (Math.floor(Math.random() * 100) + 1 <= personalidade.sociabilidade / 2) {

        return {mensagem:'ignorado' };
    } else {

        personalidade.sociabilidade = Math.min(100, personalidade.sociabilidade + 4);
        return {mensagem:'interagido'}
    }

}