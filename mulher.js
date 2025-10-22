//Identificador const express
// Atribuição =
//Valor ("express")
const express = require("express")
const router = express.Router() //Faz parte da configuração da rota

const app = express () //Chamando função express
const porta = 3333

function mostraMulher(request, response){
    response.json({
        nome: 'Simara Conceição',
        imagem: 'https://simaraconceicao.com/wp-content/uploads/2021/05/WhatsApp-Image-2021-03-09-at-15.56.21-1.jpeg',
        minibio: 'Desenvolvedora e Instrutora'
   })}

function mostraPorta(){
    console.log("Servidor criado e rodando na porta ", porta)
}

app.use(router.get('/mulher', mostraMulher)) //App responde o verbo GET na rota/ola e chama a função mostraOla

//chamar função > app.listen
//identificador porta > porta
//chamando função sem parenteses > mostraPorta
app.listen (porta,mostraPorta)