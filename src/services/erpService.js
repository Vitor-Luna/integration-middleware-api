const axios = require('axios');
const logger = require('../utils/logger');

exports.send = async (payload, correlationId) => {
  try {
    // MOCK DE ERP
    logger.info(correlationId, 'Enviando dados para ERP');

    return {
      erpProtocol: Math.floor(Math.random() * 100000),
      receivedAt: new Date().toISOString()
    };
  } catch (error) {
    logger.error(correlationId, 'Erro ao integrar com ERP');
    throw {
      status: 502,
      message: 'Erro no ERP'
    };
  }
};
