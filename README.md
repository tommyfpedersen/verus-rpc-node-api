# verus-rpc-node-api

Free to use Verus node express RPC API framework.

Useful for Javascript developers and can be used as a base RPC API for your dApps.

# Requirements

A running Verus Node

## Multi-Network Support (v2.0)

This API now supports multiple Verus networks simultaneously through a single Express server.

# Setup

1. Install and run Verus CLI Wallet / Verus Desktop App
2. Clone or download this repository
3. Find the rpc_user and rpc_password and rpc_port in VRSC.conf

- windows: %appdata%\Komodo\VRSC
- linux: ~/.komodo/VRSC
- macOS: ~/Library/Application Support/Komodo/VRSC
- https://wiki.verus.io/#!faq-windows/winfaq-03_verus_desktop_locations.md

regarding PBaaS

- linux: cd ~/.verus/
  vARRR -> e9e10955b7d16031e3d6f55d9c908a038e3ae47d
  vDEX -> 53fe39eea8c06bba32f1a4e20db67e5524f0309d
  CHIPS -> f315367528394674d45277e369629605a1c3ce9f

4. Change the username and password so VRSC and all PBaaS use the same user and password.
5. create a .env file, add your selected RPC_USERNAME and RPC_PASSWORD with the following:

RPC_USERNAME=<your common vrsc and pbaas username>
RPC_PASSWORD=<your common vrsc and pbass password>

6. add the networks / pbaas you like to use in the .env file e.g.

NETWORK_VRSC_ADDRESS=http://127.0.0.1:27486/ ##https://api.verus.services
NETWORK_VRSCTEST_ADDRESS=http://127.0.0.1:18843/ ##https://api.verustest.net
NETWORK_VARRR_ADDRESS=http://127.0.0.1:20778/ ##https://vapi.piratechain.com
NETWORK_VDEX_ADDRESS=http://127.0.0.1:21778/ ##https://api.vdex.to
NETWORK_CHIPS_ADDRESS=http://127.0.0.1:22778/ ##https://api.chips.cash

6. Run NPM install
7. Run node index.js or npm start
8. Open your browser and go to the page http://localhost:9009/ and e.g http://localhost:9009/vrsc/mining/getmininginfo or http://localhost:9009/health

# Options available to the Verus RPC client.

https://wiki.verus.io/#!faq-cli/clifaq-02_verus_commands.md
