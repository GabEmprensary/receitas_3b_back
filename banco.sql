-- Banco: receitas
-- CREATE DATABASE receitas;   (rodar antes, depois abrir o Query Tool dentro do banco receitas)

DROP TABLE IF EXISTS RECEITA, USUARIO;

CREATE TABLE USUARIO (
    id SERIAL PRIMARY KEY,
    nome VARCHAR(255),
    email VARCHAR(255) NOT NULL UNIQUE,
    senha VARCHAR(255) NOT NULL,
    ativo BOOLEAN DEFAULT TRUE,
    criado_em TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

-- cada receita pertence a um usuário (chave estrangeira usuario_id)
CREATE TABLE RECEITA (
    id SERIAL PRIMARY KEY,
    nome VARCHAR(255),
    ingredientes TEXT NOT NULL,
    instrucoes TEXT NOT NULL,
    tempo_preparo_minutos INTEGER NOT NULL,
    usuario_id INTEGER NOT NULL REFERENCES USUARIO(id) ON DELETE CASCADE
);

INSERT INTO USUARIO (nome, email, senha) VALUES
('Gabriel Viana', 'gabriel@gmail.com', '12345'),
('Ana Souza', 'ana@gmail.com', '12345'),
('Carlos Silva', 'carlos@gmail.com', '12345');

INSERT INTO RECEITA (nome, ingredientes, instrucoes, tempo_preparo_minutos, usuario_id) VALUES
('Bolo de cenoura', '3 cenouras, 3 ovos, 2 xícaras de farinha, 2 xícaras de açúcar, 1 xícara de óleo', 'Bata no liquidificador as cenouras, os ovos e o óleo. Misture com a farinha e o açúcar e asse por 40 minutos.', 60, 1),
('Omelete', '2 ovos, sal, queijo', 'Bata os ovos com sal, coloque na frigideira e adicione o queijo.', 10, 2),
('Arroz', '1 xícara de arroz, 2 xícaras de água, sal, alho', 'Refogue o alho, coloque o arroz, a água e o sal e cozinhe até secar.', 25, 3);
