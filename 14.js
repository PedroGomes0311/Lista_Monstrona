const prompt = require('prompt-sync')()

const fatoraçao = parseInt(prompt("Digite o numero a ser fatorado: "))
const resultado= 1

for(let contador = fatoraçao; contador >= 1; contador--){
    console.log(`${resultado*contador}`)
}