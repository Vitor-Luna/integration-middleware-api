const integrationService = require('../services/integrationService');

exports.handle = async (req, res, next) => {
  try {
    const result = await integrationService.process(req.body);
    res.status(200).json(result);
  } catch (error) {
    next(error);
  }
};
