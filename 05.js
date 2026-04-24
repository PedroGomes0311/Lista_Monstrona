const prompt = require('prompt-sync')()

const ano = parseInt(prompt("Quando voce nasceu? "))
const idade = 2026 - ano
const resto = 18 - idade

if(idade<18){
    console.log(`Voce ainda tem ${resto} anos pela frente`)
}else{
    console.log("Voce atingiu a maioridade")
}