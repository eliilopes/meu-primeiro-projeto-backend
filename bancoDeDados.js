//Trazer o mongoose para o BD
const mongoose = require ('mongoose')
require('dotenv').config()

//Função assincrona - Executar instruções com dependências
async function conectaBancoDeDados(){
        //função para node não parar de atender outros usuários, enquanto trabalha para me conectar com o Mongo DB
    
    try {
        console.log('A conexão com o BD iniciou')
        await mongoose.connect(process.env.MONGO_URL)

        console.log('Conexão com o banco de dados feita com sucesso!')
    } //Pegar erro
        catch(erro){
            console.log(erro)
    }
}

module.exports = conectaBancoDeDados