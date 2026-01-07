# Integration Middleware API

API middleware desenvolvida para simular um cenário real de integração corporativa entre sistemas externos (REST / XML) e um ERP.

Este projeto não é CRUD, não é didático e não é “API de estudo”.
Ele foi pensado para reproduzir problemas reais de integrações empresariais: múltiplos formatos, validação, transformação de dados, autenticação, resiliência e rastreabilidade.

---

## Objetivo do projeto

Demonstrar, na prática, como um middleware de integração funciona em ambiente corporativo, atuando como camada intermediária entre:

* Sistemas externos (clientes, parceiros, sistemas legados)
* ERP corporativo (simulado)

O foco está em arquitetura, fluxo, controle e confiabilidade — não apenas em “receber e devolver dados”.

---

## O que esse middleware faz

* Recebe requisições REST em JSON e XML
* Valida autenticação via Bearer Token
* Normaliza e transforma payloads (independente do formato de entrada)
* Centraliza regras de integração
* Simula envio de dados para um ERP
* Implementa retry automático em falhas de integração
* Gera correlationId para rastreabilidade ponta a ponta
* Centraliza logs e tratamento de erros
* Disponibiliza documentação interativa via Swagger

---

## Arquitetura do projeto

A estrutura foi pensada para refletir um middleware real, separando responsabilidades e facilitando manutenção e evolução.

```
src/
  controllers/
    integrationController.js      -> Entrada HTTP e orquestração do fluxo

  services/
    integrationService.js         -> Regras de negócio e fluxo de integração
    erpService.js                 -> Comunicação com o ERP (simulado)

  middlewares/
    authMiddleware.js             -> Autenticação via Bearer Token
    errorMiddleware.js            -> Tratamento centralizado de erros

  utils/
    payloadMapper.js              -> Normalização e transformação de payloads
    logger.js                     -> Logs padronizados com correlationId

  docs/
    swagger.js                    -> Configuração da documentação OpenAPI

  app.js                          -> Configuração do Express e middlewares
  server.js                       -> Inicialização do servidor
```

### Separação de responsabilidades

**Controller**
Responsável apenas por receber a requisição, validar o básico e encaminhar para o service.

**Service**
Onde fica a lógica de integração, transformação de dados e controle de fluxo.

**ERP Service**
Camada isolada que simula a comunicação com um ERP externo, facilitando testes e futuras integrações reais.

**Middlewares**
Camadas transversais para autenticação e tratamento de erros.

**Utils**
Funções reutilizáveis e auxiliares, evitando código duplicado.

Essa separação facilita:

* Testes automatizados
* Manutenção
* Evolução para cenários reais (SAP, TOTVS, Oracle, etc.)

---

## Autenticação

Todos os endpoints exigem autenticação via Bearer Token:

```
Authorization: Bearer integration-token
```

O token é configurado via variável de ambiente:

```
AUTH_TOKEN=integration-token
```

Esse modelo simula integrações B2B simples, comuns em middlewares internos.

---

## Resiliência e retry

O envio para o ERP simulado possui mecanismo de retry automático.

Em caso de falha temporária:

* O middleware tenta reenviar a requisição
* Evita falhas imediatas e perda de dados

Esse padrão é comum em integrações corporativas para lidar com:

* Instabilidades de rede
* ERPs indisponíveis momentaneamente
* Sistemas legados lentos

---

## Rastreabilidade (correlationId)

Cada requisição gera um correlationId único, que:

* Acompanha todo o fluxo da integração
* Aparece nos logs
* Facilita troubleshooting e auditoria

Esse padrão é amplamente utilizado em ambientes corporativos e arquiteturas distribuídas.

---

## Endpoints disponíveis

### POST /api/integrate

Recebe payload em JSON.

Exemplo:

```json
{
  "customerId": "C123",
  "orderValue": 2500
}
```

---

### POST /api/integrate/xml

Recebe payload em XML.

Exemplo:

```xml
<request>
  <customerId>C123</customerId>
  <orderValue>2500</orderValue>
</request>
```

---

## Swagger (OpenAPI)

A API possui documentação interativa via Swagger.

Após subir o projeto, acesse:

```
http://localhost:3000/api-docs
```

No Swagger é possível:

* Visualizar contratos JSON e XML
* Testar endpoints
* Informar autenticação
* Ver exemplos reais de payload
* Validar respostas e erros

---

## Testes automatizados

O projeto possui testes de integração reais, cobrindo:

* Acesso sem token (401)
* Integração via JSON
* Integração via XML

Tecnologias utilizadas:

* Jest
* Supertest

Para executar os testes:

```bash
npm test
```

Os testes garantem que:

* A autenticação funciona corretamente
* O fluxo principal da API está íntegro
* A aplicação está pronta para evoluir sem regressões

---

## Como rodar o projeto localmente

1. Clonar o repositório

```bash
git clone <repo>
```

2. Instalar dependências

```bash
npm install
```

3. Criar o arquivo `.env`

```env
AUTH_TOKEN=integration-token
```

4. Subir a aplicação

```bash
npm start
```

---

## Por que esse projeto existe?

Este projeto foi criado exclusivamente com foco em portfólio profissional, simulando cenários reais como:

* Integrações com ERP
* Middleware corporativo
* APIs intermediárias
* Sistemas legados
* Diferentes formatos de payload (JSON / XML)

Ele demonstra:

* Maturidade técnica
* Visão de arquitetura
* Boas práticas de integração
* Experiência com problemas reais do mercado

---

## Roadmap (evolução futura)

* Circuit Breaker
* Integração SOAP/XML completa
* Observabilidade (logs estruturados e métricas)
* Deploy em ambiente cloud
* Integração real com ERP (SAP / TOTVS / Oracle)

---

## Autor

Vitor Luna
Desenvolvedor Full-Stack
Foco em back-end, integrações corporativas e sistemas empresariais