module.exports = Object.freeze({
    RPC_USERNAME: process.env.RPC_USERNAME,
    RPC_PASSWORD: process.env.RPC_PASSWORD,
    ID: "verus-rest-api-v1.0.0",
    
    // Get node address for a specific network
    getNodeAddress: (networkName) => {
        const envKey = `NETWORK_${networkName.toUpperCase()}_ADDRESS`;
        const address = process.env[envKey];
        
        if (!address) {
            throw new Error(`Network "${networkName}" not configured. Set ${envKey} in .env`);
        }
        return address;
    },
    
    // Get list of available networks
    getAvailableNetworks: () => {
        const networks = [];
        for (const key in process.env) {
            if (key.startsWith('NETWORK_') && key.endsWith('_ADDRESS')) {
                const networkName = key.replace('NETWORK_', '').replace('_ADDRESS', '').toLowerCase();
                networks.push(networkName);
            }
        }
        return networks;
    }
});