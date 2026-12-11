const config = require('../config');
const express = require('express');
const router = express.Router();
  
router.get('/getaddressbalance/:address', async (req, res) => {
    try {
        const nodeAddress = config.getNodeAddress(req.networkName);
        const response = await fetch(nodeAddress, {
            method: 'POST',
            headers: {
              'content-type': 'text/plain;',
              'Authorization': 'Basic ' + btoa(config.RPC_USERNAME + ':' + config.RPC_PASSWORD)
            },
            body: '{"jsonrpc": "1.0", "id":"'+config.ID+'", "method": "getaddressbalance", "params": [{"addresses": ["'+req.params.address+'"]}] }'
          });
         const results = await response.json();
         res.json(results);
    } catch (err) {
        res.status(500).json({ message: err.message })
    }
  })

module.exports = router;