//Função anônima
const saudacao2 = function (nome) {
    console.log(`Tenha um bom dia ${nome}`);
}
saudacao2('Douglas');

//Arrow Function
const saudacao3 = (nome) => {
    console.log(`Tenha um bom dia ${nome}`);
}
saudacao3('Douglas');

//Função anônima Soma2
const soma2 = function (n1, n2){
    return n1 + n2;
}

//Arrow Function de Soma3
const soma3 = (n1, n2) => {
    return n1 + n2;
}

const soma4 = (n1, n2) => n1 + n2;