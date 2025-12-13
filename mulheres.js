//Identificador const express
// Atribuição =
//Valor ("express")
const express = require("express") //Aqui estou iniciando o express
const router = express.Router() //Aqui estou configurando a primeira parte da rota
//const {v4: uuidv4} = require ('uuid') //aqui estou chamando função de criar ID automático

const cors = require ('cors')//Aqui estou trazendo o pacote cors que permite consumir essa api no front end

const conectaBancoDeDados = require('./bancoDeDados') //Ligando ao arquivo banco de dados 
conectaBancoDeDados() //chamando a função que conecta o banco de dados

const Mulher = require('./mulherModel')


const app = express () //Aqui estou chamando função express
app.use(express.json())
app.use(cors()) //Liberando api para ser usada a partir do front end

const porta = 3333 //aqui estou criando a porta



//GET
     async function mostraMulheres(request, response){
        try {
            const mulheresVindasDoBancoDeDados = await Mulher.find()
            response.json(mulheresVindasDoBancoDeDados)
        }catch (erro){
            console.log(erro)
        }
}

//POST
async function criaMulher (request, response){
    const novaMulher = new Mulher({
    //id: uuidv4(),//chamando função de criar ID automático
    nome: request.body.nome,
    imagem: request.body.imagem,
    minibio: request.body.minibio,
    citacao: request.body.citacao
})
   // mulheres.push(novaMulher)
    //response.json(mulheres)
    try {
        const MulherCriada = await novaMulher.save() //Estou salvando os dados da mulher no BD
        response.status(201).json(MulherCriada)
}catch(erro){
    console.log(erro)
}
}

//PATCH
async function corrigeMulher (request, response){
    try{
        const mulherEncontrada = await Mulher.findById(request.params.id)

         //Bloco de condicionais para permitir que cada dado possa ser corrigido caso seja informado no corpo da requisição
        if(request.body.nome){
        mulherEncontrada.nome = request.body.nome
        }
        if(request.body.minibio){
        mulherEncontrada.minibio = request.body.minibio
         }
        if(request.body.imagem){
        mulherEncontrada.imagem = request.body.imagem
        }
        if(request.body.citacao){
        mulherEncontrada.citacao = request.body.citacao
        }
        const mulherAtualizadaNoBanco = await mulherEncontrada.save()
        //Envio da resposta
        response.json(mulherAtualizadaNoBanco)

    }catch (erro){
        console.log(erro)
    }
   
        //Operação para encontrar mulher com a função find() do javascript que serve para encontrar e retornar dados num array
        //const mulherEncontrada = mulheres.find(encontraMulher)
}
//DELETE
async  function deletaMulher(request, response) {
 try{
    await Mulher.findByIdAndDelete(request.params.id)
    response.json({mensagem: 'Mulher deletada com sucesso!'})
 } catch(erro){
    console.log(erro)
 }
}

//Abaixo configurei rota GET/mulheres
app.use(router.get('/mulheres', mostraMulheres)) //App responde o verbo GET na rota/ola e chama a função mostraOla
app.use(router.post('/mulheres',criaMulher))//configurei rota POST /mulheres
app.use (router.patch('/mulheres/:id', corrigeMulher))//Configurei rota PATCH /mulheres (Patch === corrigir/alterar)
app.use(router.delete('/mulheres/:id', deletaMulher))

function mostraPorta(){
    console.log("Servidor criado e rodando na porta ", porta)
}

//chamando função sem parenteses > mostraPorta
app.listen (porta,mostraPorta) //Servidor ouvindo a porta