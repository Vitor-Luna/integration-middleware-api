const isTest = process.env.NODE_ENV === 'test';

exports.info = (correlationId, message) => {
  if (!isTest) {
    console.log(`[INFO] [${correlationId}] ${message}`);
  }
};

exports.error = (correlationId, message) => {
  if (!isTest) {
    console.error(`[ERROR] [${correlationId}] ${message}`);
  }
};
