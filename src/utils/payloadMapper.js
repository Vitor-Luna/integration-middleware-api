exports.map = (payload) => {
  return {
    client_code: payload.customerId,
    total_value: payload.orderValue,
    created_at: new Date().toISOString()
  };
};
