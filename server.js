//Express para criação de APIs
const express = require('express');
//FS para leitura e escrita de arquivos
const fs = require('fs');
//Cria a aplicação expresss
const app = express();
//Define a porta do servidor
const PORT = 3000;
//Permite o servidor entender JSON enviado no Body
//Req.boy fic undefined
app.use(express.json());
//Chama os arquivos json (BD)
const ARQUIVO = "./contatos.json";

//Ler dados
function lerDados() {
    //Lê o conteúdo do arquivo
    const dados = fs.readFileSync(ARQUIVO, "utf-8");
    //Converto JSON em objeto JS
    //parse tranforma o json em objeto (um array)
    return JSON.parse(dados);

}

function salvarDados(dados) {
    //Converte o objeto em JSON
    //null, 2 para identação de 2 espaços
    fs.writeFileSync(ARQUIVO, JSON.stringfy(dados, null, 2));
}

app.get("/contatos/:grupo", (req,res) => { //onde :grupo é o parâmetro que vamos receber na url
    const grupo = req.params.grupo; //Faz a requisição dos parametros(grupo)
    const dados = lerDados();

    if(!dados[grupo]) {
        return res.status(404).json({erro: "Grupo não encontrado" });
    }

    res.json(dados[grupo]);
});

//Rota para adicionar contatos
app.post("/contatos/:grupo", (req, res) => {
    const grupo = req.params.grupo;
    const {nome, telefone} = req.body;
    const dados = lerDados();

    //Validar se o grupo existe
    if (!dados[grupo]) {
        return res.status(404).json({erro: "Grupo não  encontrado"});
    }

    if (!nome || !telefone) {
        return res.status(400).json({ erro: "Nome e Telefone são obrigatórios"});
    }

    //Adiciona o novo contato
    dados[grupo].push({nome, telefone});

    //Salva no JSON
    salvarDados(dados);

    res.status(201).json({
        mensagem: "Contato adicionado com sucesso! ",
        contato: {nome, telefone}
    });
});

//Rota para atualizar um contato
app.put("/contatos/:grupo/:index", (req, res) => {
    const grupo = req.params.grupo;
    const index = parseInt(req.params.index);
    const {nome, telefone} = req.body;

    const dados = lerDados();

    //Validar se o grupo existe
    if (!dados[grupo]) {
        return res.status(404).json({erro: "Grupo não encontrado"});

    }
    if (index < 0 || index>= dados[grupo].length) {
        return res.status(404).json({ erro: "Contato não encontrado"});
    }

    //Atualizar o contato
    dados[grupo][index] = {nome, telefone};
    salvarDados(dados);

    res.json({
        mensagem: "Contato atualizado com sucesso! ",
        contato: dados[grupo][index]
    });
});

//Rota para excluir um contato (DELETE)
app.delete("/contatos/:grupo/:index", (req, res) => {
    const grupo = req.params.grupo;
    const index = parseInt(req.params.index);

    const dados = lerDados();

     //Validar se o grupo existe
    if (!dados[grupo]) {
        return res.status(404).json({erro: "Grupo não encontrado"});

    }
    if (index < 0 || index>= dados[grupo].length) {
        return res.status(404).json({ erro: "Contato não encontrado"});
    }
     
    const removido = dados[grupo].splice(index, 1);
    salvarDados(dados);

    res.json ({
        mensagem: "Contato excluído com sucesso! ",
        contato: removido [0]
    });
});

app.listen(PORT, () => {
    console.log(`API rodando em http://localhost:${PORT}`);
});