const config = require('../config');
const express = require('express');
const router = express.Router();

router.get('/', async (req, res) => {
  try {
    const networks = config.getAvailableNetworks();
    const healthStatus = {
      timestamp: new Date().toISOString(),
      overall_status: 'checking',
      networks: {}
    };

    const checks = networks.map(network => checkNetworkHealth(network));
    const results = await Promise.all(checks);

    let allOnline = true;
    results.forEach((result, index) => {
      healthStatus.networks[networks[index]] = result;
      if (result.status !== 'online') {
        allOnline = false;
      }
    });

    healthStatus.overall_status = allOnline ? 'online' : 'degraded';
    healthStatus.online_count = results.filter(r => r.status === 'online').length;
    healthStatus.total_networks = results.length;

    const statusCode = allOnline ? 200 : 207;
    res.status(statusCode).json(healthStatus);
  } catch (err) {
    res.status(500).json({
      timestamp: new Date().toISOString(),
      error: 'Health check failed',
      message: err.message
    });
  }
});

router.get('/:network', async (req, res) => {
  try {
    const network = req.params.network.toLowerCase();
    
    if (!config.getAvailableNetworks().includes(network)) {
      return res.status(404).json({
        error: 'Network not found',
        network: network,
        available_networks: config.getAvailableNetworks()
      });
    }

    const health = await checkNetworkHealth(network);
    const statusCode = health.status === 'online' ? 200 : 503;
    
    res.status(statusCode).json({
      timestamp: new Date().toISOString(),
      network: network,
      ...health
    });
  } catch (err) {
    res.status(500).json({
      timestamp: new Date().toISOString(),
      error: 'Health check failed',
      message: err.message
    });
  }
});

router.get('/all/detailed', async (req, res) => {
  try {
    const networks = config.getAvailableNetworks();
    const detailedHealth = {
      timestamp: new Date().toISOString(),
      networks: {}
    };

    const checks = networks.map(network => checkNetworkHealthDetailed(network));
    const results = await Promise.all(checks);

    results.forEach((result, index) => {
      detailedHealth.networks[networks[index]] = result;
    });

    res.json(detailedHealth);
  } catch (err) {
    res.status(500).json({
      timestamp: new Date().toISOString(),
      error: 'Detailed health check failed',
      message: err.message
    });
  }
});

async function checkNetworkHealth(network) {
  const startTime = Date.now();
  
  try {
    const nodeAddress = config.getNodeAddress(network);
    
    const controller = new AbortController();
    const timeoutId = setTimeout(() => controller.abort(), 300000);

    const response = await fetch(nodeAddress, {
      method: 'POST',
      headers: {
        'content-type': 'text/plain;',
        'Authorization': 'Basic ' + btoa(config.RPC_USERNAME + ':' + config.RPC_PASSWORD)
      },
      body: '{"jsonrpc": "1.0", "id":"health-check", "method": "getmininginfo", "params": [] }',
      signal: controller.signal
    });

    clearTimeout(timeoutId);
    const responseTime = Date.now() - startTime;

    if (!response.ok) {
      return {
        status: 'offline',
        status_code: response.status,
        response_time_ms: responseTime,
        reason: `HTTP ${response.status} ${response.statusText}`
      };
    }

    const contentType = response.headers.get('content-type');
    if (!contentType || !contentType.includes('application/json')) {
      return {
        status: 'offline',
        status_code: response.status,
        response_time_ms: responseTime,
        reason: `Invalid content type: ${contentType || 'unknown'}`
      };
    }

    const data = await response.json();

    if (data.error) {
      return {
        status: 'offline',
        response_time_ms: responseTime,
        reason: `RPC error: ${data.error.message || JSON.stringify(data.error)}`
      };
    }

    if (!data.result || typeof data.result !== 'object') {
      return {
        status: 'offline',
        response_time_ms: responseTime,
        reason: 'Invalid response format'
      };
    }

    return {
      status: 'online',
      blocks: data.result.blocks,
      difficulty: data.result.difficulty,
      response_time_ms: responseTime
    };
  } catch (err) {
    const responseTime = Date.now() - startTime;
    
    if (err.name === 'AbortError') {
      return {
        status: 'offline',
        response_time_ms: responseTime,
        reason: 'Request timeout (>5m)'
      };
    }

    return {
      status: 'offline',
      response_time_ms: responseTime,
      reason: err.message
    };
  }
}

async function checkNetworkHealthDetailed(network) {
  const startTime = Date.now();
  
  try {
    const nodeAddress = config.getNodeAddress(network);
    
    const controller = new AbortController();
    const timeoutId = setTimeout(() => controller.abort(), 300000);

    // Check 1: Mining info
    const miningInfoResponse = await fetch(nodeAddress, {
      method: 'POST',
      headers: {
        'content-type': 'text/plain;',
        'Authorization': 'Basic ' + btoa(config.RPC_USERNAME + ':' + config.RPC_PASSWORD)
      },
      body: '{"jsonrpc": "1.0", "id":"health-check", "method": "getmininginfo", "params": [] }',
      signal: controller.signal
    });

    if (!miningInfoResponse.ok) {
      clearTimeout(timeoutId);
      return {
        status: 'offline',
        api_url: nodeAddress,
        response_time_ms: Date.now() - startTime,
        checks: {
          connectivity: 'failed',
          reason: `HTTP ${miningInfoResponse.status}`
        }
      };
    }

    const miningInfoData = await miningInfoResponse.json();

    // Check 2: Blockchain info
    const chainInfoResponse = await fetch(nodeAddress, {
      method: 'POST',
      headers: {
        'content-type': 'text/plain;',
        'Authorization': 'Basic ' + btoa(config.RPC_USERNAME + ':' + config.RPC_PASSWORD)
      },
      body: '{"jsonrpc": "1.0", "id":"health-check", "method": "getblockchaininfo", "params": [] }',
      signal: controller.signal
    });

    clearTimeout(timeoutId);
    const responseTime = Date.now() - startTime;

    if (!chainInfoResponse.ok) {
      return {
        status: 'online',
        api_url: nodeAddress,
        response_time_ms: responseTime,
        blocks: miningInfoData.result?.blocks,
        difficulty: miningInfoData.result?.difficulty,
        checks: {
          mining_info: 'success',
          blockchain_info: 'failed'
        }
      };
    }

    const chainInfo = await chainInfoResponse.json();

    return {
      status: 'online',
      api_url: nodeAddress,
      response_time_ms: responseTime,
      blocks: miningInfoData.result?.blocks,
      difficulty: miningInfoData.result?.difficulty,
      chain_name: chainInfo.result?.name || 'unknown',
      confirmations: chainInfo.result?.blocks || 'unknown',
      verification_progress: chainInfo.result?.verificationprogress || 'unknown',
      checks: {
        connectivity: 'success',
        mining_info: 'success',
        blockchain_info: 'success'
      }
    };
  } catch (err) {
    const responseTime = Date.now() - startTime;
    
    return {
      status: 'offline',
      response_time_ms: responseTime,
      checks: {
        connectivity: 'failed',
        reason: err.message || err.name
      }
    };
  }
}

module.exports = router;
