Integration Middleware API

Este projeto é uma API middleware desenvolvida para simular e demonstrar
um cenário real de integração entre sistemas externos e um ERP corporativo.

A ideia aqui não é apenas “receber e devolver dados”, mas mostrar
como um middleware de verdade se comporta em ambiente corporativo:
com validação, transformação, autenticação, resiliência e rastreabilidade.

────────────────────────────────────────────

O que esse middleware faz?

- Recebe requisições REST (JSON) e XML
- Valida autenticação via Bearer Token
- Normaliza e transforma payloads
- Simula envio para um ERP
- Implementa retry automático em caso de falha
- Gera correlationId para rastreabilidade
- Centraliza logs e tratamento de erro
- Documenta tudo via Swagger

────────────────────────────────────────────

Tecnologias utilizadas

- Node.js
- Express
- Axios
- Swagger (OpenAPI)
- Jest + Supertest
- XML parsing
- Arquitetura Controller → Service → Utils

────────────────────────────────────────────

Endpoints disponíveis

POST /api/integrate
Recebe pedidos em JSON.

POST /api/integrate/xml
Recebe pedidos em XML.

Ambos exigem autenticação via header:

Authorization: Bearer integration-token

────────────────────────────────────────────

Exemplo de payload JSON

{
  "customerId": "C123",
  "orderValue": 2500
}

Exemplo de payload XML

<request>
  <customerId>C123</customerId>
  <orderValue>2500</orderValue>
</request>

────────────────────────────────────────────

Swagger (documentação interativa)

Após subir a aplicação, a documentação pode ser acessada em:

http://localhost:3000/api-docs

É possível:
- Visualizar contratos
- Testar endpoints
- Validar autenticação
- Ver exemplos reais

────────────────────────────────────────────

Como rodar o projeto localmente

1. Clonar o repositório
2. Instalar dependências

npm install

3. Criar o arquivo .env na raiz

AUTH_TOKEN=integration-token

4. Subir a aplicação

npm start

────────────────────────────────────────────

Testes automatizados

O projeto possui testes automatizados cobrindo:
- Autenticação
- Integração via JSON
- Integração via XML

Para rodar:

npm test

────────────────────────────────────────────

Por que esse projeto existe?

Esse projeto foi criado com foco em portfólio profissional,
simulando problemas e soluções reais do dia a dia de integrações corporativas,
ERPs, sistemas legados e APIs intermediárias.

Não é um projeto “didático”.
É um projeto pensado para mostrar maturidade técnica,
boas práticas e visão de arquitetura.

────────────────────────────────────────────

Próximos passos (roadmap)

- Circuit breaker
- Integração SOAP/XML completa
- Observabilidade (metrics)
- Deploy em ambiente cloud

────────────────────────────────────────────

Autor

Vitor Luna
Desenvolvedor full-stack, integrações e sistemas corporativos