const config = require('../config');
const express = require('express');
const router = express.Router();

router.get('/getmininginfo', async (req, res) => {
    try {
        const nodeAddress = config.getNodeAddress(req.networkName);
        const response = await fetch(nodeAddress, {
            method: 'POST',
            headers: {
              'content-type': 'text/plain;',
              'Authorization': 'Basic ' + btoa(config.RPC_USERNAME + ':' + config.RPC_PASSWORD)
            },
            body: '{"jsonrpc": "1.0", "id":"'+config.ID+'", "method": "getmininginfo", "params": [] }'
          });
         
         if (!response.ok) {
           return res.status(response.status).json({ 
             error: `API returned ${response.status}`,
             message: `${req.networkName} API server error. Status: ${response.status} ${response.statusText}`,
             network: req.networkName,
             api_url: nodeAddress
           });
         }

         const contentType = response.headers.get('content-type');
         if (!contentType || !contentType.includes('application/json')) {
           return res.status(502).json({ 
             error: 'Invalid response from API',
             message: `${req.networkName} API returned non-JSON response (${contentType || 'unknown'})`,
             network: req.networkName,
             api_url: nodeAddress,
             hint: 'The API server may be down or misconfigured'
           });
         }

         const results = await response.json();
         res.json(results);
    } catch (err) {
        res.status(500).json({ 
          message: err.message,
          error: 'Failed to connect to API',
          network: req.networkName
        })
    }
  })

  router.get('/getblocksubsidy/:height', async (req, res) => {
    try {
        const nodeAddress = config.getNodeAddress(req.networkName);
        const response = await fetch(nodeAddress, {
            method: 'POST',
            headers: {
              'content-type': 'text/plain;',
              'Authorization': 'Basic ' + btoa(config.RPC_USERNAME + ':' + config.RPC_PASSWORD)
            },
            body: '{"jsonrpc": "1.0", "id":"'+config.ID+'", "method": "getblocksubsidy", "params": ['+req.params.height+'] }'
          });
         
         if (!response.ok) {
           return res.status(response.status).json({ 
             error: `API returned ${response.status}`,
             message: `${req.networkName} API server error. Status: ${response.status} ${response.statusText}`,
             network: req.networkName,
             api_url: nodeAddress
           });
         }

         const contentType = response.headers.get('content-type');
         if (!contentType || !contentType.includes('application/json')) {
           return res.status(502).json({ 
             error: 'Invalid response from API',
             message: `${req.networkName} API returned non-JSON response (${contentType || 'unknown'})`,
             network: req.networkName,
             api_url: nodeAddress,
             hint: 'The API server may be down or misconfigured'
           });
         }

         const results = await response.json();
         res.json(results);
    } catch (err) {
        res.status(500).json({ 
          message: err.message,
          error: 'Failed to connect to API',
          network: req.networkName
        })
    }
  })

module.exports = router;