const documentacao = {
    openapi: '3.0.3',
    info: {
        title: 'API ordem de serviços',
        description: 'documentação da APi de ordens de serviços',
        version: '1.0.0'
    },
    servers: [
        {
            url: 'http://localhost:3000',
            description: 'localhost'
        },
        {
            url: 'http://localhost:3000',
            description: 'localhost'
        },

    ],
    tags: [
        { name: "usuarios", description: "operações relacionadas aos usuarios" },
        { name: "departamentos", description: "operações relacionadas a departamentos" }
    ],
    paths: {
        "/usuarios": {
            get: {
                tags: ["usuarios"],
                summary: "listar usuarios",
                responses: {
                    200: {
                        description: "dados obtidos com sucesso",
                        content: {
                            "apllication/json": {
                                schema: {
                                    type: "array",
                                    items: { $ref: "#components/schemas/lista_usuarios" }
                                }
                            }
                        }
                    }
                }
            },
            post: {
                tags: ["usuarios"],
                summary: "cadastrar novo usuario",
                description: "recebe nome, email, senha para cadastrar um novo usuario",
                requestBody: {
                    required: true,
                    content: {
                        "application/json": {
                            schema: {
                                $ref: "#/components/schemas/cadastro_usuarios"
                            }

                        }
                    },
                },
                responses: {
                    201: {
                        description: "usuario cadastrado com sucesso"

                    },
                    400: {
                        description: "erro na requisição(preencha todos os campos)"
                    },
                    500: {
                        description: "erro interno no servidor"
                    }
                }
            }

        },
        "/usuarios/{id_usuario}": {
            put: {
                tags: ["usuarios"],
                summary: "atualizar usuario completo",
                description: `Atualizar todos os campos de um usuario existente, se necessario
                enviar todos os campos(nome, email, senha)`,
                parameters: [
                    {
                        name: "id_usuario",
                        in: "path",
                        require: true,
                        description: "ID do usuario a ser atualizado",
                        schema: { type: "integer" },
                        example: 1
                    }
                ],
                requestBody: {
                    require: true,
                    content: {
                        "application/json": {
                            schema: { $ref: "#/components/schemas/Atualizacao_usuarios" }
                        }
                    }

                },
                responses: {
                    200: {
                        description: "Usuário atualizado com sucesso",
                        content: { "aplication/json": { example: "usuario nao encontrado" } }

                    },
                    404: {},
                    500: {
                        description: "error no servidor"
                    }
                }

            }

        },
        
        "/departamentos": {
            get: {
                tags: ["departamentos"],
                summary: "listar departamentos",
                responses: {
                    200: {
                        description: "dados obtidos com sucesso",
                        content: {
                            "apllication/json": {
                                schema: {
                                    type: "array",
                                    items: { $ref: "#components/schemas/lista_departamentos" }
                                }

                            }
                        }
                    }
                }
            }
        }
    },
    components: {
        schemas: {
            lista_usuarios: {
                type: "object",
                properties: {
                    id: { type: "integer", example: 1 },
                    nome: { type: "string", example: "Nicoly" },
                    email: { type: "string", example: "Nicoly@email.com" },

                },
            },

            cadastro_usuarios: {
                type: "object",
                properties: {
                    nome: { type: "string", example: "Nicoly" },
                    email: { type: "string", example: "Nicoly@email.com" },
                    senha: { type: "string", example: "senha123" },
                },
            },

            Atualizacao_usuarios: {
                type: "object",
                properties: {
                    nome: { type: "string", example: "Nicoly" },
                    email: { type: "string", example: "Nicoly@email.com" },
                    senha: { type: "string", example: "senha123" },
                },
            },
            lista_departamentos: {
                type: "object",
                properties: {
                    id_departamento: { type: "integer", example: "1, 2" },
                    nome: { type: "string", example: "TI, manutenção" },
                    descricao: { type: "string", example: "Tecnologia da Informação, Setor de manutenção geral" }
                }
            }
        }
    }
}
export default documentacao
    