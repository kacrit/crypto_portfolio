const PortfolioManager = require('./portfolioManager.js');

// Example usage
async function main() {
    const portfolioManager = new PortfolioManager();

    // Add some sample transactions
    console.log('Adding transactions...\n');
    
    portfolioManager.addTransaction('BTC', 0.5, 40000, 'buy', '2024-01-01');
    portfolioManager.addTransaction('ETH', 2, 2500, 'buy', '2024-01-02');
    portfolioManager.addTransaction('ADA', 1000, 1.0, 'buy', '2024-01-03');
    portfolioManager.addTransaction('BTC', 0.1, 42000, 'buy', '2024-01-15');
    portfolioManager.addTransaction('ETH', 0.5, 2800, 'sell', '2024-01-20');

    // Get portfolio summary
    console.log('Portfolio Summary:');
    console.log('==================\n');
    
    const summary = await portfolioManager.getPortfolioSummary();
    
    console.log('Overall Performance:');
    console.log(`Total Value: $${summary.portfolioValue.totalValue.toFixed(2)}`);
    console.log(`Total Cost: $${summary.portfolioValue.totalCost.toFixed(2)}`);
    console.log(`Profit/Loss: $${summary.portfolioValue.profitLoss.toFixed(2)}`);
    console.log(`Profit/Loss %: ${summary.portfolioValue.profitLossPercentage.toFixed(2)}%\n`);

    console.log('Holdings:');
    console.log('Symbol\tAmount\tAvg Price\tCurr Price\tValue\t\tP/L\t\tP/L %');
    console.log('------\t------\t---------\t----------\t-----\t\t---\t\t-----');
    
    summary.holdings.forEach(holding => {
        console.log(
            `${holding.symbol}\t` +
            `${holding.amount.toFixed(4)}\t` +
            `$${holding.averagePrice.toFixed(2)}\t\t` +
            `$${holding.currentPrice.toFixed(2)}\t\t` +
            `$${holding.currentValue.toFixed(2)}\t` +
            `$${holding.profitLoss.toFixed(2)}\t` +
            `${holding.profitLossPercentage.toFixed(2)}%`
        );
    });

    console.log('\nTransaction History:');
    console.log('====================');
    const transactions = portfolioManager.getTransactionHistory();
    transactions.forEach((tx, index) => {
        console.log(`${index + 1}. ${tx.timestamp.toLocaleDateString()} - ${tx.type.toUpperCase()} ${tx.amount} ${tx.symbol} @ $${tx.price}`);
    });

    console.log('\nCSV Export:');
    console.log(portfolioManager.exportToCSV());
}

// Run the example
main().catch(console.error);