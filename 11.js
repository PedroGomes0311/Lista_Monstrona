const prompt = require('prompt-sync')()
let repetir = true
let numeros = 0
let soma = 0

while(repetir == true){
    let pergunta = prompt("deseja somar um numero? ")
    if(pergunta == "sim"){
        numeros += parseInt(prompt("Digite o numero a ser somado "))
        soma ++
    }else{
        repetir = false
    }
}
console.log(`A soma é igual a ${numeros+soma}`)