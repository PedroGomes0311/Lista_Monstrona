const prompt = require('prompt-sync')()

let ano = parseInt(prompt("Quantos anos voce tem? "))
const dia = ano*365

console.log(`Isso equivale a ${dia} dias`)