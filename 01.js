const prompt = require('prompt-sync')()

const nota1 = parseFloat(prompt("Digite sua primeira nota "))
const nota2 = parseFloat(prompt("Digite sua segunda nota "))
const média = (nota1+nota2)/2

console.log(`Sua média é igual a ${média}`)