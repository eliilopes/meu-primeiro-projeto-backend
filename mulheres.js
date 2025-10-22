//Identificador const express
// Atribuição =
//Valor ("express")
const express = require("express")
const router = express.Router() //Faz parte da configuração da rota

const app = express () //Chamando função express
const porta = 3333

const mulheres =[
    {
        nome: 'Simara Conceição',
        imagem: 'https://simaraconceicao.com/wp-content/uploads/2021/05/WhatsApp-Image-2021-03-09-at-15.56.21-1.jpeg',
        minibio: 'Desenvolvedora e Instrutora'
   },
{
        nome: 'Iana Chan',
        imagem: 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTvgjyLxzz104jklmnAZjc3Ag3oSwwGEE0NgCGeRXC5QqQt7qc0svdk4fE30xPOg8Z_iT9YAGZkl3HhZFSnkqE8ntSju7resAL5rUEZ793_4w',
        minibio: 'Fundadora da @programaria, iniciativa para aumentar diversidade de gênero na tecnologia. Vem aprender a programar!'
}
]    
     function mostraMulheres(request, response){
    response.json(mulheres)
}

function mostraPorta(){
    console.log("Servidor criado e rodando na porta ", porta)
}

app.use(router.get('/mulheres', mostraMulheres)) //App responde o verbo GET na rota/ola e chama a função mostraOla

//chamar função > app.listen
//identificador porta > porta
//chamando função sem parenteses > mostraPorta
app.listen (porta,mostraPorta)