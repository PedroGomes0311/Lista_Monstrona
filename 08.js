const prompt = require('prompt-sync')()

const senha = 1234
const login = parseInt(prompt("Coloque sua senha: "))

if(login == senha){
    console.log("Acesso aceito,seja bem-vindo")
}else{
    console.log("acesso negado")
}