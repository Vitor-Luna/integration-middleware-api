const integrationService = require('../services/integrationService');
const payloadMapper = require('../utils/payloadMapper');

/**
 * @swagger
 * /api/integrate:
 *   post:
 *     summary: Integra pedidos via JSON
 *     description: |
 *       Recebe um pedido em JSON, valida autenticação,
 *       transforma o payload e envia os dados para o ERP.
 *     tags:
 *       - Integração
 *     security:
 *       - bearerAuth: []
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             required:
 *               - customerId
 *               - orderValue
 *             properties:
 *               customerId:
 *                 type: string
 *                 example: C123
 *               orderValue:
 *                 type: number
 *                 example: 2500
 *     responses:
 *       200:
 *         description: Integração realizada com sucesso
 *       400:
 *         description: Payload inválido
 *       401:
 *         description: Não autorizado
 *       502:
 *         description: Erro ao comunicar com o ERP
 */
async function handle(req, res, next) {
  try {
    const payload = payloadMapper.mapPayload(req.body);
    const result = await integrationService.process(payload);
    res.status(200).json(result);
  } catch (err) {
    next(err);
  }
}

/**
 * @swagger
 * /api/integrate/xml:
 *   post:
 *     summary: Integra pedidos via XML
 *     description: |
 *       Recebe um pedido em XML, converte para JSON,
 *       valida os dados e envia para o ERP.
 *     tags:
 *       - Integração
 *     security:
 *       - bearerAuth: []
 *     requestBody:
 *       required: true
 *       content:
 *         application/xml:
 *           example: |
 *             <request>
 *               <customerId>C123</customerId>
 *               <orderValue>2500</orderValue>
 *             </request>
 *     responses:
 *       200:
 *         description: Integração realizada com sucesso
 *       400:
 *         description: XML inválido
 *       401:
 *         description: Não autorizado
 *       502:
 *         description: Erro ao comunicar com o ERP
 */
async function integrateXml(req, res, next) {
  try {
    const xml = req.body;
    const json = await payloadMapper.xmlToJson(xml);

    const payload = payloadMapper.mapPayload(json.request);

    const result = await integrationService.process(payload);
    res.status(200).json(result);
  } catch (err) {
    next(err);
  }
}

module.exports = {
  handle,
  integrateXml
};
