# API de Contatos

API simples para gerenciar contatos por grupos usando Node.js e Express.

---

## Base URL
http://localhost:3000

---

## Endpoints

### Listar contatos
GET /contatos/:grupo

Resposta:
~~~json
[
  { "nome": "João", "telefone": "11999999999" }
]
~~~

---

### Adicionar contato
POST /contatos/:grupo

Body:
~~~json
{
  "nome": "Maria",
  "telefone": "11988888888"
}
~~~

---

### Atualizar contato
PUT /contatos/:grupo/:index

---

### Deletar contato
DELETE /contatos/:grupo/:index

---

## Observações
- Dados salvos em JSON  
- Índice começa em 0  
- Sem banco de dados  