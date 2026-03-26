const idade = 38;

if (idade > 17) {
    console.log('Você é um Adulto')
            //True     e     True
} else if (idade >= 12 && idade < 18) {
    console.log('Você é um adolescente')
} else  {
    console.log('Você é uma criança')
}

//Operador ternário
let tema = 'dark';
let corFundo;
if (tema == 'dark') {
    corFundo = 'preto';
} else {
    corFundo = 'branco';
}
//condição       se Verdadeira    senão
tema == 'dark' ? corFundo = 'preto' : corFundo = 'branco';

