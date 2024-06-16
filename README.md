## Cryptocurrency Portfolio Tracker

A simple Node.js application to track and monitor cryptocurrency portfolio performance.

### Installation

1. Make sure you have Node.js installed on your system
2. Download all the files to a directory
3. Run `npm install` (though no external dependencies are required for basic functionality)

### Usage

1. **Basic Setup**:
   ```bash
   node app.js
   ```

2. **Customizing Your Portfolio**:
   Modify the `app.js` file to add your own transactions:

   ```javascript
   portfolioManager.addTransaction('SYMBOL', AMOUNT, PRICE, 'buy/sell', DATE);
   ```

   Example:
   ```javascript
   portfolioManager.addTransaction('BTC', 1.5, 45000, 'buy');
   portfolioManager.addTransaction('ETH', 10, 3000, 'buy');
   ```

3. **Getting Portfolio Summary**:
   ```javascript
   const summary = await portfolioManager.getPortfolioSummary();
   console.log(summary);
   ```

### Features

- **Track Holdings**: Monitor amounts, average prices, and total cost for each cryptocurrency
- **Real-time Performance**: Calculate current value, profit/loss, and percentage changes
- **Transaction History**: Keep record of all buy/sell transactions
- **CSV Export**: Export your holdings to CSV format
- **Performance Tracking**: Historical performance data

### File Structure

- `portfolio.js` - Core portfolio management class
- `priceService.js` - Mock price service (replace with real API in production)
- `portfolioManager.js` - Main manager class combining portfolio and price services
- `app.js` - Example usage and demonstration
- `package.json` - Node.js package configuration

### Extending the Application

To use real price data, modify `priceService.js` to integrate with a cryptocurrency API like:
- CoinGecko API
- CoinMarketCap API
- Binance API

### Example Output

The application will display:
- Overall portfolio performance (total value, cost, P/L)
- Detailed holdings with current prices and performance
- Transaction history
- CSV export of current holdings

### Note

This is a simplified version for demonstration purposes. For production use, consider adding:
- Database persistence
- Real API integration
- User authentication
- Web interface
- More sophisticated reporting