
/*const valor = 40;
let desconto = 10;

if (valor > 100){
     const resultado = valor * desconto / 100
    console.log(`o seu desconto é de ${resultado} reais`);
}
else if (valor > 50 && valor <= 100){
    desconto = 5
    const resultado2 = valor * desconto / 100
    console.log(`seu desconto é de ${resultado2} reais`);
}
else {
    console.log("sem desconto");
}*/



const prompt = require("prompt-sync")();

const idade = Number(prompt("digite sua idade : "));
const possuiCadrasto = prompt("possui cadastro ? ");
const nivelDeAcesso = Number(prompt("escolha seu nivel de acesso :"));


if (idade < 18){
    console.log("acesso negado: usuario menor de idade.");}

 else if (possuiCadrasto !== "sim"){
    console.log("acesso negado: usuario sem cadastro.".toLocaleLowerCase());
}
else {
  if (nivelDeAcesso === 1) {
    console.log("acesso ao modo basico liberado") }

    else if(nivelDeAcesso === 2) 
     {console.log("acesso ao modo intermediario liberado");}

    else if (nivelDeAcesso === 3){
        console.log("acesso ao modo avançado liberado");
    }
    else{console.log("nivel invalido");}
}






    


    















