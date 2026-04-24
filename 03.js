const prompt = require('prompt-sync')()
 
let salario = parseFloat(prompt("Qual seu salario? "))
let aumento = salario*1.15

console.log(`Seu novo salario é igual a ${aumento}`)