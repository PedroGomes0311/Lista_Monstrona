const prompt = require('prompt-sync')()

const nota = parseFloat(prompt("Qual a sua nota final? "))
const frequencia = parseInt(prompt("Digite sua frequencia final "))

if(nota<=10 && nota>=7){
    if(frequencia<= 100 && frequencia>= 75){
        console.log("voce passou")
    }else{
        console.log("voce reprovou por falta")
    }
}else{
    console.log("voce reprovou por nota")
}
