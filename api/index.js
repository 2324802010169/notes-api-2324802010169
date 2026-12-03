const app = require('../src/app');
const { connectDB } = require('../src/db');

let ready;

module.exports = async (req, res) => {
  if (req.url !== '/') {
    if (!process.env.MONGODB_URI) {
      res.statusCode = 503;
      res.setHeader('Content-Type', 'application/json; charset=utf-8');
      return res.end(JSON.stringify({ error: 'Chưa cấu hình cơ sở dữ liệu trên môi trường này' }));
    }
    ready ??= connectDB(process.env.MONGODB_URI).catch((err) => {
      ready = undefined; // cho phép thử lại ở yêu cầu sau
      throw err;
    });
    await ready;
  }
  return app(req, res);
};