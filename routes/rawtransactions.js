const config = require("../config");
const express = require("express");
const router = express.Router();

router.get("/getrawtransaction/:txid", async (req, res) => {
  try {
    const nodeAddress = config.getNodeAddress(req.networkName);
    const response = await fetch(nodeAddress, {
      method: "POST",
      headers: {
        "content-type": "text/plain;",
        Authorization:
          "Basic " + btoa(config.RPC_USERNAME + ":" + config.RPC_PASSWORD),
      },
      body:
        '{"jsonrpc": "1.0", "id":"' +
        config.ID +
        '", "method": "getrawtransaction", "params": ["' +
        req.params.txid +
        '", 1] }',
    });
    const results = await response.json();
    res.json(results);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
});

router.get("/getrawtransaction/:txid/:verbose", async (req, res) => {
  try {
    const nodeAddress = config.getNodeAddress(req.networkName);
    const response = await fetch(nodeAddress, {
      method: "POST",
      headers: {
        "content-type": "text/plain;",
        Authorization:
          "Basic " + btoa(config.RPC_USERNAME + ":" + config.RPC_PASSWORD),
      },
      body:
        '{"jsonrpc": "1.0", "id":"' +
        config.ID +
        '", "method": "getrawtransaction", "params": ["' +
        req.params.txid +
        '", ' +
        req.params.verbose +
        "] }",
    });
    const results = await response.json();
    res.json(results);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
});

router.post("/decoderawtransaction", async (req, res) => {
  try {
    const hex = req.body.hex;
    if (!hex) {
      return res
        .status(400)
        .json({ error: "Missing hex parameter in request body" });
    }

    const nodeAddress = config.getNodeAddress(req.networkName);
    const response = await fetch(nodeAddress, {
      method: "POST",
      headers: {
        "content-type": "text/plain;",
        Authorization:
          "Basic " + btoa(config.RPC_USERNAME + ":" + config.RPC_PASSWORD),
      },
      body:
        '{"jsonrpc": "1.0", "id":"' +
        config.ID +
        '", "method": "decoderawtransaction", "params": ["' +
        hex +
        '"] }',
    });
    const results = await response.json();
    res.json(results);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
});

module.exports = router;
