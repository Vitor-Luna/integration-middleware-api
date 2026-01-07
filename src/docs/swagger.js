const swaggerJSDoc = require('swagger-jsdoc');

const swaggerDefinition = {
  openapi: '3.0.0',
  info: {
    title: 'Integration Middleware API',
    version: '1.0.0',
    description: `
API middleware corporativa para simular integrações reais entre sistemas externos
(JSON / XML) e um ERP.

Este projeto demonstra autenticação, transformação de payload,
resiliência com retry, rastreabilidade via correlationId e documentação OpenAPI.
    `
  },
  servers: [
    {
      url: 'http://localhost:3000',
      description: 'Ambiente local'
    }
  ],
  components: {
    securitySchemes: {
      BearerAuth: {
        type: 'http',
        scheme: 'bearer',
        bearerFormat: 'Token'
      }
    },
    schemas: {
      IntegrationRequest: {
        type: 'object',
        required: ['customerId', 'orderValue'],
        properties: {
          customerId: {
            type: 'string',
            example: 'C123'
          },
          orderValue: {
            type: 'number',
            example: 2500
          }
        }
      },
      IntegrationResponse: {
        type: 'object',
        properties: {
          correlationId: {
            type: 'string',
            example: '78c9a5d3-56ba-4ef3-9a85-c2fa00fb5e35'
          },
          status: {
            type: 'string',
            example: 'SUCCESS'
          }
        }
      },
      ErrorResponse: {
        type: 'object',
        properties: {
          message: {
            type: 'string',
            example: 'Erro no ERP'
          }
        }
      }
    }
  },
  security: [
    {
      BearerAuth: []
    }
  ],
  paths: {
    '/api/integrate': {
      post: {
        summary: 'Integração via JSON',
        description: 'Recebe payload JSON, normaliza os dados e integra com o ERP.',
        tags: ['Integração'],
        requestBody: {
          required: true,
          content: {
            'application/json': {
              schema: {
                $ref: '#/components/schemas/IntegrationRequest'
              }
            }
          }
        },
        responses: {
          200: {
            description: 'Integração realizada com sucesso',
            content: {
              'application/json': {
                schema: {
                  $ref: '#/components/schemas/IntegrationResponse'
                }
              }
            }
          },
          401: {
            description: 'Token não informado ou inválido',
            content: {
              'application/json': {
                schema: {
                  $ref: '#/components/schemas/ErrorResponse'
                }
              }
            }
          },
          502: {
            description: 'Falha ao integrar com ERP',
            content: {
              'application/json': {
                schema: {
                  $ref: '#/components/schemas/ErrorResponse'
                }
              }
            }
          }
        }
      }
    },

    '/api/integrate/xml': {
      post: {
        summary: 'Integração via XML',
        description: 'Recebe payload XML, converte para JSON e integra com o ERP.',
        tags: ['Integração'],
        requestBody: {
          required: true,
          content: {
            'application/xml': {
              example: `
<request>
  <customerId>C123</customerId>
  <orderValue>2500</orderValue>
</request>
              `
            }
          }
        },
        responses: {
          200: {
            description: 'Integração realizada com sucesso',
            content: {
              'application/json': {
                schema: {
                  $ref: '#/components/schemas/IntegrationResponse'
                }
              }
            }
          },
          401: {
            description: 'Token não informado ou inválido'
          },
          502: {
            description: 'Falha ao integrar com ERP'
          }
        }
      }
    }
  }
};

module.exports = swaggerJSDoc({
  swaggerDefinition,
  apis: []
});
