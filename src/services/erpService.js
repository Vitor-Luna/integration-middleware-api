const axios = require('axios');
const logger = require('../utils/logger');

const ERP_TIMEOUT = 3000;
const MAX_RETRIES = 3;

async function sendToErp(payload, correlationId, attempt = 1) {
  try {
    logger.info(correlationId, `Tentativa ${attempt} - Enviando dados para ERP`);

    if (Math.random() < 0.4) {
      throw new Error('Simulated ERP timeout');
    }

    return {
      erpProtocol: Math.floor(Math.random() * 100000),
      receivedAt: new Date().toISOString()
    };

  } catch (error) {
    logger.error(
      correlationId,
      `Erro na tentativa ${attempt}: ${error.message}`
    );

    if (attempt < MAX_RETRIES) {
      return sendToErp(payload, correlationId, attempt + 1);
    }

    throw {
      status: 502,
      source: 'ERP',
      message: 'Falha ao comunicar com ERP após múltiplas tentativas'
    };
  }
}

exports.send = async (payload, correlationId) => {
  return {
    erpProtocol: Math.floor(Math.random() * 100000),
    receivedAt: new Date().toISOString()
  };
};

