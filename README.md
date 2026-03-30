npm run start:dev e depois:

--> teste de post

curl -X POST http://localhost:3000/paciente \
-H "Content-Type: application/json" \
-d '{"id": 1, "nome": "Maria Silva", "cpf": "12345678900", "idade": 30, "email": "maria@email.com", "telefone": "81999999999"}'

test do get:

curl http://localhost:3000/paciente


