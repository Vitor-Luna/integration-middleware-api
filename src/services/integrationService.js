const { v4: uuidv4 } = require('uuid');
const payloadMapper = require('../utils/payloadMapper');
const erpService = require('./erpService');
const logger = require('../utils/logger');

exports.process = async (payload) => {
  if (!payload.customerId || !payload.orderValue) {
    throw {
      status: 400,
      message: 'Payload inválido'
    };
  }

  const correlationId = uuidv4();

  logger.info(correlationId, 'Payload recebido');

  const mappedPayload = payloadMapper.mapPayload(payload);

  logger.info(correlationId, 'Payload transformado');

  const erpResponse = await erpService.send(mappedPayload, correlationId);

  logger.info(correlationId, 'Integração finalizada');

  return {
    correlationId,
    status: 'SUCCESS',
    erpResponse
  };
};
