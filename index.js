require("dotenv").config()
const express = require("express");
const cors = require("cors");

const app = express();
app.use(cors());

const PORT = process.env.PORT || 3000

app.get('/',(req, res)=>{
    res.send("Servidor rodando localmente")
})

app.get('/info', (req, res)=>{
    req.json({
        escola: process.env.ESCOLA,
        cueso : process.env.CURSO,
        professor : process.env.PROFESSOR,
        ambiente : process.env.AMBIENTE
    })
})

app.get('/alunos', (req, res)=>{
    res.json(
        [
            {nome: "João"},
            {nome: "Maria"},
            {nome:"Pedro"}
        ]
    )
})
















//para rodar o servidor
app.listen(PORT, ()=>{
    console.log(`rodando em http://localhost:${PORT}`)
})