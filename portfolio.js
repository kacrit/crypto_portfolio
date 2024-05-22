class Portfolio {
    constructor() {
        this.holdings = new Map();
        this.transactions = [];
    }

    addTransaction(symbol, amount, price, type = 'buy', timestamp = new Date()) {
        const transaction = {
            symbol: symbol.toUpperCase(),
            amount: parseFloat(amount),
            price: parseFloat(price),
            type: type.toLowerCase(),
            timestamp: new Date(timestamp),
            totalValue: parseFloat(amount) * parseFloat(price)
        };

        this.transactions.push(transaction);
        this.updateHoldings(transaction);
        return transaction;
    }

    updateHoldings(transaction) {
        const symbol = transaction.symbol;
        const current = this.holdings.get(symbol) || { amount: 0, totalCost: 0 };

        if (transaction.type === 'buy') {
            current.amount += transaction.amount;
            current.totalCost += transaction.totalValue;
        } else if (transaction.type === 'sell') {
            current.amount -= transaction.amount;
            current.totalCost -= transaction.totalValue;
        }

        if (current.amount <= 0) {
            this.holdings.delete(symbol);
        } else {
            this.holdings.set(symbol, current);
        }
    }

    getHoldings() {
        return Array.from(this.holdings.entries()).map(([symbol, holding]) => ({
            symbol,
            amount: holding.amount,
            averagePrice: holding.totalCost / holding.amount,
            totalCost: holding.totalCost
        }));
    }

    getPortfolioValue(currentPrices) {
        let totalValue = 0;
        let totalCost = 0;
        
        this.getHoldings().forEach(holding => {
            const currentPrice = currentPrices[holding.symbol] || 0;
            const currentValue = holding.amount * currentPrice;
            totalValue += currentValue;
            totalCost += holding.totalCost;
        });

        return {
            totalValue,
            totalCost,
            profitLoss: totalValue - totalCost,
            profitLossPercentage: totalCost > 0 ? ((totalValue - totalCost) / totalCost) * 100 : 0
        };
    }
}

module.exports = Portfolio;