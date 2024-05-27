class PriceService {
    constructor() {
        // Mock price data - in real implementation, you'd fetch from an API
        this.mockPrices = {
            'BTC': 45000,
            'ETH': 3000,
            'ADA': 1.2,
            'DOT': 25,
            'LINK': 18
        };
    }

    async getCurrentPrices(symbols) {
        // Simulate API delay
        await new Promise(resolve => setTimeout(resolve, 100));
        
        const prices = {};
        symbols.forEach(symbol => {
            // Add some random fluctuation to mock real price changes
            const basePrice = this.mockPrices[symbol] || 100;
            const fluctuation = (Math.random() - 0.5) * basePrice * 0.1; // ±5% fluctuation
            prices[symbol] = basePrice + fluctuation;
        });

        return prices;
    }

    async getAllPrices() {
        return this.getCurrentPrices(Object.keys(this.mockPrices));
    }
}

module.exports = PriceService;