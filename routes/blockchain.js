const config = require('../config');
const express = require('express');
const router = express.Router();

  router.get('/getblock/:height', async (req, res) => {
    try {
        const nodeAddress = config.getNodeAddress(req.networkName);
        const response = await fetch(nodeAddress, {
            method: 'POST',
            headers: {
              'content-type': 'text/plain;',
              'Authorization': 'Basic ' + btoa(config.RPC_USERNAME + ':' + config.RPC_PASSWORD)
            },
            body: '{"jsonrpc": "1.0", "id":"'+config.ID+'", "method": "getblock", "params": ["'+req.params.height+'", 2] }'
          });
         const results = await response.json();
         res.json(results);
    } catch (err) {
        res.status(500).json({ message: err.message })
    }
  })
  
  router.get('/coinsupply/:height', async (req, res) => {
    try {
        const nodeAddress = config.getNodeAddress(req.networkName);
        const response = await fetch(nodeAddress, {
            method: 'POST',
            headers: {
              'content-type': 'text/plain;',
              'Authorization': 'Basic ' + btoa(config.RPC_USERNAME + ':' + config.RPC_PASSWORD)
            },
            body: '{"jsonrpc": "1.0", "id":"'+config.ID+'", "method": "coinsupply", "params": ["'+req.params.height+'"] }'
          });
         const results = await response.json();
         res.json(results);
    } catch (err) {
        res.status(500).json({ message: err.message })
    }
  })

  router.get('/getblockcount', async (req, res) => {
    try {
        const nodeAddress = config.getNodeAddress(req.networkName);
        const response = await fetch(nodeAddress, {
            method: 'POST',
            headers: {
              'content-type': 'text/plain;',
              'Authorization': 'Basic ' + btoa(config.RPC_USERNAME + ':' + config.RPC_PASSWORD)
            },
            body: '{"jsonrpc": "1.0", "id":"'+config.ID+'", "method": "getblockcount", "params": [] }'
          });
         const results = await response.json();
         res.json(results);
    } catch (err) {
        res.status(500).json({ message: err.message })
    }
  })

  router.get('/getblockchaininfo', async (req, res) => {
    try {
        const nodeAddress = config.getNodeAddress(req.networkName);
        const response = await fetch(nodeAddress, {
            method: 'POST',
            headers: {
              'content-type': 'text/plain;',
              'Authorization': 'Basic ' + btoa(config.RPC_USERNAME + ':' + config.RPC_PASSWORD)
            },
            body: '{"jsonrpc": "1.0", "id":"'+config.ID+'", "method": "getblockchaininfo", "params": [] }'
          });
         const results = await response.json();
         res.json(results);
    } catch (err) {
        res.status(500).json({ message: err.message })
    }
  })

  router.get('/getmempoolinfo', async (req, res) => {
    try {
        const nodeAddress = config.getNodeAddress(req.networkName);
        const response = await fetch(nodeAddress, {
            method: 'POST',
            headers: {
              'content-type': 'text/plain;',
              'Authorization': 'Basic ' + btoa(config.RPC_USERNAME + ':' + config.RPC_PASSWORD)
            },
            body: '{"jsonrpc": "1.0", "id":"'+config.ID+'", "method": "getmempoolinfo", "params": [] }'
          });
         const results = await response.json();
         res.json(results);
    } catch (err) {
        res.status(500).json({ message: err.message })
    }
  })

  router.get('/getbestblockhash', async (req, res) => {
    try {
        const nodeAddress = config.getNodeAddress(req.networkName);
        const response = await fetch(nodeAddress, {
            method: 'POST',
            headers: {
              'content-type': 'text/plain;',
              'Authorization': 'Basic ' + btoa(config.RPC_USERNAME + ':' + config.RPC_PASSWORD)
            },
            body: '{"jsonrpc": "1.0", "id":"'+config.ID+'", "method": "getbestblockhash", "params": [] }'
          });
         const results = await response.json();
         res.json(results);
    } catch (err) {
        res.status(500).json({ message: err.message })
    }
  })

  router.get('/getblockhash/:index', async (req, res) => {
    try {
        const nodeAddress = config.getNodeAddress(req.networkName);
        const response = await fetch(nodeAddress, {
            method: 'POST',
            headers: {
              'content-type': 'text/plain;',
              'Authorization': 'Basic ' + btoa(config.RPC_USERNAME + ':' + config.RPC_PASSWORD)
            },
            body: '{"jsonrpc": "1.0", "id":"'+config.ID+'", "method": "getblockhash", "params": ['+req.params.index+'] }'
          });
         const results = await response.json();
         res.json(results);
    } catch (err) {
        res.status(500).json({ message: err.message })
    }
  })

  router.get('/getblockheader/:hash', async (req, res) => {
    try {
        const nodeAddress = config.getNodeAddress(req.networkName);
        const response = await fetch(nodeAddress, {
            method: 'POST',
            headers: {
              'content-type': 'text/plain;',
              'Authorization': 'Basic ' + btoa(config.RPC_USERNAME + ':' + config.RPC_PASSWORD)
            },
            body: '{"jsonrpc": "1.0", "id":"'+config.ID+'", "method": "getblockheader", "params": ["'+req.params.hash+'", true] }'
          });
         const results = await response.json();
         res.json(results);
    } catch (err) {
        res.status(500).json({ message: err.message })
    }
  })

  router.get('/getdifficulty', async (req, res) => {
    try {
        const nodeAddress = config.getNodeAddress(req.networkName);
        const response = await fetch(nodeAddress, {
            method: 'POST',
            headers: {
              'content-type': 'text/plain;',
              'Authorization': 'Basic ' + btoa(config.RPC_USERNAME + ':' + config.RPC_PASSWORD)
            },
            body: '{"jsonrpc": "1.0", "id":"'+config.ID+'", "method": "getdifficulty", "params": [] }'
          });
         const results = await response.json();
         res.json(results);
    } catch (err) {
        res.status(500).json({ message: err.message })
    }
  })

  router.get('/getchaintips', async (req, res) => {
    try {
        const nodeAddress = config.getNodeAddress(req.networkName);
        const response = await fetch(nodeAddress, {
            method: 'POST',
            headers: {
              'content-type': 'text/plain;',
              'Authorization': 'Basic ' + btoa(config.RPC_USERNAME + ':' + config.RPC_PASSWORD)
            },
            body: '{"jsonrpc": "1.0", "id":"'+config.ID+'", "method": "getchaintips", "params": [] }'
          });
         const results = await response.json();
         res.json(results);
    } catch (err) {
        res.status(500).json({ message: err.message })
    }
  })

  router.get('/getchaintxstats', async (req, res) => {
    try {
        const nodeAddress = config.getNodeAddress(req.networkName);
        const response = await fetch(nodeAddress, {
            method: 'POST',
            headers: {
              'content-type': 'text/plain;',
              'Authorization': 'Basic ' + btoa(config.RPC_USERNAME + ':' + config.RPC_PASSWORD)
            },
            body: '{"jsonrpc": "1.0", "id":"'+config.ID+'", "method": "getchaintxstats", "params": [] }'
          });
         const results = await response.json();
         res.json(results);
    } catch (err) {
        res.status(500).json({ message: err.message })
    }
  })

  router.get('/getrawmempool/:verbose', async (req, res) => {
    try {
        const nodeAddress = config.getNodeAddress(req.networkName);
        const verbose = req.params.verbose === 'true' ? 'true' : 'false';
        const response = await fetch(nodeAddress, {
            method: 'POST',
            headers: {
              'content-type': 'text/plain;',
              'Authorization': 'Basic ' + btoa(config.RPC_USERNAME + ':' + config.RPC_PASSWORD)
            },
            body: '{"jsonrpc": "1.0", "id":"'+config.ID+'", "method": "getrawmempool", "params": ['+verbose+'] }'
          });
         const results = await response.json();
         res.json(results);
    } catch (err) {
        res.status(500).json({ message: err.message })
    }
  })

  router.get('/getrawmempool', async (req, res) => {
    try {
        const nodeAddress = config.getNodeAddress(req.networkName);
        const response = await fetch(nodeAddress, {
            method: 'POST',
            headers: {
              'content-type': 'text/plain;',
              'Authorization': 'Basic ' + btoa(config.RPC_USERNAME + ':' + config.RPC_PASSWORD)
            },
            body: '{"jsonrpc": "1.0", "id":"'+config.ID+'", "method": "getrawmempool", "params": [] }'
          });
         const results = await response.json();
         res.json(results);
    } catch (err) {
        res.status(500).json({ message: err.message })
    }
  })

  router.get('/gettxout/:txid/:vout', async (req, res) => {
    try {
        const nodeAddress = config.getNodeAddress(req.networkName);
        const response = await fetch(nodeAddress, {
            method: 'POST',
            headers: {
              'content-type': 'text/plain;',
              'Authorization': 'Basic ' + btoa(config.RPC_USERNAME + ':' + config.RPC_PASSWORD)
            },
            body: '{"jsonrpc": "1.0", "id":"'+config.ID+'", "method": "gettxout", "params": ["'+req.params.txid+'", '+req.params.vout+'] }'
          });
         const results = await response.json();
         res.json(results);
    } catch (err) {
        res.status(500).json({ message: err.message })
    }
  })

  router.get('/gettxoutsetinfo', async (req, res) => {
    try {
        const nodeAddress = config.getNodeAddress(req.networkName);
        const response = await fetch(nodeAddress, {
            method: 'POST',
            headers: {
              'content-type': 'text/plain;',
              'Authorization': 'Basic ' + btoa(config.RPC_USERNAME + ':' + config.RPC_PASSWORD)
            },
            body: '{"jsonrpc": "1.0", "id":"'+config.ID+'", "method": "gettxoutsetinfo", "params": [] }'
          });
         const results = await response.json();
         res.json(results);
    } catch (err) {
        res.status(500).json({ message: err.message })
    }
  })

  router.get('/verifychain', async (req, res) => {
    try {
        const nodeAddress = config.getNodeAddress(req.networkName);
        const response = await fetch(nodeAddress, {
            method: 'POST',
            headers: {
              'content-type': 'text/plain;',
              'Authorization': 'Basic ' + btoa(config.RPC_USERNAME + ':' + config.RPC_PASSWORD)
            },
            body: '{"jsonrpc": "1.0", "id":"'+config.ID+'", "method": "verifychain", "params": [] }'
          });
         const results = await response.json();
         res.json(results);
    } catch (err) {
        res.status(500).json({ message: err.message })
    }
  })

module.exports = router;