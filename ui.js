class PortfolioUI {
    constructor(portfolio) {
        this.portfolio = portfolio;
        this.initializeEventListeners();
        this.refreshPortfolio();
    }

    initializeEventListeners() {
        // Add holding form
        document.getElementById('addHoldingForm').addEventListener('submit', (e) => {
            e.preventDefault();
            this.addHolding();
        });

        // Remove holding form
        document.getElementById('removeHoldingForm').addEventListener('submit', (e) => {
            e.preventDefault();
            this.removeHolding();
        });

        // Refresh button
        document.getElementById('refreshBtn').addEventListener('click', () => {
            this.refreshPortfolio();
        });

        // Export button
        document.getElementById('exportBtn').addEventListener('click', () => {
            PortfolioStorage.exportPortfolio(this.portfolio);
        });

        // Clear button
        document.getElementById('clearBtn').addEventListener('click', () => {
            if (confirm('Are you sure you want to clear all portfolio data?')) {
                PortfolioStorage.clearPortfolio();
                this.portfolio = new CryptocurrencyPortfolio();
                this.refreshPortfolio();
            }
        });

        // Auto-save when making changes
        setInterval(() => {
            PortfolioStorage.savePortfolio(this.portfolio);
        }, 5000);
    }

    async addHolding() {
        const symbol = document.getElementById('symbol').value.trim().toUpperCase();
        const amount = parseFloat(document.getElementById('amount').value);
        const price = parseFloat(document.getElementById('price').value);

        if (!symbol || isNaN(amount) || isNaN(price) || amount <= 0 || price <= 0) {
            this.showMessage('Please enter valid values for all fields', 'error');
            return;
        }

        try {
            this.portfolio.addHolding(symbol, amount, price);
            document.getElementById('addHoldingForm').reset();
            this.showMessage(`Added ${amount} ${symbol} to portfolio`, 'success');
            await this.refreshPortfolio();
            PortfolioStorage.savePortfolio(this.portfolio);
        } catch (error) {
            this.showMessage(`Error: ${error.message}`, 'error');
        }
    }

    async removeHolding() {
        const symbol = document.getElementById('removeSymbol').value.trim().toUpperCase();
        const amount = parseFloat(document.getElementById('removeAmount').value);
        const price = parseFloat(document.getElementById('removePrice').value);

        if (!symbol || isNaN(amount) || isNaN(price) || amount <= 0 || price <= 0) {
            this.showMessage('Please enter valid values for all fields', 'error');
            return;
        }

        try {
            this.portfolio.removeHolding(symbol, amount, price);
            document.getElementById('removeHoldingForm').reset();
            this.showMessage(`Sold ${amount} ${symbol} from portfolio`, 'success');
            await this.refreshPortfolio();
            PortfolioStorage.savePortfolio(this.portfolio);
        } catch (error) {
            this.showMessage(`Error: ${error.message}`, 'error');
        }
    }

    async refreshPortfolio() {
        try {
            this.showLoading();
            const summary = await this.portfolio.getPortfolioSummary();
            this.updatePortfolioDisplay(summary);
            this.updateTransactionHistory();
            this.hideLoading();
        } catch (error) {
            this.showMessage(`Error refreshing portfolio: ${error.message}`, 'error');
            this.hideLoading();
        }
    }

    updatePortfolioDisplay(summary) {
        // Update overall portfolio metrics
        document.getElementById('totalValue').textContent = `$${summary.totalValue.toFixed(2)}`;
        document.getElementById('totalCost').textContent = `$${summary.totalCost.toFixed(2)}`;
        
        const profitLossElement = document.getElementById('profitLoss');
        profitLossElement.textContent = `$${summary.profitLoss.toFixed(2)}`;
        profitLossElement.className = summary.profitLoss >= 0 ? 'positive' : 'negative';
        
        const profitLossPercentElement = document.getElementById('profitLossPercent');
        profitLossPercentElement.textContent = `${summary.profitLossPercentage.toFixed(2)}%`;
        profitLossPercentElement.className = summary.profitLossPercentage >= 0 ? 'positive' : 'negative';

        // Update holdings table
        const holdingsTable = document.getElementById('holdingsTable');
        holdingsTable.innerHTML = summary.holdings.map(holding => `
            <tr>
                <td>${holding.symbol}</td>
                <td>${holding.amount.toFixed(6)}</td>
                <td>$${holding.purchasePrice.toFixed(2)}</td>
                <td>$${holding.currentPrice.toFixed(2)}</td>
                <td>$${holding.currentValue.toFixed(2)}</td>
                <td class="${holding.profitLoss >= 0 ? 'positive' : 'negative'}">
                    $${holding.profitLoss.toFixed(2)}
                </td>
                <td class="${holding.profitLossPercentage >= 0 ? 'positive' : 'negative'}">
                    ${holding.profitLossPercentage.toFixed(2)}%
                </td>
            </tr>
        `).join('') || '<tr><td colspan="7">No holdings found</td></tr>';
    }

    updateTransactionHistory() {
        const transactions = this.portfolio.getTransactionHistory();
        const transactionsList = document.getElementById('transactionsList');
        
        transactionsList.innerHTML = transactions.slice(0, 10).map(transaction => `
            <div class="transaction-item">
                <span class="transaction-type ${transaction.type.toLowerCase()}">${transaction.type}</span>
                <span class="transaction-symbol">${transaction.symbol}</span>
                <span class="transaction-amount">${transaction.amount}</span>
                <span class="transaction-price">@ $${transaction.price}</span>
                <span class="transaction-date">${new Date(transaction.timestamp).toLocaleDateString()}</span>
            </div>
        `).join('') || '<div class="transaction-item">No transactions found</div>';
    }

    showMessage(message, type) {
        const messageDiv = document.getElementById('message');
        messageDiv.textContent = message;
        messageDiv.className = `message ${type}`;
        messageDiv.style.display = 'block';
        
        setTimeout(() => {
            messageDiv.style.display = 'none';
        }, 5000);
    }

    showLoading() {
        document.getElementById('loading').style.display = 'block';
    }

    hideLoading() {
        document.getElementById('loading').style.display = 'none';
    }
}