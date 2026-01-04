exports.info = (correlationId, message) => {
  console.log(`[INFO] [${new Date().toISOString()}] [${correlationId}] ${message}`);
};

exports.error = (correlationId, message) => {
  console.error(`[ERROR] [${correlationId}] ${message}`);
};
