//Identificador const express
// Atribuição =
//Valor ("express")
const express = require("express")

const app = express () //Chamando função express
const porta = 3333

function mostraPorta(){
    console.log("Servidor criado e rodando na porta ", porta)
}
//chamar função > app.listen
//identificador porta > porta
//chamando função sem parenteses > mostraPorta
app.listen (porta,mostraPorta)