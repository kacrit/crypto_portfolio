class CryptoAPI {
    static async getPrice(symbol) {
        // Convert symbol to format expected by API (e.g., BTC -> bitcoin)
        const coinId = this.normalizeSymbol(symbol);
        
        try {
            // Using CoinGecko API (free, no API key required for basic usage)
            const response = await fetch(
                `https://api.coingecko.com/api/v3/simple/price?ids=${coinId}&vs_currencies=usd`
            );
            
            if (!response.ok) {
                throw new Error(`API request failed: ${response.status}`);
            }
            
            const data = await response.json();
            
            if (!data[coinId] || !data[coinId].usd) {
                throw new Error(`Price not found for ${symbol}`);
            }
            
            return data[coinId].usd;
        } catch (error) {
            console.error(`Error fetching price for ${symbol}:`, error.message);
            throw error;
        }
    }

    static normalizeSymbol(symbol) {
        const symbolMap = {
            'BTC': 'bitcoin',
            'ETH': 'ethereum',
            'ADA': 'cardano',
            'DOT': 'polkadot',
            'LINK': 'chainlink',
            'LTC': 'litecoin',
            'BCH': 'bitcoin-cash',
            'XRP': 'ripple',
            'DOGE': 'dogecoin',
            'SOL': 'solana',
            'MATIC': 'matic-network',
            'AVAX': 'avalanche-2',
            'ATOM': 'cosmos',
            'UNI': 'uniswap',
            'AAVE': 'aave'
        };
        
        return symbolMap[symbol.toUpperCase()] || symbol.toLowerCase();
    }

    static async getMultiplePrices(symbols) {
        const coinIds = symbols.map(symbol => this.normalizeSymbol(symbol)).join(',');
        
        try {
            const response = await fetch(
                `https://api.coingecko.com/api/v3/simple/price?ids=${coinIds}&vs_currencies=usd`
            );
            
            if (!response.ok) {
                throw new Error(`API request failed: ${response.status}`);
            }
            
            const data = await response.json();
            const prices = {};
            
            symbols.forEach(symbol => {
                const coinId = this.normalizeSymbol(symbol);
                prices[symbol] = data[coinId]?.usd || null;
            });
            
            return prices;
        } catch (error) {
            console.error('Error fetching multiple prices:', error.message);
            throw error;
        }
    }
}