const prompt = require('prompt-sync')()

let limite = parseInt(prompt("Digite o numero limite: "))

for(let i = 0; i<= limite; i++){
    if(i % 2 == 0){
        console.log(i)
    }
}

