class PortfolioStorage {
    static STORAGE_KEY = 'cryptoPortfolio';

    // Save portfolio to localStorage
    static savePortfolio(portfolio) {
        try {
            const data = {
                holdings: Array.from(portfolio.holdings.entries()),
                transactions: portfolio.transactions
            };
            localStorage.setItem(this.STORAGE_KEY, JSON.stringify(data));
            return true;
        } catch (error) {
            console.error('Error saving portfolio:', error.message);
            return false;
        }
    }

    // Load portfolio from localStorage
    static loadPortfolio() {
        try {
            const saved = localStorage.getItem(this.STORAGE_KEY);
            if (!saved) return null;
            
            const data = JSON.parse(saved);
            const portfolio = new CryptocurrencyPortfolio();
            
            // Restore holdings
            portfolio.holdings = new Map(data.holdings);
            
            // Restore transactions
            portfolio.transactions = data.transactions || [];
            
            return portfolio;
        } catch (error) {
            console.error('Error loading portfolio:', error.message);
            return null;
        }
    }

    // Clear portfolio data
    static clearPortfolio() {
        try {
            localStorage.removeItem(this.STORAGE_KEY);
            return true;
        } catch (error) {
            console.error('Error clearing portfolio:', error.message);
            return false;
        }
    }

    // Export portfolio data as JSON file
    static exportPortfolio(portfolio) {
        try {
            const data = {
                holdings: Array.from(portfolio.holdings.entries()),
                transactions: portfolio.transactions,
                exportDate: new Date().toISOString()
            };
            
            const blob = new Blob([JSON.stringify(data, null, 2)], { type: 'application/json' });
            const url = URL.createObjectURL(blob);
            const a = document.createElement('a');
            a.href = url;
            a.download = `crypto-portfolio-${new Date().toISOString().split('T')[0]}.json`;
            document.body.appendChild(a);
            a.click();
            document.body.removeChild(a);
            URL.revokeObjectURL(url);
            
            return true;
        } catch (error) {
            console.error('Error exporting portfolio:', error.message);
            return false;
        }
    }
}