const prompt = require('prompt-sync')()

const numero= parseInt(prompt("Qual tabuada voce quer saber? "))
for(let tabuada = 1; tabuada <= 10; tabuada ++){
    console.log(`${numero} x ${ tabuada} = ${numero*tabuada}`)
}