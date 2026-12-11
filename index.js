require("dotenv").config();

const express = require("express");
const app = express();
const PORT = process.env.PORT || 9009;
const cors = require("cors");
const config = require("./config");

app.use(express.json());
app.use(
  cors({
    origin: "*",
  }),
);

/* routes */
const addressindexRouter = require("./routes/addressindex");
const blockchainRouter = require("./routes/blockchain");
const identityRouter = require("./routes/identity");
const miningRouter = require("./routes/mining");
const multichainRouter = require("./routes/multichain");
const networkRouter = require("./routes/network");
const rawtransactionsRouter = require("./routes/rawtransactions");
const healthRouter = require("./routes/health");

// Multi-network routing: /:network/endpoint
app.use("/:network/addressindex", (req, res, next) => {
  req.networkName = req.params.network;
  next();
}, addressindexRouter);

app.use("/:network/blockchain", (req, res, next) => {
  req.networkName = req.params.network;
  next();
}, blockchainRouter);

app.use("/:network/identity", (req, res, next) => {
  req.networkName = req.params.network;
  next();
}, identityRouter);

app.use("/:network/mining", (req, res, next) => {
  req.networkName = req.params.network;
  next();
}, miningRouter);

app.use("/:network/multichain", (req, res, next) => {
  req.networkName = req.params.network;
  next();
}, multichainRouter);

app.use("/:network/network", (req, res, next) => {
  req.networkName = req.params.network;
  next();
}, networkRouter);

app.use("/:network/rawtransactions", (req, res, next) => {
  req.networkName = req.params.network;
  next();
}, rawtransactionsRouter);

// Health check routes (no network parameter needed)
app.use("/health", healthRouter);

// Root endpoint
app.get("/", (req, res) => {
  const networks = config.getAvailableNetworks();
  res.json({
    message: "Verus REST API - Multi-Network Support",
    version: config.ID,
    networks: networks,
    usage: `Use /:network/endpoint (e.g., /verus/blockchain/getblock/123)`,
    example: `/verus/blockchain/getblockcount`,
  });
});

app.listen(PORT, () => {
  console.log(`\n🚀 Verus REST API listening on port ${PORT}`);
  console.log(`📡 Configured networks: ${config.getAvailableNetworks().join(", ")}`);
  console.log(`📍 Usage: http://localhost:${PORT}/:network/endpoint`);
  console.log(`🔍 Example: http://localhost:${PORT}/verus/blockchain/getblockcount\n`);
});

