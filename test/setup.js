const chai = require('chai');
const chaiHttp = require('chai-http');
const app = require('../server');

chai.use(chaiHttp);

module.exports = {
  expect: chai.expect,
  request: () => chai.request(app),
};
