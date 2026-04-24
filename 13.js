const prompt = require('prompt-sync')()

let repetir = true 

 while(repetir == true){
    let pergunta = parseInt(prompt("Digite um numero de 0 a 10? "))
    if(pergunta > 10 ){
    }else{
        repetir = false
    }
 }
 console.log(`Obrigado pela participação`)