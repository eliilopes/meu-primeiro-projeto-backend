//Identificador const express
// Atribuição =
//Valor ("express")
const express = require("express")
const router = express.Router() //Faz parte da configuração da rota

const app = express () //Chamando função express
const porta = 3333

     function mostraHora(request, response){
         const data = new Date()
         const hora = data.toLocaleTimeString('pt-BR')
    response.send(hora)
}

function mostraPorta(){
    console.log("Servidor criado e rodando na porta ", porta)
}

app.use(router.get('/hora', mostraHora)) //App responde o verbo GET na rota/ola e chama a função mostraOla

//chamar função > app.listen
//identificador porta > porta
//chamando função sem parenteses > mostraPorta
app.listen (porta,mostraPorta)