const prompt = require('prompt-sync')()

let pergunta = parseInt(prompt("Quantas notas deseja inserir? "))
let notas = 0
for(let repetir = 1; repetir <= pergunta; repetir++){
    notas += parseInt(prompt("Digite sua nota: "))
}
console.log(`Sua média é igual a: ${notas/pergunta}`)

