const prompt = require('prompt-sync')()

const estudante = prompt("Voce é estudante? ")
const idoso = prompt("Voce tem mais de 60 anos?")

if(estudante == "Sim"|| idoso == "Sim"){
    console.log("Aplicaremos o desconto")
}else{
    console.log("Valor normal a se pagar, sem desconto")
}