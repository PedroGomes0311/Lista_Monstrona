const prompt = require('prompt-sync')()
const numero = parseInt(prompt("Digite o numero escolhido "))

if(numero % 2 ==0){
    console.log("Seu numero é par")
}else{
    console.log("Seu numero é impar")
}

// numero % 2 == 0