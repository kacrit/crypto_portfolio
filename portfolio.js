class CryptocurrencyPortfolio {
    constructor() {
        this.holdings = new Map();
        this.transactions = [];
    }

    // Add a cryptocurrency holding
    addHolding(symbol, amount, purchasePrice) {
        if (this.holdings.has(symbol)) {
            const existing = this.holdings.get(symbol);
            const totalAmount = existing.amount + amount;
            const avgPrice = ((existing.amount * existing.purchasePrice) + (amount * purchasePrice)) / totalAmount;
            
            this.holdings.set(symbol, {
                amount: totalAmount,
                purchasePrice: avgPrice
            });
        } else {
            this.holdings.set(symbol, {
                amount: amount,
                purchasePrice: purchasePrice
            });
        }

        this.transactions.push({
            type: 'BUY',
            symbol: symbol,
            amount: amount,
            price: purchasePrice,
            timestamp: new Date().toISOString()
        });
    }

    // Remove/sell a cryptocurrency holding
    removeHolding(symbol, amount, sellPrice) {
        if (!this.holdings.has(symbol)) {
            throw new Error(`No holdings found for ${symbol}`);
        }

        const holding = this.holdings.get(symbol);
        
        if (holding.amount < amount) {
            throw new Error(`Insufficient ${symbol} holdings`);
        }

        holding.amount -= amount;
        
        if (holding.amount === 0) {
            this.holdings.delete(symbol);
        }

        this.transactions.push({
            type: 'SELL',
            symbol: symbol,
            amount: amount,
            price: sellPrice,
            timestamp: new Date().toISOString()
        });
    }

    // Get current portfolio value
    async getPortfolioValue() {
        let totalValue = 0;
        let totalCost = 0;

        for (const [symbol, holding] of this.holdings) {
            try {
                const currentPrice = await CryptoAPI.getPrice(symbol);
                const currentValue = holding.amount * currentPrice;
                const costBasis = holding.amount * holding.purchasePrice;
                
                totalValue += currentValue;
                totalCost += costBasis;
            } catch (error) {
                console.error(`Error fetching price for ${symbol}:`, error.message);
            }
        }

        return {
            totalValue,
            totalCost,
            profitLoss: totalValue - totalCost,
            profitLossPercentage: totalCost > 0 ? ((totalValue - totalCost) / totalCost) * 100 : 0
        };
    }

    // Get portfolio summary
    async getPortfolioSummary() {
        const portfolioValue = await this.getPortfolioValue();
        const holdings = [];

        for (const [symbol, holding] of this.holdings) {
            try {
                const currentPrice = await CryptoAPI.getPrice(symbol);
                const currentValue = holding.amount * currentPrice;
                const costBasis = holding.amount * holding.purchasePrice;
                const profitLoss = currentValue - costBasis;

                holdings.push({
                    symbol,
                    amount: holding.amount,
                    purchasePrice: holding.purchasePrice,
                    currentPrice,
                    currentValue,
                    costBasis,
                    profitLoss,
                    profitLossPercentage: costBasis > 0 ? (profitLoss / costBasis) * 100 : 0
                });
            } catch (error) {
                console.error(`Error fetching price for ${symbol}:`, error.message);
            }
        }

        return {
            ...portfolioValue,
            holdings,
            transactionCount: this.transactions.length
        };
    }

    // Get transaction history
    getTransactionHistory() {
        return [...this.transactions].reverse(); // Return most recent first
    }
}