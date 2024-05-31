const Portfolio = require('./portfolio.js');
const PriceService = require('./priceService.js');

class PortfolioManager {
    constructor() {
        this.portfolio = new Portfolio();
        this.priceService = new PriceService();
        this.history = [];
    }

    addTransaction(symbol, amount, price, type = 'buy', timestamp = new Date()) {
        return this.portfolio.addTransaction(symbol, amount, price, type, timestamp);
    }

    async getPortfolioSummary() {
        const holdings = this.portfolio.getHoldings();
        const symbols = holdings.map(h => h.symbol);
        const currentPrices = await this.priceService.getCurrentPrices(symbols);
        const portfolioValue = this.portfolio.getPortfolioValue(currentPrices);

        const detailedHoldings = holdings.map(holding => {
            const currentPrice = currentPrices[holding.symbol] || 0;
            const currentValue = holding.amount * currentPrice;
            const profitLoss = currentValue - holding.totalCost;
            const profitLossPercentage = (profitLoss / holding.totalCost) * 100;

            return {
                ...holding,
                currentPrice,
                currentValue,
                profitLoss,
                profitLossPercentage
            };
        });

        // Save snapshot to history
        this.history.push({
            timestamp: new Date(),
            portfolioValue,
            detailedHoldings
        });

        return {
            timestamp: new Date(),
            portfolioValue,
            holdings: detailedHoldings
        };
    }

    getTransactionHistory() {
        return this.portfolio.transactions.sort((a, b) => b.timestamp - a.timestamp);
    }

    getPerformanceHistory() {
        return this.history.sort((a, b) => b.timestamp - a.timestamp);
    }

    exportToCSV() {
        const holdings = this.portfolio.getHoldings();
        let csv = 'Symbol,Amount,Average Price,Total Cost\n';
        
        holdings.forEach(holding => {
            csv += `${holding.symbol},${holding.amount},${holding.averagePrice.toFixed(2)},${holding.totalCost.toFixed(2)}\n`;
        });
        
        return csv;
    }
}

module.exports = PortfolioManager;