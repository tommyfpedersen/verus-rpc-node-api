const config = require('../config');
const express = require('express');
const fflate = require("fflate");
const router = express.Router();

router.get('/getidentity/:identity', async (req, res) => {
  try {
    const nodeAddress = config.getNodeAddress(req.networkName);
    const response = await fetch(nodeAddress, {
      method: 'POST',
      headers: {
        'content-type': 'text/plain;',
        'Authorization': 'Basic ' + btoa(config.RPC_USERNAME + ':' + config.RPC_PASSWORD)
      },
      body: '{"jsonrpc": "1.0", "id":"' + config.ID + '", "method": "getidentity", "params": ["' + req.params.identity + '"] }'
    });
    const results = await response.json();
    res.json(results);
  } catch (err) {
    res.status(500).json({ message: err.message })
  }
})

router.get('/getidentityhistory/:identity', async (req, res) => {
  try {
    const nodeAddress = config.getNodeAddress(req.networkName);
    const response = await fetch(nodeAddress, {
      method: 'POST',
      headers: {
        'content-type': 'text/plain;',
        'Authorization': 'Basic ' + btoa(config.RPC_USERNAME + ':' + config.RPC_PASSWORD)
      },
      body: '{"jsonrpc": "1.0", "id":"' + config.ID + '", "method": "getidentityhistory", "params": ["' + req.params.identity + '"] }'
    });
    const results = await response.json();
    res.json(results);
  } catch (err) {
    res.status(500).json({ message: err.message })
  }
})

router.get('/getidentityhistory/:identity/html/:version', async (req, res) => {

  const vdxfidMetaData = await getvdxfid(req.params.identity.replace("@", "::html.metadata"), req.networkName);
  const vdxfidMetaDataInfo = await getvdxfid(req.params.identity.replace("@", "::html.metadata.info"), req.networkName);

  const vdxfidHtml = await getvdxfid(req.params.identity.replace("@", "::html"), req.networkName);
  const vdxfidHtmlData = await getvdxfid(req.params.identity.replace("@", "::html.data"), req.networkName);
  const vdxfidHtmlInfo = await getvdxfid(req.params.identity.replace("@", "::html.info"), req.networkName);

  const vdfxContentMultimapDescriptor = "i4GC1YGEVD21afWudGoFJVdnfjJ5XWnCQv";

  console.log(vdxfidMetaData);
  console.log(vdxfidMetaDataInfo);
  console.log(vdxfidHtml);
  console.log(vdxfidHtmlData);
  console.log(vdxfidHtmlInfo);
  console.log("------");


  const metaDataInfo = {};
  let htmlDataCompressedBase64 = "";

  const htmlDataParts = [];


  try {
    const nodeAddress = config.getNodeAddress(req.networkName);
    const response = await fetch(nodeAddress, {
      method: 'POST',
      headers: {
        'content-type': 'text/plain;',
        'Authorization': 'Basic ' + btoa(config.RPC_USERNAME + ':' + config.RPC_PASSWORD)
      },
      body: '{"jsonrpc": "1.0", "id":"' + config.ID + '", "method": "getidentityhistory", "params": ["' + req.params.identity + '"] }'
    });

    const results = await response.json();

    const contentMultiMap = results.result.history.map(item => {
      return item.identity.contentmultimap;
    });

    console.log(contentMultiMap)
    console.log(".....")

    contentMultiMap.map(content => {

      // TODO - check metadata - find matching version number from param :version if exist

      // find all html parts with matching version number return param :version if exist
      if (content[vdxfidHtml]) {

        let htmlPart = {}
        content[vdxfidHtml].map(descriptorItem => {

         
          if (descriptorItem[vdfxContentMultimapDescriptor]) {

            //data
            if (descriptorItem[vdfxContentMultimapDescriptor].label === vdxfidHtmlData) {
              htmlPart.data = descriptorItem[vdfxContentMultimapDescriptor]?.objectdata?.message;
            }

            //info
            if (descriptorItem[vdfxContentMultimapDescriptor].label === vdxfidHtmlInfo) {
              htmlPart.info = JSON.parse(descriptorItem[vdfxContentMultimapDescriptor]?.objectdata?.message);
            }
           
          }
        })

        //save 
        htmlDataParts.push(htmlPart);
        htmlPart = {};
      }
    });

    htmlDataParts.map(dataPart =>{
      htmlDataCompressedBase64 = htmlDataCompressedBase64 + dataPart.data;
    })

     // Decode base64 to binary
     const binaryString = atob(htmlDataCompressedBase64);
     const bytes = new Uint8Array(binaryString.length);
     for (let i = 0; i < binaryString.length; i++) {
         bytes[i] = binaryString.charCodeAt(i);
     }

     // Decompress using fflate
     const decompressedHTML = fflate.gunzipSync(bytes);
     const html = new TextDecoder().decode(decompressedHTML);

     res.send(html)
     
  } catch (err) {
    res.status(500).json({ message: err.message })
  }
})

async function getvdxfid(identity, networkName) {
  try {
    const nodeAddress = config.getNodeAddress(networkName);
    const response = await fetch(nodeAddress, {
      method: 'POST',
      headers: {
        'content-type': 'text/plain;',
        'Authorization': 'Basic ' + btoa(config.RPC_USERNAME + ':' + config.RPC_PASSWORD)
      },
      body: '{"jsonrpc": "1.0", "id":"' + config.ID + '", "method": "getvdxfid", "params": ["' + identity + '"] }'
    });
    const results = await response.json();
    return results?.result?.vdxfid;
  } catch (err) {
    console.error(err.message);
  }
}

module.exports = router;