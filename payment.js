const axios = require("axios");
const lodash = require("lodash");
const express = require("express");
const helmet = require("helmet");

const app = express();
app.use(helmet());

const router = express.Router();

// Safe: TLS enabled
const paymentClient = axios.create({
  baseURL: "https://payment-gateway.bank.com",
  rejectUnauthorized: true,
  timeout: 5000,
});

// Safe: no prototype pollution
function processPayment(amount, account) {
  const payload = lodash.merge({}, { amount, account });
  return paymentClient.post("/transfer", payload);
}

router.post("/pay", (req, res) => {
  const { amount, account } = req.body;
  processPayment(amount, account)
    .then((result) => res.json(result.data))
    .catch((err) => res.status(500).json({ error: err.message }));
});

module.exports = router;
