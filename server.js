import Fastify from 'fastify'
import { Pool } from 'pg'
import cors from '@fastify/cors'

const sql = new Pool({
    user: "postgres",
    password: "senai",
    host: "localhost",
    port: 5432,
    database: "receitas"
})

const servidor = Fastify();

servidor.register(cors, {
    origin: '*',
    methods: ['PUT', 'POST', 'DELETE', 'GET']
});

// LOGIN por email e senha
servidor.post('/login', async (request, reply) => {
    const body = request.body;
    if (!body || !body.email || !body.senha) {
        return reply.status(400).send({message: "email e senha obrigatórios!", login: false})
    }
    const resultado = await sql.query('select * from usuario where email = $1 AND senha = $2', [body.email, body.senha])

    if (resultado.rows.length === 0) {
        return reply.status(401).send({message: "Usuário ou senha inválidos!", login: false})
    }

    reply.status(200).send({message: "usuario logado", login: true, usuario: resultado.rows[0].nome})
})

// LISTAR usuários
servidor.get('/usuarios', async () => {
    const resultado = await sql.query('select * from usuario order by id')
    return resultado.rows
})

// CADASTRAR usuário
servidor.post('/usuarios', async (request, reply) => {
    const body = request.body;

    if (!body || !body.nome || !body.senha || !body.email) {
        return reply.status(400).send({
            message: "nome, email e senha são obrigatórios!"
        })
    }

    const existe = await sql.query('select * from usuario where email = $1', [body.email])
    if (existe.rows.length > 0) {
        return reply.status(400).send({
            message: "Email já cadastrado!"
        })
    }

    await sql.query('INSERT INTO usuario (nome, senha, email) VALUES ($1, $2, $3)', [body.nome, body.senha, body.email])
    reply.status(201).send({message: 'Usuário Criado!', cadastro: true})
})

// EDITAR usuário
servidor.put('/usuarios/:id', async (request, reply) => {
    const body = request.body;
    const id = request.params.id;

    if (!body || !body.nome || !body.senha || !body.email) {
        return reply.status(400).send({
            message: "nome, email e senha são obrigatórios!"
        })
    }

    const usuario = await sql.query('select * from usuario where id = $1', [id])
    if (usuario.rows.length === 0) {
        return reply.status(404).send({
            message: "Usuário não existe!"
        })
    }

    await sql.query('UPDATE usuario SET nome = $1, senha = $2, email = $3 WHERE id = $4', [body.nome, body.senha, body.email, id])
    reply.status(200).send({message: `usuario ${body.nome} alterado!`})
})

// EXCLUIR usuário
servidor.delete('/usuarios/:id', async (request, reply) => {
    const id = request.params.id
    const resultado = await sql.query('DELETE FROM usuario where id = $1', [id])

    if (resultado.rowCount === 0) {
        return reply.status(404).send({message: 'Usuário não existe!'})
    }

    reply.status(200).send({message: 'Usuário Deletado!'})
})

servidor.listen({
    port: 3000
}).then(() => console.log('API rodando em http://localhost:3000'))
