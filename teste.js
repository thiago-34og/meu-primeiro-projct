/*const prompt = require("prompt-sync")();

function caixaSupermercado() {
  const produtos = Number(prompt("digite a quantidade de produtos "));
  let total = 0;

  for (let i = 1; i <= produtos; i++) {
    let valor = Number(prompt("digite o valor do produto " + i + ": "));
    total += valor;
  }

  if (total > 100) {
    total = total - total * (10 / 100);
  }
  console.log(`seu valor total é ${total.toFixed(2)}`);
}

caixaSupermercado();*/

const prompt = require("prompt-sync")();

function tabuada() {
  let numero = Number(prompt("digite seu numero : "));
  let numero2 = Number(prompt("digite seu segundo numero : "));
  for (let i = 1; i <= numero2; i++)
    console.log(numero, "x", i, "=", numero * i);
}

tabuada();
