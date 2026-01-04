const xml2js = require('xml2js');

async function xmlToJson(xml){
  const parser = new xml2js.Parser({ explicitArray: false });
  return parser.parseStringPromise(xml)
}

function mapPayload(input){
  return{
    customerId: input.customerId,
    orderValue: Number(input.orderValue)
  };
}

module.exports = {
  xmlToJson,
  mapPayload
};
