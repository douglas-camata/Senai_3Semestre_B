CREATE TABLE USUARIOS (
  id_usuario SERIAL primary key,
  nome VARCHAR(100) NOT NULL,
  email varchar(150) NOT NULL, 
  senha varchar(255) not null
)

CREATE TABLE DEPARTAMENTOS (
  id_departamento SERIAL primary key,
  nome VARCHAR(100) NOT NULL,
  descricao varchar(150) NOT NULL
)

CREATE TABLE ordem_servicos (
  id_ordem SERIAL primary key,
  nr_ordem VARCHAR(100) NOT NULL,
  titulo varchar(150) NOT NULL,
  descricao varchar(255),
  prioridade varchar(20),
  status varchar(30),
  data date,
  id_usuario integer,
  id_departamento integer,
  foreign KEY (id_usuario) REFERENCES usuarios (id_usuario)  ON DELETE CASCADE,
  foreign KEY (id_DEPARTAMENTO) REFERENCES departamentos (id_departamento)  ON DELETE CASCADE
)

INSERT INTO usuarios (nome, email, senha) VALUES
('João Silva', 'joao.silva@email.com', '123456'),
('Maria Oliveira', 'maria.oliveira@email.com', '123456'),
('Carlos Souza', 'carlos.souza@email.com', '123456');

INSERT INTO departamentos (nome, descricao) VALUES
('TI', 'Departamento de Tecnologia da Informação'),
('RH', 'Departamento de Recursos Humanos'),
('Financeiro', 'Departamento Financeiro');

INSERT INTO ordem_servicos 
(nr_ordem, titulo, descricao, prioridade, status, data, id_usuario, id_departamento)
VALUES
('OS001', 'Manutenção de Computador', 'Troca de HD e limpeza interna', 'Alta', 'Aberta', '2026-02-26', 1, 1),

('OS002', 'Atualização Cadastral', 'Atualizar dados dos colaboradores', 'Média', 'Em Andamento', '2026-02-25', 2, 2),

('OS003', 'Pagamento de Fornecedor', 'Efetuar pagamento mensal do fornecedor XPTO', 'Baixa', 'Concluída', '2026-02-24', 3, 3);