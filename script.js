// Personal Finance Assistant Application
class FinanceApp {
    constructor() {
        this.transactions = JSON.parse(localStorage.getItem('transactions')) || [];
        this.budgets = JSON.parse(localStorage.getItem('budgets')) || [];
        this.investments = JSON.parse(localStorage.getItem('investments')) || [];
        this.goals = JSON.parse(localStorage.getItem('goals')) || [];
        this.bills = JSON.parse(localStorage.getItem('bills')) || [];
        this.challenges = JSON.parse(localStorage.getItem('challenges')) || [];
        this.currentChatSession = this.generateSessionId();
        this.currentSection = 'dashboard';
        
        this.init();
    }

    init() {
        this.setupEventListeners();
        this.updateDashboard();
        this.loadSampleData();
    }

    setupEventListeners() {
        // Navigation
        document.querySelectorAll('.nav-item').forEach(item => {
            item.addEventListener('click', (e) => {
                const section = e.currentTarget.dataset.section;
                this.switchSection(section);
            });
        });

        // Modal controls
        const transactionModal = document.getElementById('transaction-modal');
        const investmentModal = document.getElementById('investment-modal');
        const budgetModal = document.getElementById('budget-modal');
        const goalModal = document.getElementById('goal-modal');
        const addTransactionBtn = document.getElementById('add-transaction-btn');
        const addInvestmentBtn = document.getElementById('add-investment-btn');
        const createBudgetBtn = document.getElementById('create-budget-btn');
        const addGoalBtn = document.getElementById('add-goal-btn');
        const transactionForm = document.getElementById('transaction-form');
        const investmentForm = document.getElementById('investment-form');
        const budgetForm = document.getElementById('budget-form');
        const goalForm = document.getElementById('goal-form');

        // Modal event listeners
        addTransactionBtn?.addEventListener('click', () => {
            transactionModal.style.display = 'block';
        });

        addInvestmentBtn?.addEventListener('click', () => {
            investmentModal.style.display = 'block';
        });

        createBudgetBtn?.addEventListener('click', () => {
            budgetModal.style.display = 'block';
        });

        addGoalBtn?.addEventListener('click', () => {
            goalModal.style.display = 'block';
        });

        // Close modals
        document.querySelectorAll('.close').forEach(closeBtn => {
            closeBtn.addEventListener('click', (e) => {
                e.target.closest('.modal').style.display = 'none';
            });
        });

        window.addEventListener('click', (e) => {
            if (e.target.classList.contains('modal')) {
                e.target.style.display = 'none';
            }
        });

        // Form submissions
        transactionForm?.addEventListener('submit', (e) => {
            e.preventDefault();
            this.addTransaction();
        });

        investmentForm?.addEventListener('submit', (e) => {
            e.preventDefault();
            this.addInvestment();
        });

        budgetForm?.addEventListener('submit', (e) => {
            e.preventDefault();
            this.addBudget();
        });

        goalForm?.addEventListener('submit', (e) => {
            e.preventDefault();
            this.addGoal();
        });

        // AI Predictions
        document.getElementById('generate-predictions-btn')?.addEventListener('click', () => {
            this.generateAIPredictions();
        });

        // Prediction timeframe selector
        document.getElementById('prediction-timeframe')?.addEventListener('change', (e) => {
            this.updatePredictionTimeframe(e.target.value);
        });

        // Action buttons
        document.getElementById('optimize-btn')?.addEventListener('click', () => {
            this.optimizePortfolio();
        });

        document.getElementById('risk-analysis-btn')?.addEventListener('click', () => {
            this.analyzeRisk();
        });

        // Analytics controls
        document.getElementById('refresh-analytics-btn')?.addEventListener('click', () => {
            this.refreshAnalytics();
        });

        document.getElementById('analytics-period')?.addEventListener('change', (e) => {
            this.updateAnalyticsPeriod(e.target.value);
        });

        // Trend controls
        document.querySelectorAll('[data-trend]').forEach(btn => {
            btn.addEventListener('click', (e) => {
                this.switchTrendView(e.target.dataset.trend);
            });
        });

        // Week navigation
        document.getElementById('prev-week')?.addEventListener('click', () => {
            this.navigateWeek('prev');
        });

        document.getElementById('next-week')?.addEventListener('click', () => {
            this.navigateWeek('next');
        });

        // Category controls
        document.getElementById('category-view-toggle')?.addEventListener('click', () => {
            this.toggleCategoryView();
        });

        document.getElementById('category-sort')?.addEventListener('click', () => {
            this.sortCategories();
        });

        // Insight controls
        document.getElementById('refresh-insights')?.addEventListener('click', () => {
            this.refreshInsights();
        });

        // Action buttons
        document.getElementById('optimize-spending-btn')?.addEventListener('click', () => {
            this.optimizeSpending();
        });

        document.getElementById('budget-adjustment-btn')?.addEventListener('click', () => {
            this.adjustBudget();
        });

        // News refresh
        document.getElementById('refresh-news')?.addEventListener('click', () => {
            this.loadFinancialNews();
        });

        // Market refresh
        document.getElementById('refresh-market')?.addEventListener('click', () => {
            this.refreshMarketData();
        });

        // News category filters
        document.querySelectorAll('.news-cat-btn').forEach(btn => {
            btn.addEventListener('click', (e) => {
                this.filterNewsByCategory(e.target.dataset.category);
            });
        });

        // AI Chatbot event listeners
        document.getElementById('ai-chatbot-toggle')?.addEventListener('click', () => {
            this.openAIChatbot();
        });

        document.getElementById('ai-close-chatbot')?.addEventListener('click', () => {
            this.closeAIChatbot();
        });

        document.getElementById('ai-send-btn')?.addEventListener('click', () => {
            this.sendAIMessage();
        });

        document.getElementById('ai-chat-input')?.addEventListener('keypress', (e) => {
            if (e.key === 'Enter') {
                this.sendAIMessage();
            }
        });

        // Quick action buttons - using event delegation for better reliability
        document.addEventListener('click', (e) => {
            if (e.target.closest('.quick-action-btn')) {
                const btn = e.target.closest('.quick-action-btn');
                const action = btn.dataset.action;
                console.log('Quick action clicked:', action); // Debug log
                this.handleQuickAction(action);
            }
        });

        // AI Menu and History event listeners
        document.getElementById('ai-menu-btn')?.addEventListener('click', (e) => {
            e.stopPropagation();
            this.toggleAIMenu();
        });

        document.getElementById('new-chat-btn')?.addEventListener('click', () => {
            this.startNewChat();
        });

        document.getElementById('chat-history-btn')?.addEventListener('click', () => {
            this.showChatHistory();
        });

        document.getElementById('export-chat-btn')?.addEventListener('click', () => {
            this.exportChat();
        });

        document.getElementById('clear-chat-btn')?.addEventListener('click', () => {
            this.clearCurrentChat();
        });

        document.getElementById('ai-settings-btn')?.addEventListener('click', () => {
            this.showAISettings();
        });

        document.getElementById('close-history-btn')?.addEventListener('click', () => {
            this.hideChatHistory();
        });

        // Close menu when clicking outside
        document.addEventListener('click', (e) => {
            if (!e.target.closest('.ai-chatbot-menu') && !e.target.closest('.ai-menu-btn')) {
                this.hideAIMenu();
            }
        });

        // Search and filters
        document.getElementById('search-transactions')?.addEventListener('input', (e) => {
            this.filterTransactions(e.target.value);
        });

        document.getElementById('category-filter')?.addEventListener('change', (e) => {
            this.filterTransactionsByCategory(e.target.value);
        });

        // Investment tabs
        document.querySelectorAll('.tab-btn').forEach(btn => {
            btn.addEventListener('click', (e) => {
                const tab = e.target.dataset.tab;
                this.switchInvestmentTab(tab);
            });
        });
    }

    switchSection(sectionName) {
        // Update navigation
        document.querySelectorAll('.nav-item').forEach(item => {
            item.classList.remove('active');
        });
        document.querySelector(`[data-section="${sectionName}"]`).classList.add('active');

        // Update content
        document.querySelectorAll('.content-section').forEach(section => {
            section.classList.remove('active');
        });
        document.getElementById(sectionName).classList.add('active');

        // Update header
        const titles = {
            dashboard: { title: 'Dashboard', subtitle: 'Welcome back! Here\'s your financial overview' },
            transactions: { title: 'Transactions', subtitle: 'Manage your income and expenses' },
            budget: { title: 'Budget Planning', subtitle: 'Set and track your financial goals' },
            investments: { title: 'Investment Portfolio', subtitle: 'Monitor your investment performance' },
            'ai-predictions': { title: 'AI Predictions', subtitle: 'Smart insights for your financial future' },
            reports: { title: 'Financial Reports', subtitle: 'Comprehensive analysis of your finances' }
        };

        document.getElementById('page-title').textContent = titles[sectionName].title;
        document.getElementById('page-subtitle').textContent = titles[sectionName].subtitle;

        this.currentSection = sectionName;
        this.loadSectionData(sectionName);
    }

    loadSectionData(section) {
        switch(section) {
            case 'dashboard':
                this.updateDashboard();
                break;
            case 'transactions':
                this.loadTransactions();
                break;
            case 'budget':
                this.loadBudgets();
                break;
            case 'investments':
                this.loadInvestments();
                break;
            case 'ai-predictions':
                this.loadPredictions();
                break;
            case 'goals':
                this.loadGoals();
                break;
            case 'analytics':
                this.loadAnalytics();
                break;
            case 'bills':
                this.loadBills();
                break;
            case 'challenges':
                this.loadChallenges();
                break;
            case 'reports':
                this.loadReports();
                break;
        }
    }

    addTransaction() {
        const form = document.getElementById('transaction-form');
        const formData = new FormData(form);
        
        const transaction = {
            id: Date.now(),
            type: document.getElementById('transaction-type').value,
            amount: parseFloat(document.getElementById('transaction-amount').value),
            category: document.getElementById('transaction-category').value,
            description: document.getElementById('transaction-description').value,
            date: document.getElementById('transaction-date').value,
            timestamp: new Date().toISOString()
        };

        this.transactions.push(transaction);
        this.saveData();
        this.updateDashboard();
        this.loadTransactions();
        
        // Close modal and reset form
        document.getElementById('transaction-modal').style.display = 'none';
        form.reset();
        
        this.showNotification('Transaction added successfully!', 'success');
    }

    updateDashboard() {
        const totalBalance = this.calculateTotalBalance();
        const monthlyIncome = this.calculateMonthlyIncome();
        const monthlyExpenses = this.calculateMonthlyExpenses();
        const savings = monthlyIncome - monthlyExpenses;

        document.getElementById('total-balance').textContent = this.formatCurrency(totalBalance);
        document.getElementById('monthly-income').textContent = this.formatCurrency(monthlyIncome);
        document.getElementById('monthly-expenses').textContent = this.formatCurrency(monthlyExpenses);
        document.getElementById('savings').textContent = this.formatCurrency(savings);

        this.updateRecentTransactions();
        this.loadFinancialNews();
    }

    calculateTotalBalance() {
        return this.transactions.reduce((total, transaction) => {
            return transaction.type === 'income' 
                ? total + transaction.amount 
                : total - transaction.amount;
        }, 0);
    }

    calculateMonthlyIncome() {
        const currentMonth = new Date().getMonth();
        const currentYear = new Date().getFullYear();
        
        return this.transactions
            .filter(t => {
                const transactionDate = new Date(t.date);
                return t.type === 'income' && 
                       transactionDate.getMonth() === currentMonth && 
                       transactionDate.getFullYear() === currentYear;
            })
            .reduce((total, t) => total + t.amount, 0);
    }

    calculateMonthlyExpenses() {
        const currentMonth = new Date().getMonth();
        const currentYear = new Date().getFullYear();
        
        return this.transactions
            .filter(t => {
                const transactionDate = new Date(t.date);
                return t.type === 'expense' && 
                       transactionDate.getMonth() === currentMonth && 
                       transactionDate.getFullYear() === currentYear;
            })
            .reduce((total, t) => total + t.amount, 0);
    }

    updateRecentTransactions() {
        const recentTransactions = this.transactions
            .sort((a, b) => new Date(b.date) - new Date(a.date))
            .slice(0, 5);

        const container = document.getElementById('transaction-list');
        if (!container) return;

        container.innerHTML = recentTransactions.map(transaction => `
            <div class="transaction-item">
                <div class="transaction-info">
                    <div class="transaction-description">${transaction.description}</div>
                    <div class="transaction-category">${this.getCategoryName(transaction.category)}</div>
                </div>
                <div class="transaction-amount ${transaction.type}">
                    ${transaction.type === 'income' ? '+' : '-'}${this.formatCurrency(transaction.amount)}
                </div>
            </div>
        `).join('');
    }

    loadFinancialNews() {
        // Update news ticker
        this.updateNewsTicker();
        
        // Load featured news
        this.loadFeaturedNews();
        
        // Load news grid
        this.loadNewsGrid();
        
        // Load market data
        this.loadMarketData();
        
        // Start auto-refresh
        this.startNewsAutoRefresh();
    }

    updateNewsTicker() {
        const tickerContent = document.getElementById('ticker-content');
        if (!tickerContent) return;

        const breakingNews = [
            "Federal Reserve signals potential rate cuts in 2024",
            "Tech stocks rally on AI investment surge",
            "Cryptocurrency market shows strong recovery",
            "Energy sector outperforms amid supply concerns",
            "Banking sector prepares for regulatory changes"
        ];

        const randomNews = breakingNews[Math.floor(Math.random() * breakingNews.length)];
        tickerContent.textContent = `🚨 BREAKING: ${randomNews}`;
    }

    loadFeaturedNews() {
        const featuredContent = document.getElementById('featured-content');
        const timestamp = document.getElementById('news-timestamp');
        
        if (!featuredContent || !timestamp) return;

        // Update timestamp
        timestamp.textContent = 'Just now';

        // Get random featured news
        const featuredNews = this.getRandomFeaturedNews();
        
        featuredContent.innerHTML = `
            <div class="news-item featured">
                <span class="news-category">${featuredNews.category}</span>
                <h4 class="news-title">${featuredNews.title}</h4>
                <p class="news-summary">${featuredNews.summary}</p>
                <div class="news-meta">
                    <span class="news-source">${featuredNews.source}</span>
                    <span class="news-time">${featuredNews.time}</span>
                </div>
            </div>
        `;
    }

    loadNewsGrid() {
        const newsGrid = document.getElementById('news-grid');
        if (!newsGrid) return;

        const news = this.generateRandomNews();
        
        newsGrid.innerHTML = news.map(item => `
            <div class="news-item" data-category="${item.category}">
                <span class="news-category">${item.category}</span>
                <h4 class="news-title">${item.title}</h4>
                <p class="news-summary">${item.summary}</p>
                <div class="news-meta">
                    <span class="news-source">${item.source}</span>
                    <span class="news-time">${item.time}</span>
                </div>
            </div>
        `).join('');
    }

    loadMarketData() {
            this.displayMarketIndices();
        this.updateMarketSentiment();
        this.updateMarketStatus();
    }

    refreshMarketData() {
        this.showNotification('Refreshing market data...', 'info');
        setTimeout(() => {
            this.loadMarketData();
            this.showNotification('Market data updated!', 'success');
        }, 1000);
    }

    filterNewsByCategory(category) {
        // Update active button
        document.querySelectorAll('.news-cat-btn').forEach(btn => {
            btn.classList.remove('active');
        });
        document.querySelector(`[data-category="${category}"]`).classList.add('active');

        // Filter news items
        const newsItems = document.querySelectorAll('.news-item');
        newsItems.forEach(item => {
            if (category === 'all' || item.dataset.category === category) {
                item.style.display = 'block';
            } else {
                item.style.display = 'none';
            }
        });

        this.showNotification(`Showing ${category} news`, 'info');
    }

    updateMarketStatus() {
        const marketStatus = document.getElementById('market-status');
        if (!marketStatus) return;

        const now = new Date();
        const isMarketOpen = now.getHours() >= 9 && now.getHours() < 16;
        
        marketStatus.textContent = isMarketOpen ? 'Market Open' : 'Market Closed';
        marketStatus.style.background = isMarketOpen ? 
            'rgba(16, 185, 129, 0.1)' : 'rgba(239, 68, 68, 0.1)';
        marketStatus.style.color = isMarketOpen ? '#10b981' : '#ef4444';
    }

    updateMarketSentiment() {
        const sentimentScore = document.getElementById('sentiment-score');
        const sentimentFill = document.getElementById('sentiment-fill');
        
        if (!sentimentScore || !sentimentFill) return;

        const sentiment = Math.random();
        let score, color, width;

        if (sentiment > 0.7) {
            score = 'Bullish';
            color = '#10b981';
            width = '80%';
        } else if (sentiment > 0.4) {
            score = 'Neutral';
            color = '#f59e0b';
            width = '50%';
        } else {
            score = 'Bearish';
            color = '#ef4444';
            width = '20%';
        }

        sentimentScore.textContent = score;
        sentimentScore.style.color = color;
        sentimentFill.style.width = width;
        sentimentFill.style.background = color;
    }

    startNewsAutoRefresh() {
        // Auto-refresh news every 2 minutes
        setInterval(() => {
            this.updateNewsTicker();
            this.loadFeaturedNews();
            this.loadNewsGrid();
            this.updateMarketStatus();
            this.updateMarketSentiment();
        }, 120000);
    }

    getRandomFeaturedNews() {
        const featuredNews = [
            {
                title: "Federal Reserve Signals Potential Rate Cuts in 2024",
                summary: "The Fed hints at possible interest rate reductions amid cooling inflation and economic uncertainty. Markets react positively to dovish signals.",
                source: "Financial Times",
                time: "2 minutes ago",
                category: "Economy"
            },
            {
                title: "Tech Stocks Rally on AI Investment Surge",
                summary: "Major technology companies see significant gains as AI investments continue to drive market optimism. NVIDIA leads the charge.",
                source: "Bloomberg",
                time: "5 minutes ago",
                category: "Tech"
            },
            {
                title: "Cryptocurrency Market Shows Strong Recovery",
                summary: "Bitcoin and major altcoins experience substantial gains following institutional adoption news. Market sentiment turns bullish.",
                source: "CoinDesk",
                time: "8 minutes ago",
                category: "Crypto"
            }
        ];

        return featuredNews[Math.floor(Math.random() * featuredNews.length)];
    }

    generateRandomNews() {
        const newsTemplates = [
            {
                title: "Global Markets React to Economic Data",
                summary: "International markets show mixed reactions to latest economic indicators and central bank decisions.",
                source: "Reuters",
                time: "15 minutes ago",
                category: "Markets"
            },
            {
                title: "Oil Prices Fluctuate Amid Supply Concerns",
                summary: "Crude oil prices experience volatility as geopolitical tensions affect global supply chains.",
                source: "CNBC",
                time: "25 minutes ago",
                category: "Economy"
            },
            {
                title: "Banking Sector Prepares for Changes",
                summary: "Major banks adjust strategies in anticipation of new financial regulations and compliance requirements.",
                source: "Wall Street Journal",
                time: "35 minutes ago",
                category: "Markets"
            },
            {
                title: "AI Revolution in Financial Services",
                summary: "Traditional banks embrace artificial intelligence to improve customer service and risk management.",
                source: "TechCrunch",
                time: "45 minutes ago",
                category: "Tech"
            },
            {
                title: "DeFi Protocols Gain Traction",
                summary: "Decentralized finance platforms see increased adoption as traditional finance faces challenges.",
                source: "Decrypt",
                time: "55 minutes ago",
                category: "Crypto"
            },
            {
                title: "Green Energy Investments Surge",
                summary: "Renewable energy sector attracts record investments as climate concerns drive policy changes.",
                source: "GreenBiz",
                time: "1 hour ago",
                category: "Economy"
            }
        ];

        // Shuffle and return random news
        return newsTemplates.sort(() => Math.random() - 0.5);
    }

    // AI Chatbot Methods
    openAIChatbot() {
        const modal = document.getElementById('ai-chatbot-modal');
        modal.classList.add('active');
        document.body.style.overflow = 'hidden';
        
        // Focus on input
        setTimeout(() => {
            document.getElementById('ai-chat-input').focus();
        }, 300);
    }

    closeAIChatbot() {
        const modal = document.getElementById('ai-chatbot-modal');
        modal.classList.remove('active');
        document.body.style.overflow = 'auto';
    }

    sendAIMessage() {
        const input = document.getElementById('ai-chat-input');
        const message = input.value.trim();
        
        if (!message) return;

        // Add user message
        this.addAIMessage(message, 'user');
        input.value = '';

        // Show typing indicator
        this.showAITyping();

        // Generate AI response
        setTimeout(() => {
            this.hideAITyping();
            const response = this.generateAIResponse(message);
            this.addAIMessage(response, 'ai');
        }, 1000 + Math.random() * 2000);
    }

    addAIMessage(message, sender) {
        const chatMessages = document.getElementById('ai-chat-messages');
        const messageDiv = document.createElement('div');
        messageDiv.className = `ai-message-item ${sender}`;
        
        const avatar = sender === 'ai' ? 
            '<div class="ai-avatar"><i class="fas fa-robot"></i></div>' : '';
        
        messageDiv.innerHTML = `
            ${avatar}
            <div class="ai-message-content">${message}</div>
        `;
        
        chatMessages.appendChild(messageDiv);
        chatMessages.scrollTop = chatMessages.scrollHeight;
    }

    showAITyping() {
        const typingIndicator = document.getElementById('ai-typing-indicator');
        typingIndicator.classList.add('active');
    }

    hideAITyping() {
        const typingIndicator = document.getElementById('ai-typing-indicator');
        typingIndicator.classList.remove('active');
    }

    generateAIResponse(userMessage) {
        const message = userMessage.toLowerCase();
        
        // Real-time P&L Analysis
        if (message.includes('profit') || message.includes('loss') || message.includes('p&l') || message.includes('pnl')) {
            return this.generatePandLAnalysis();
        }
        
        // Investment advice
        if (message.includes('invest') || message.includes('stock') || message.includes('fund') || message.includes('portfolio')) {
            return this.generateInvestmentAdvice();
        }
        
        // Market insights
        if (message.includes('market') || message.includes('trend') || message.includes('economy') || message.includes('forecast')) {
            return this.generateMarketInsights();
        }
        
        // Budget help
        if (message.includes('budget') || message.includes('save') || message.includes('spend') || message.includes('expense')) {
            return this.generateBudgetAdvice();
        }
        
        // General conversation
        if (message.includes('hello') || message.includes('hi') || message.includes('how are you')) {
            return this.generateGreeting();
        }
        
        // Default response
        return this.generateDefaultResponse();
    }

    generatePandLAnalysis() {
        console.log('Generating P&L Analysis...'); // Debug log
        const totalIncome = this.calculateTotalProfit();
        const totalExpenses = this.calculateTotalLoss();
        const netPL = totalIncome - totalExpenses;
        const roi = this.calculateROI();
        
        console.log('P&L Data:', { totalIncome, totalExpenses, netPL, roi }); // Debug log
        
        const analysis = `
            📊 **Real-time Profit & Loss Analysis**
            
            💰 **Total Income:** ₹${totalIncome.toLocaleString()}
            💸 **Total Expenses:** ₹${totalExpenses.toLocaleString()}
            📈 **Net P&L:** ₹${netPL.toLocaleString()}
            🎯 **ROI:** ${roi.toFixed(2)}%
            
            ${netPL > 0 ? '✅ You\'re in profit! Great job managing your finances.' : '⚠️ You\'re currently at a loss. Consider reviewing your expenses.'}
            
            💡 **Recommendations:**
            ${netPL > 0 ? 
                '• Consider reinvesting profits for better returns\n• Maintain current spending patterns\n• Look for additional income opportunities' :
                '• Review and reduce unnecessary expenses\n• Focus on increasing income sources\n• Create a strict budget plan'
            }
        `;
        
        console.log('Generated analysis:', analysis.substring(0, 100) + '...'); // Debug log
        return analysis;
    }

    generateInvestmentAdvice() {
        const investments = this.investments || [];
        const totalInvested = investments.reduce((sum, inv) => sum + parseFloat(inv.amount), 0);
        
        let advice = `💰 **Investment Portfolio Analysis**
        
        📊 **Total Invested:** ₹${totalInvested.toLocaleString()}
        🎯 **Active Investments:** ${investments.length}
        
        💡 **Smart Investment Tips:**
        • Diversify across different asset classes
        • Consider SIP for mutual funds
        • Review portfolio quarterly
        • Don't invest more than you can afford to lose
        • Focus on long-term wealth building
        
        🚀 **Current Opportunities:**
        • Fixed deposits offer stable returns
        • PPF provides tax benefits
        • Equity funds for higher growth potential
        • Gold for portfolio stability`;
        
        return advice;
    }

    generateMarketInsights() {
        const insights = [
            "📈 **Market Sentiment:** Currently bullish with tech stocks leading gains",
            "🌍 **Global Trends:** AI and renewable energy sectors showing strong growth",
            "💱 **Currency Watch:** INR showing stability against major currencies",
            "🏦 **Central Banks:** Fed signaling potential rate cuts in 2024",
            "📊 **Sector Performance:** Banking and IT sectors outperforming benchmarks"
        ];
        
        return `📊 **Live Market Insights**
        
        ${insights.join('\n\n')}
        
        🔮 **Outlook:** Markets expected to remain positive with focus on technology and green energy investments.`;
    }

    generateBudgetAdvice() {
        const budgets = this.budgets || [];
        const totalBudget = budgets.reduce((sum, budget) => sum + parseFloat(budget.amount), 0);
        const totalSpent = budgets.reduce((sum, budget) => sum + this.calculateSpentForBudget(budget), 0);
        const remaining = totalBudget - totalSpent;
        
        return `💳 **Budget Analysis & Advice**
        
        📊 **Current Status:**
        • Total Budget: ₹${totalBudget.toLocaleString()}
        • Total Spent: ₹${totalSpent.toLocaleString()}
        • Remaining: ₹${remaining.toLocaleString()}
        
        💡 **Smart Budgeting Tips:**
        • Follow the 50/30/20 rule (50% needs, 30% wants, 20% savings)
        • Track every expense, no matter how small
        • Set realistic budget limits
        • Review and adjust monthly
        • Use envelope method for variable expenses
        
        🎯 **Immediate Actions:**
        ${remaining > 0 ? 
            '• You\'re under budget! Consider saving the surplus' :
            '• You\'re over budget! Review expenses and cut non-essentials'
        }`;
    }

    generateGreeting() {
        const greetings = [
            "Hello! 👋 I'm here to help with your financial decisions. How can I assist you today?",
            "Hi there! 😊 Ready to analyze your finances and provide smart advice. What would you like to know?",
            "Greetings! 🌟 I'm your AI financial assistant. Let's work together to improve your financial health!",
            "Welcome! 🎯 I can help with P&L analysis, investment advice, market insights, and more. What's on your mind?"
        ];
        
        return greetings[Math.floor(Math.random() * greetings.length)];
    }

    generateDefaultResponse() {
        const responses = [
            "I understand you're asking about finance. Could you be more specific? I can help with P&L analysis, investments, market insights, or budget planning.",
            "That's an interesting question! I specialize in financial advice. Try asking about your profit/loss, investments, market trends, or budgeting.",
            "I'd love to help! I'm your AI financial assistant. You can ask me about your current financial status, investment opportunities, or get market insights.",
            "Great question! I'm here to provide financial guidance. Consider asking about your P&L, portfolio analysis, or budget optimization."
        ];
        
        return responses[Math.floor(Math.random() * greetings.length)];
    }

    handleQuickAction(action) {
        console.log('Handling quick action:', action); // Debug log
        
        let response = '';
        
        switch(action) {
            case 'profit-loss':
                response = this.generatePandLAnalysis();
                break;
            case 'investment-advice':
                response = this.generateInvestmentAdvice();
                break;
            case 'market-insights':
                response = this.generateMarketInsights();
                break;
            case 'budget-help':
                response = this.generateBudgetAdvice();
                break;
            default:
                console.log('Unknown action:', action);
                return;
        }
        
        if (response) {
            console.log('Adding AI response:', response.substring(0, 100) + '...'); // Debug log
            this.addAIMessage(response, 'ai');
        } else {
            console.log('No response generated for action:', action);
        }
    }

    // AI Menu and History Methods
    toggleAIMenu() {
        const menu = document.getElementById('ai-chatbot-menu');
        menu.classList.toggle('active');
    }

    hideAIMenu() {
        const menu = document.getElementById('ai-chatbot-menu');
        menu.classList.remove('active');
    }

    startNewChat() {
        // Save current chat to history
        this.saveChatToHistory();
        
        // Clear current chat
        this.clearCurrentChat();
        
        // Generate new session ID
        this.currentChatSession = this.generateSessionId();
        
        // Show session info
        this.showChatSessionInfo();
        
        // Hide menu
        this.hideAIMenu();
        
        this.showNotification('New chat started!', 'success');
    }

    showChatHistory() {
        const historyModal = document.getElementById('chat-history-modal');
        const historyList = document.getElementById('history-list');
        
        // Load and display chat history
        this.loadChatHistory(historyList);
        
        historyModal.classList.add('active');
        this.hideAIMenu();
    }

    hideChatHistory() {
        const historyModal = document.getElementById('chat-history-modal');
        historyModal.classList.remove('active');
    }

    exportChat() {
        const chatMessages = document.getElementById('ai-chat-messages');
        const messages = Array.from(chatMessages.children).map(msg => {
            const isUser = msg.classList.contains('user');
            const content = msg.querySelector('.ai-message-content').textContent;
            return `${isUser ? 'You' : 'AI'}: ${content}`;
        });

        const chatText = messages.join('\n\n');
        const blob = new Blob([chatText], { type: 'text/plain' });
        const url = URL.createObjectURL(blob);
        
        const a = document.createElement('a');
        a.href = url;
        a.download = `chat-export-${new Date().toISOString().split('T')[0]}.txt`;
        a.click();
        
        URL.revokeObjectURL(url);
        this.hideAIMenu();
        this.showNotification('Chat exported successfully!', 'success');
    }

    clearCurrentChat() {
        const chatMessages = document.getElementById('ai-chat-messages');
        chatMessages.innerHTML = '';
        
        // Remove session info
        const sessionInfo = document.querySelector('.chat-session-info');
        if (sessionInfo) {
            sessionInfo.remove();
        }
        
        this.hideAIMenu();
        this.showNotification('Chat cleared!', 'info');
    }

    showAISettings() {
        this.hideAIMenu();
        this.showNotification('AI Settings feature coming soon!', 'info');
    }

    saveChatToHistory() {
        const chatMessages = document.getElementById('ai-chat-messages');
        const messages = Array.from(chatMessages.children);
        
        if (messages.length === 0) return;

        const chatData = {
            id: this.currentChatSession || this.generateSessionId(),
            title: this.generateChatTitle(messages),
            messages: messages.map(msg => {
                const isUser = msg.classList.contains('user');
                const content = msg.querySelector('.ai-message-content').textContent;
                return { sender: isUser ? 'user' : 'ai', content };
            }),
            timestamp: new Date().toISOString(),
            messageCount: messages.length
        };

        // Get existing history
        let chatHistory = JSON.parse(localStorage.getItem('aiChatHistory') || '[]');
        
        // Add new chat
        chatHistory.unshift(chatData);
        
        // Keep only last 50 chats
        if (chatHistory.length > 50) {
            chatHistory = chatHistory.slice(0, 50);
        }
        
        // Save to localStorage
        localStorage.setItem('aiChatHistory', JSON.stringify(chatHistory));
    }

    loadChatHistory(historyList) {
        const chatHistory = JSON.parse(localStorage.getItem('aiChatHistory') || '[]');
        
        if (chatHistory.length === 0) {
            historyList.innerHTML = `
                <div class="no-history">
                    <i class="fas fa-history"></i>
                    <p>No chat history found</p>
                </div>
            `;
            return;
        }

        historyList.innerHTML = chatHistory.map(chat => `
            <div class="history-item" data-chat-id="${chat.id}">
                <div class="history-item-info">
                    <div class="history-item-title">${chat.title}</div>
                    <div class="history-item-meta">
                        <span><i class="fas fa-comment"></i> ${chat.messageCount} messages</span>
                        <span><i class="fas fa-clock"></i> ${this.formatTimestamp(chat.timestamp)}</span>
                    </div>
                </div>
                <div class="history-item-actions">
                    <button class="history-action-btn load" title="Load Chat" onclick="app.loadChatFromHistory('${chat.id}')">
                        <i class="fas fa-eye"></i>
                    </button>
                    <button class="history-action-btn delete" title="Delete Chat" onclick="app.deleteChatFromHistory('${chat.id}')">
                        <i class="fas fa-trash"></i>
                    </button>
                </div>
            </div>
        `).join('');
    }

    loadChatFromHistory(chatId) {
        const chatHistory = JSON.parse(localStorage.getItem('aiChatHistory') || '[]');
        const chat = chatHistory.find(c => c.id === chatId);
        
        if (!chat) return;

        // Clear current chat
        const chatMessages = document.getElementById('ai-chat-messages');
        chatMessages.innerHTML = '';

        // Load messages from history
        chat.messages.forEach(msg => {
            this.addAIMessage(msg.content, msg.sender);
        });

        // Set current session
        this.currentChatSession = chatId;
        
        // Show session info
        this.showChatSessionInfo();
        
        // Hide history modal
        this.hideChatHistory();
        
        this.showNotification('Chat loaded from history!', 'success');
    }

    deleteChatFromHistory(chatId) {
        let chatHistory = JSON.parse(localStorage.getItem('aiChatHistory') || '[]');
        chatHistory = chatHistory.filter(c => c.id !== chatId);
        localStorage.setItem('aiChatHistory', JSON.stringify(chatHistory));
        
        // Refresh history display
        const historyList = document.getElementById('history-list');
        this.loadChatHistory(historyList);
        
        this.showNotification('Chat deleted from history!', 'success');
    }

    generateChatTitle(messages) {
        if (messages.length === 0) return 'Empty Chat';
        
        // Try to find the first user message
        const firstUserMessage = messages.find(msg => msg.classList.contains('user'));
        if (firstUserMessage) {
            const content = firstUserMessage.querySelector('.ai-message-content').textContent;
            return content.length > 30 ? content.substring(0, 30) + '...' : content;
        }
        
        return 'Chat Session';
    }

    generateSessionId() {
        return 'chat_' + Date.now() + '_' + Math.random().toString(36).substr(2, 9);
    }

    formatTimestamp(timestamp) {
        const date = new Date(timestamp);
        const now = new Date();
        const diffMs = now - date;
        const diffMins = Math.floor(diffMs / 60000);
        const diffHours = Math.floor(diffMs / 3600000);
        const diffDays = Math.floor(diffMs / 86400000);

        if (diffMins < 1) return 'Just now';
        if (diffMins < 60) return `${diffMins}m ago`;
        if (diffHours < 24) return `${diffHours}h ago`;
        if (diffDays < 7) return `${diffDays}d ago`;
        
        return date.toLocaleDateString();
    }

    showChatSessionInfo() {
        const chatMessages = document.getElementById('ai-chat-messages');
        const existingInfo = document.querySelector('.chat-session-info');
        
        if (existingInfo) {
            existingInfo.remove();
        }

        const sessionInfo = document.createElement('div');
        sessionInfo.className = 'chat-session-info';
        sessionInfo.innerHTML = `
            <span>Session: <span class="session-id">${this.currentChatSession}</span></span>
            <span class="session-time">${new Date().toLocaleTimeString()}</span>
        `;
        
        chatMessages.insertBefore(sessionInfo, chatMessages.firstChild);
    }

    displayFinancialNews() {
        const newsContainer = document.getElementById('financial-news');
        if (!newsContainer) return;

        // Sample financial news data
        const sampleNews = [
            {
                title: "Federal Reserve Signals Potential Rate Cuts in 2024",
                summary: "The Fed hints at possible interest rate reductions amid cooling inflation and economic uncertainty.",
                source: "Financial Times",
                time: "2 hours ago"
            },
            {
                title: "Tech Stocks Rally on AI Investment Surge",
                summary: "Major technology companies see significant gains as AI investments continue to drive market optimism.",
                source: "Bloomberg",
                time: "4 hours ago"
            },
            {
                title: "Cryptocurrency Market Shows Strong Recovery",
                summary: "Bitcoin and major altcoins experience substantial gains following institutional adoption news.",
                source: "CoinDesk",
                time: "6 hours ago"
            },
            {
                title: "Energy Sector Outperforms Amid Supply Concerns",
                summary: "Oil and gas companies lead market gains as geopolitical tensions affect global supply chains.",
                source: "Reuters",
                time: "8 hours ago"
            },
            {
                title: "Banking Sector Prepares for Regulatory Changes",
                summary: "Major banks adjust strategies in anticipation of new financial regulations and compliance requirements.",
                source: "Wall Street Journal",
                time: "10 hours ago"
            }
        ];

        newsContainer.innerHTML = sampleNews.map(news => `
            <div class="news-item">
                <div class="news-title">${news.title}</div>
                <div class="news-summary">${news.summary}</div>
                <div class="news-meta">
                    <span class="news-source">${news.source}</span>
                    <span class="news-time">${news.time}</span>
                </div>
            </div>
        `).join('');
    }

    displayMarketIndices() {
        const marketContainer = document.getElementById('market-indices');
        if (!marketContainer) return;

        // Sample market data
        const marketData = [
            {
                name: "S&P 500",
                value: "4,567.89",
                change: "+1.2%",
                positive: true
            },
            {
                name: "NASDAQ",
                value: "14,234.56",
                change: "+2.1%",
                positive: true
            },
            {
                name: "DOW JONES",
                value: "34,567.12",
                change: "-0.3%",
                positive: false
            },
            {
                name: "NIFTY 50",
                value: "19,845.67",
                change: "+0.8%",
                positive: true
            },
            {
                name: "SENSEX",
                value: "66,234.89",
                change: "+1.1%",
                positive: true
            },
            {
                name: "GOLD",
                value: "$2,034.56",
                change: "+0.5%",
                positive: true
            }
        ];

        marketContainer.innerHTML = marketData.map(index => `
            <div class="market-index">
                <div class="index-name">${index.name}</div>
                <div class="index-value">${index.value}</div>
                <div class="index-change ${index.positive ? 'positive' : 'negative'}">
                    ${index.change}
                </div>
            </div>
        `).join('');
    }

    loadTransactions() {
        const container = document.getElementById('transactions-table');
        if (!container) return;

        const transactionsHtml = this.transactions
            .sort((a, b) => new Date(b.date) - new Date(a.date))
            .map(transaction => `
                <div class="transaction-row">
                    <div class="transaction-date">${this.formatDate(transaction.date)}</div>
                    <div class="transaction-description">${transaction.description}</div>
                    <div class="transaction-category">${this.getCategoryName(transaction.category)}</div>
                    <div class="transaction-amount ${transaction.type}">
                        ${transaction.type === 'income' ? '+' : '-'}${this.formatCurrency(transaction.amount)}
                    </div>
                    <div class="transaction-actions">
                        <button onclick="app.deleteTransaction(${transaction.id})" class="btn-delete">
                            <i class="fas fa-trash"></i>
                        </button>
                    </div>
                </div>
            `).join('');

        container.innerHTML = `
            <div class="transaction-header">
                <div>Date</div>
                <div>Description</div>
                <div>Category</div>
                <div>Amount</div>
                <div>Actions</div>
            </div>
            ${transactionsHtml}
        `;
    }

    generateAIPredictions() {
        const btn = document.getElementById('generate-predictions-btn');
        const originalText = btn.innerHTML;
        btn.innerHTML = '<i class="fas fa-spinner fa-spin"></i> Generating...';
        btn.disabled = true;

        // Update market status
        this.updateMarketStatus();

        // Simulate AI processing with real-time data
        setTimeout(() => {
            this.generateLivePredictions();
            btn.innerHTML = originalText;
            btn.disabled = false;
            this.showNotification('AI predictions generated successfully!', 'success');
        }, 3000);
    }

    updateMarketStatus() {
        const marketStatus = document.querySelector('.market-status .status-text');
        const portfolioStatus = document.querySelector('.portfolio-status .status-text');
        const aiStatus = document.querySelector('.ai-status .status-text');

        if (marketStatus) {
            const now = new Date();
            const isMarketOpen = now.getHours() >= 9 && now.getHours() < 16;
            marketStatus.textContent = isMarketOpen ? 'Open' : 'Closed';
            marketStatus.style.color = isMarketOpen ? '#10b981' : '#ef4444';
        }

        if (portfolioStatus) {
            portfolioStatus.textContent = 'Analyzing...';
            setTimeout(() => {
                portfolioStatus.textContent = 'Active';
                portfolioStatus.style.color = '#10b981';
            }, 1500);
        }

        if (aiStatus) {
            aiStatus.textContent = 'Processing...';
            setTimeout(() => {
                aiStatus.textContent = 'Ready';
                aiStatus.style.color = '#10b981';
            }, 3000);
        }
    }

    generateLivePredictions() {
        const timeframe = document.getElementById('prediction-timeframe')?.value || 'month';
        
        // Generate Profit/Loss predictions
        this.generateProfitLossPredictions(timeframe);
        
        // Generate Investment Performance predictions
        this.generateInvestmentPredictions(timeframe);
        
        // Generate Expense predictions
        this.generateExpensePredictions(timeframe);
        
        // Generate AI Insights
        this.generateAIInsights();
        
        // Update Timeline
        this.updatePredictionTimeline();
        
        // Update badges
        this.updatePredictionBadges(timeframe);
    }

    generateProfitLossPredictions(timeframe) {
        const expectedPL = this.calculateExpectedProfitLoss(timeframe);
        const confidence = this.calculateConfidenceLevel(timeframe);
        const riskLevel = this.assessRiskLevel(timeframe);

        document.getElementById('expected-pl').textContent = this.formatCurrency(expectedPL);
        document.getElementById('pl-confidence').textContent = `${confidence}%`;
        document.getElementById('risk-level').textContent = riskLevel;

        // Update chart placeholder with prediction data
        const chartContainer = document.getElementById('profit-loss-chart');
        if (chartContainer) {
            chartContainer.innerHTML = `
                <div class="prediction-result">
                    <div class="prediction-indicator ${expectedPL >= 0 ? 'positive' : 'negative'}">
                        <i class="fas fa-${expectedPL >= 0 ? 'arrow-up' : 'arrow-down'}"></i>
                        <span>${expectedPL >= 0 ? 'Profit' : 'Loss'}</span>
                    </div>
                    <div class="confidence-meter">
                        <div class="meter-fill" style="width: ${confidence}%"></div>
                    </div>
                    <p>Confidence: ${confidence}%</p>
                </div>
            `;
        }
    }

    generateInvestmentPredictions(timeframe) {
        const growthRate = this.calculateInvestmentGrowthRate(timeframe);
        const topPerformer = this.findTopPerformingInvestment();
        const recommendation = this.generateInvestmentRecommendation();

        document.getElementById('growth-rate').textContent = `${growthRate.toFixed(2)}%`;
        document.getElementById('top-performer').textContent = topPerformer;
        document.getElementById('recommendation').textContent = recommendation;

        // Update chart
        const chartContainer = document.getElementById('investment-performance-chart');
        if (chartContainer) {
            chartContainer.innerHTML = `
                <div class="prediction-result">
                    <div class="growth-indicator ${growthRate >= 0 ? 'positive' : 'negative'}">
                        <i class="fas fa-chart-line"></i>
                        <span>${growthRate >= 0 ? 'Growing' : 'Declining'}</span>
                    </div>
                    <div class="performance-bar">
                        <div class="bar-fill" style="width: ${Math.min(Math.abs(growthRate), 100)}%"></div>
                    </div>
                    <p>Growth: ${growthRate.toFixed(2)}%</p>
                </div>
            `;
        }
    }

    generateExpensePredictions(timeframe) {
        const expectedSpend = this.calculateExpectedExpenses(timeframe);
        const savingsPotential = this.calculateSavingsPotential(timeframe);
        const alert = this.generateExpenseAlert(timeframe);

        document.getElementById('expected-spend').textContent = this.formatCurrency(expectedSpend);
        document.getElementById('savings-potential').textContent = this.formatCurrency(savingsPotential);
        document.getElementById('expense-alert').textContent = alert;

        // Update chart
        const chartContainer = document.getElementById('expense-prediction-chart');
        if (chartContainer) {
            chartContainer.innerHTML = `
                <div class="prediction-result">
                    <div class="expense-indicator">
                        <i class="fas fa-coins"></i>
                        <span>${expectedSpend > this.calculateMonthlyExpenses() ? 'Above Average' : 'Below Average'}</span>
                    </div>
                    <div class="savings-indicator">
                        <i class="fas fa-piggy-bank"></i>
                        <span>Save: ${this.formatCurrency(savingsPotential)}</span>
                    </div>
                </div>
            `;
        }
    }

    generateAIInsights() {
        const insights = this.generatePersonalizedInsights();
        const container = document.getElementById('insights-container');
        
        if (container) {
            container.innerHTML = insights.map(insight => `
                <div class="insight-item">
                    <i class="fas fa-${insight.icon}"></i>
                    <p>${insight.message}</p>
                </div>
            `).join('');
        }
    }

    updatePredictionTimeline() {
        const timelineItems = document.querySelectorAll('.timeline-item p');
        
        const shortTerm = this.generateTimelinePrediction('short');
        const mediumTerm = this.generateTimelinePrediction('medium');
        const longTerm = this.generateTimelinePrediction('long');

        if (timelineItems[0]) timelineItems[0].textContent = shortTerm;
        if (timelineItems[1]) timelineItems[1].textContent = mediumTerm;
        if (timelineItems[2]) timelineItems[2].textContent = longTerm;
    }

    updatePredictionBadges(timeframe) {
        const badges = document.querySelectorAll('.prediction-badge');
        const timeframeText = this.getTimeframeText(timeframe);
        
        badges.forEach(badge => {
            badge.textContent = timeframeText;
        });
    }

    // Helper methods for predictions
    calculateExpectedProfitLoss(timeframe) {
        const baseAmount = this.calculateTotalBalance();
        const multiplier = this.getTimeframeMultiplier(timeframe);
        const volatility = 0.15; // 15% volatility
        
        return baseAmount * multiplier * volatility * (Math.random() - 0.5);
    }

    calculateConfidenceLevel(timeframe) {
        const baseConfidence = 75;
        const timeframeFactor = this.getTimeframeConfidenceFactor(timeframe);
        const dataQuality = this.assessDataQuality();
        
        return Math.min(95, Math.max(60, baseConfidence * timeframeFactor * dataQuality));
    }

    assessRiskLevel(timeframe) {
        const riskScore = this.calculateRiskScore(timeframe);
        
        if (riskScore < 0.3) return 'Low';
        if (riskScore < 0.6) return 'Medium';
        return 'High';
    }

    calculateInvestmentGrowthRate(timeframe) {
        const currentGrowth = this.calculateInvestmentGrowth();
        const timeframeMultiplier = this.getTimeframeMultiplier(timeframe);
        
        return currentGrowth * timeframeMultiplier * 100;
    }

    findTopPerformingInvestment() {
        if (this.investments.length === 0) return 'N/A';
        
        const bestInvestment = this.investments.reduce((best, current) => {
            const currentReturn = (current.currentValue - current.initialAmount) / current.initialAmount;
            const bestReturn = (best.currentValue - best.initialAmount) / best.initialAmount;
            return currentReturn > bestReturn ? current : best;
        });
        
        return bestInvestment.name;
    }

    generateInvestmentRecommendation() {
        const riskScore = this.calculateRiskScore('month');
        
        if (riskScore < 0.3) return 'Buy More';
        if (riskScore < 0.6) return 'Hold';
        return 'Consider Selling';
    }

    calculateExpectedExpenses(timeframe) {
        const currentExpenses = this.calculateMonthlyExpenses();
        const trend = this.calculateExpenseTrend();
        const multiplier = this.getTimeframeMultiplier(timeframe);
        
        return currentExpenses * (1 + trend) * multiplier;
    }

    calculateSavingsPotential(timeframe) {
        const expectedExpenses = this.calculateExpectedExpenses(timeframe);
        const currentExpenses = this.calculateMonthlyExpenses();
        
        return Math.max(0, currentExpenses - expectedExpenses);
    }

    generateExpenseAlert(timeframe) {
        const expectedExpenses = this.calculateExpectedExpenses(timeframe);
        const budget = this.budgets.reduce((sum, b) => sum + b.limit, 0);
        
        if (expectedExpenses > budget * 1.2) return 'High Spending Alert';
        if (expectedExpenses > budget) return 'Budget Warning';
        return 'On Track';
    }

    generatePersonalizedInsights() {
        const insights = [];
        
        // Spending insights
        const expenseTrend = this.calculateExpenseTrend();
        if (expenseTrend > 0.1) {
            insights.push({
                icon: 'exclamation-triangle',
                message: 'Your expenses are increasing. Consider reviewing your budget.'
            });
        }
        
        // Savings insights
        const savingsRate = this.calculateSavingsTrend();
        if (savingsRate < 0) {
            insights.push({
                icon: 'lightbulb',
                message: 'Try to increase your savings rate by 10% this month.'
            });
        }
        
        // Investment insights
        if (this.investments.length < 3) {
            insights.push({
                icon: 'chart-line',
                message: 'Consider diversifying your portfolio with more investments.'
            });
        }
        
        return insights;
    }

    generateTimelinePrediction(period) {
        const predictions = {
            short: 'Expected 5-15% growth with moderate risk',
            medium: 'Projected 20-35% returns with balanced portfolio',
            long: 'Forecasted 50-80% growth potential over 5 years'
        };
        
        return predictions[period] || 'Analysis in progress...';
    }

    getTimeframeText(timeframe) {
        const texts = {
            today: 'Today',
            week: 'This Week',
            month: 'This Month',
            quarter: 'This Quarter',
            year: 'This Year'
        };
        
        return texts[timeframe] || 'Monthly';
    }

    getTimeframeMultiplier(timeframe) {
        const multipliers = {
            today: 1/30,
            week: 1/4,
            month: 1,
            quarter: 3,
            year: 12
        };
        
        return multipliers[timeframe] || 1;
    }

    getTimeframeConfidenceFactor(timeframe) {
        const factors = {
            today: 0.8,
            week: 0.85,
            month: 0.9,
            quarter: 0.75,
            year: 0.6
        };
        
        return factors[timeframe] || 0.9;
    }

    assessDataQuality() {
        const transactionCount = this.transactions.length;
        const investmentCount = this.investments.length;
        
        if (transactionCount > 50 && investmentCount > 5) return 1.0;
        if (transactionCount > 20 && investmentCount > 2) return 0.8;
        return 0.6;
    }

    calculateRiskScore(timeframe) {
        const volatility = 0.15;
        const timeframeRisk = this.getTimeframeMultiplier(timeframe);
        const portfolioDiversity = Math.min(1, this.investments.length / 5);
        
        return (volatility * timeframeRisk) / portfolioDiversity;
    }

    updatePredictionTimeframe(timeframe) {
        this.updatePredictionBadges(timeframe);
        // Regenerate predictions for new timeframe
        if (document.getElementById('generate-predictions-btn').disabled === false) {
            this.generateLivePredictions();
        }
    }

    optimizePortfolio() {
        this.showNotification('Portfolio optimization analysis started...', 'info');
        // Add portfolio optimization logic here
    }

    analyzeRisk() {
        this.showNotification('Risk analysis in progress...', 'info');
        // Add risk analysis logic here
    }

    // Analytics Methods
    refreshAnalytics() {
        this.showNotification('Refreshing analytics...', 'info');
        this.updatePLDashboard();
        this.updateAnalyticsCharts();
        this.updatePLTimeline();
    }

    updateAnalyticsPeriod(period) {
        if (period === 'custom') {
            document.getElementById('date-range').style.display = 'flex';
        } else {
            document.getElementById('date-range').style.display = 'none';
        }
        this.refreshAnalytics();
    }

    switchTrendView(trend) {
        document.querySelectorAll('[data-trend]').forEach(btn => btn.classList.remove('active'));
        event.target.classList.add('active');
        this.updateTrendChart(trend);
    }

    navigateWeek(direction) {
        // Week navigation logic
        this.showNotification(`Navigating ${direction} week...`, 'info');
    }

    toggleCategoryView() {
        this.showNotification('Toggling category view...', 'info');
    }

    sortCategories() {
        this.showNotification('Sorting categories...', 'info');
    }

    refreshInsights() {
        this.showNotification('Refreshing insights...', 'info');
        this.generateAnalyticsInsights();
    }

    optimizeSpending() {
        this.showNotification('Optimizing spending patterns...', 'info');
    }

    adjustBudget() {
        this.showNotification('Budget adjustment analysis...', 'info');
    }

    updatePLDashboard() {
        const totalProfit = this.calculateTotalProfit();
        const totalLoss = this.calculateTotalLoss();
        const netPL = totalProfit - totalLoss;
        const roi = this.calculateROI();

        document.getElementById('total-profit').textContent = this.formatCurrency(totalProfit);
        document.getElementById('total-loss').textContent = this.formatCurrency(totalLoss);
        document.getElementById('net-pl').textContent = this.formatCurrency(netPL);
        document.getElementById('roi').textContent = `${roi.toFixed(2)}%`;

        // Update change percentages
        document.getElementById('profit-change').textContent = `+${(totalProfit * 0.05).toFixed(2)}%`;
        document.getElementById('loss-change').textContent = `+${(totalLoss * 0.03).toFixed(2)}%`;
        document.getElementById('net-change').textContent = `${netPL >= 0 ? '+' : ''}${(netPL * 0.08).toFixed(2)}%`;
        document.getElementById('roi-change').textContent = `+${(roi * 0.12).toFixed(2)}%`;

        // Update last update time
        document.getElementById('last-update').textContent = `Last updated: ${new Date().toLocaleTimeString()}`;
    }

    calculateTotalProfit() {
        return this.transactions
            .filter(t => t.type === 'income')
            .reduce((sum, t) => sum + t.amount, 0);
    }

    calculateTotalLoss() {
        return this.transactions
            .filter(t => t.type === 'expense')
            .reduce((sum, t) => sum + t.amount, 0);
    }

    calculateROI() {
        const totalInvestment = this.investments.reduce((sum, inv) => sum + inv.initialAmount, 0);
        const totalValue = this.investments.reduce((sum, inv) => sum + inv.currentValue, 0);
        
        if (totalInvestment === 0) return 0;
        return ((totalValue - totalInvestment) / totalInvestment) * 100;
    }

    updateAnalyticsCharts() {
        // Placeholder for chart updates
        this.showNotification('Charts updated successfully!', 'success');
    }

    updatePLTimeline() {
        const timelineItems = document.querySelectorAll('#pl-timeline-container .timeline-item p');
        
        if (timelineItems[0]) timelineItems[0].textContent = `Today's P&L: ${this.formatCurrency(this.calculateTotalProfit() - this.calculateTotalLoss())}`;
        if (timelineItems[1]) timelineItems[1].textContent = `Weekly P&L: ${this.formatCurrency((this.calculateTotalProfit() - this.calculateTotalLoss()) * 7)}`;
        if (timelineItems[2]) timelineItems[2].textContent = `Monthly P&L: ${this.formatCurrency((this.calculateTotalProfit() - this.calculateTotalLoss()) * 30)}`;
    }

    generateAnalyticsInsights() {
        const container = document.getElementById('analytics-insights-container');
        if (!container) return;

        const insights = [
            {
                icon: 'chart-line',
                message: `Your spending trend is ${this.calculateExpenseTrend() > 0 ? 'increasing' : 'decreasing'}`
            },
            {
                icon: 'piggy-bank',
                message: `You can save ${this.formatCurrency(this.calculateSavingsPotential('month'))} this month`
            },
            {
                icon: 'exclamation-triangle',
                message: 'Consider reducing expenses in Food & Dining category'
            }
        ];

        container.innerHTML = insights.map(insight => `
            <div class="insight-item">
                <i class="fas fa-${insight.icon}"></i>
                <p>${insight.message}</p>
            </div>
        `).join('');
    }

    displayPredictions() {
        // Savings Forecast
        const currentSavings = this.calculateMonthlyIncome() - this.calculateMonthlyExpenses();
        const savingsTrend = this.calculateSavingsTrend();
        const projectedSavings = currentSavings * (1 + savingsTrend);
        
        document.getElementById('savings-prediction').textContent = 
            `Based on your current spending patterns, you're projected to save ${this.formatCurrency(projectedSavings)} next month. ${savingsTrend > 0 ? 'Great job maintaining your savings rate!' : 'Consider reducing discretionary spending to improve your savings.'}`;

        // Expense Trends
        const expenseTrend = this.calculateExpenseTrend();
        document.getElementById('expense-prediction').textContent = 
            `Your expenses have ${expenseTrend > 0 ? 'increased' : 'decreased'} by ${Math.abs(expenseTrend * 100).toFixed(1)}% compared to last month. ${expenseTrend > 0 ? 'Consider reviewing your budget to identify areas for optimization.' : 'Excellent cost management!'}`;

        // Investment Growth
        const investmentGrowth = this.calculateInvestmentGrowth();
        document.getElementById('investment-prediction').textContent = 
            `Your investment portfolio is projected to grow by ${(investmentGrowth * 100).toFixed(1)}% over the next 12 months based on historical performance and market trends. Consider diversifying your portfolio for optimal returns.`;

        this.createPredictionCharts();
    }

    calculateSavingsTrend() {
        // Simplified AI prediction logic
        const recentTransactions = this.transactions.slice(-30);
        const avgIncome = recentTransactions.filter(t => t.type === 'income').reduce((sum, t) => sum + t.amount, 0) / 30;
        const avgExpenses = recentTransactions.filter(t => t.type === 'expense').reduce((sum, t) => sum + t.amount, 0) / 30;
        return (avgIncome - avgExpenses) / avgIncome;
    }

    calculateExpenseTrend() {
        // Compare current month to previous month
        const currentMonth = new Date().getMonth();
        const prevMonth = currentMonth === 0 ? 11 : currentMonth - 1;
        
        const currentExpenses = this.calculateMonthlyExpenses();
        const prevExpenses = this.transactions
            .filter(t => {
                const date = new Date(t.date);
                return t.type === 'expense' && date.getMonth() === prevMonth;
            })
            .reduce((sum, t) => sum + t.amount, 0);

        return prevExpenses > 0 ? (currentExpenses - prevExpenses) / prevExpenses : 0;
    }

    calculateInvestmentGrowth() {
        // Simplified investment growth prediction
        const totalInvestments = this.investments.reduce((sum, inv) => sum + inv.amount, 0);
        const marketGrowthRate = 0.08; // 8% annual growth assumption
        return marketGrowthRate;
    }

    createPredictionCharts() {
        // Create simple prediction visualizations
        const charts = ['savings-forecast', 'expense-trends', 'investment-growth'];
        
        charts.forEach(chartId => {
            const container = document.getElementById(chartId);
            if (container) {
                container.innerHTML = `
                    <div style="display: flex; align-items: center; justify-content: center; height: 100%; color: #64748b;">
                        <div style="text-align: center;">
                            <i class="fas fa-chart-line" style="font-size: 2rem; margin-bottom: 1rem; color: #6366f1;"></i>
                            <p>AI Analysis Complete</p>
                        </div>
                    </div>
                `;
            }
        });
    }

    





    loadBills() {
        // Implementation for bills section
        const billsStats = document.getElementById('bills-stats');
        const upcomingBills = document.getElementById('upcoming-bills');
        
        if (billsStats && upcomingBills) {
            billsStats.innerHTML = `
                <div class="bills-stats-grid">
                    <div class="bill-stat-card">
                        <h4>Total Bills</h4>
                        <p class="stat-value">${this.bills.length}</p>
                    </div>
                    <div class="bill-stat-card">
                        <h4>Due This Month</h4>
                        <p class="stat-value">${this.bills.filter(bill => {
                            const dueDate = new Date(bill.dueDate);
                            const now = new Date();
                            return dueDate.getMonth() === now.getMonth() && dueDate.getFullYear() === now.getFullYear();
                        }).length}</p>
                    </div>
                </div>
            `;

            if (this.bills.length === 0) {
                upcomingBills.innerHTML = `
                    <div class="bills-placeholder">
                        <i class="fas fa-calendar-alt" style="font-size: 3rem; color: #6366f1; margin-bottom: 1rem;"></i>
                        <h3>No Bills Set</h3>
                        <p>Add your first bill reminder to stay on top of your payments.</p>
                    </div>
                `;
            } else {
                upcomingBills.innerHTML = this.bills
                    .sort((a, b) => new Date(a.dueDate) - new Date(b.dueDate))
                    .map(bill => `
                        <div class="bill-item">
                            <div class="bill-info">
                                <h4>${bill.name}</h4>
                                <p>${bill.category} - Due: ${this.formatDate(bill.dueDate)}</p>
                            </div>
                            <div class="bill-amount">
                                ${this.formatCurrency(bill.amount)}
                            </div>
                        </div>
                    `).join('');
            }
        }
    }

    loadChallenges() {
        // Implementation for challenges section
        const activeChallenges = document.getElementById('active-challenges');
        
        if (activeChallenges) {
            if (this.challenges.length === 0) {
                activeChallenges.innerHTML = `
                    <div class="challenges-placeholder">
                        <i class="fas fa-trophy" style="font-size: 3rem; color: #6366f1; margin-bottom: 1rem;"></i>
                        <h3>No Active Challenges</h3>
                        <p>Start a savings challenge to boost your financial discipline.</p>
                        <button class="btn-primary" onclick="document.getElementById('challenge-modal').style.display = 'block'">
                            <i class="fas fa-plus"></i> Start Challenge
                        </button>
                    </div>
                `;
            } else {
                activeChallenges.innerHTML = this.challenges.map(challenge => `
                    <div class="challenge-item">
                        <h4>${challenge.name}</h4>
                        <p>${challenge.description}</p>
                        <div class="challenge-progress">
                            <div class="progress-bar">
                                <div class="progress-fill" style="width: ${(challenge.current / challenge.target) * 100}%"></div>
                            </div>
                            <span>${this.formatCurrency(challenge.current)} / ${this.formatCurrency(challenge.target)}</span>
                        </div>
                    </div>
                `).join('');
            }
        }
    }

    loadAnalytics() {
        // Load P&L Dashboard
        this.updatePLDashboard();
        
        // Load Analytics Charts
        this.updateAnalyticsCharts();
        
        // Load P&L Timeline
        this.updatePLTimeline();
        
        // Generate Insights
        this.generateAnalyticsInsights();
        
        // Start auto-refresh timer
        this.startAnalyticsAutoRefresh();
    }

    startAnalyticsAutoRefresh() {
        // Auto-refresh every 30 seconds
        setInterval(() => {
            this.updatePLDashboard();
            this.updatePLTimeline();
        }, 30000);
    }

    loadSampleData() {
        if (this.transactions.length === 0) {
            const sampleTransactions = [
                { id: 1, type: 'income', amount: 5000, category: 'income', description: 'Salary', date: '2024-01-15', timestamp: new Date().toISOString() },
                { id: 2, type: 'expense', amount: 1200, category: 'bills', description: 'Rent', date: '2024-01-01', timestamp: new Date().toISOString() },
                { id: 3, type: 'expense', amount: 300, category: 'food', description: 'Groceries', date: '2024-01-10', timestamp: new Date().toISOString() },
                { id: 4, type: 'expense', amount: 150, category: 'transport', description: 'Gas', date: '2024-01-12', timestamp: new Date().toISOString() },
                { id: 5, type: 'expense', amount: 80, category: 'entertainment', description: 'Movie tickets', date: '2024-01-14', timestamp: new Date().toISOString() }
            ];
            
            this.transactions = sampleTransactions;
            this.saveData();
        }
    }

    deleteTransaction(id) {
        this.transactions = this.transactions.filter(t => t.id !== id);
        this.saveData();
        this.updateDashboard();
        this.loadTransactions();
        this.showNotification('Transaction deleted successfully!', 'success');
    }

    filterTransactions(searchTerm) {
        const filtered = this.transactions.filter(t => 
            t.description.toLowerCase().includes(searchTerm.toLowerCase()) ||
            this.getCategoryName(t.category).toLowerCase().includes(searchTerm.toLowerCase())
        );
        this.displayFilteredTransactions(filtered);
    }

    filterTransactionsByCategory(category) {
        const filtered = category ? this.transactions.filter(t => t.category === category) : this.transactions;
        this.displayFilteredTransactions(filtered);
    }

    displayFilteredTransactions(transactions) {
        const container = document.getElementById('transactions-table');
        if (!container) return;

        const transactionsHtml = transactions
            .sort((a, b) => new Date(b.date) - new Date(a.date))
            .map(transaction => `
                <div class="transaction-row">
                    <div class="transaction-date">${this.formatDate(transaction.date)}</div>
                    <div class="transaction-description">${transaction.description}</div>
                    <div class="transaction-category">${this.getCategoryName(transaction.category)}</div>
                    <div class="transaction-amount ${transaction.type}">
                        ${transaction.type === 'income' ? '+' : '-'}${this.formatCurrency(transaction.amount)}
                    </div>
                    <div class="transaction-actions">
                        <button onclick="app.deleteTransaction(${transaction.id})" class="btn-delete">
                            <i class="fas fa-trash"></i>
                        </button>
                    </div>
                </div>
            `).join('');

        container.innerHTML = `
            <div class="transaction-header">
                <div>Date</div>
                <div>Description</div>
                <div>Category</div>
                <div>Amount</div>
                <div>Actions</div>
            </div>
            ${transactionsHtml}
        `;
    }

    addBudget() {
        const form = document.getElementById('budget-form');
        
        const budget = {
            id: Date.now(),
            category: document.getElementById('budget-category').value,
            limit: parseFloat(document.getElementById('budget-limit').value),
            period: document.getElementById('budget-period').value,
            alertThreshold: parseInt(document.getElementById('budget-alert').value),
            spent: 0,
            createdAt: new Date().toISOString()
        };

        this.budgets.push(budget);
        this.saveData();
        this.loadBudgets();
        
        // Close modal and reset form
        document.getElementById('budget-modal').style.display = 'none';
        form.reset();
        
        this.showNotification('Budget created successfully!', 'success');
    }

    loadBudgets() {
        const statsContainer = document.getElementById('budget-stats');
        const overviewContainer = document.getElementById('budget-overview');
        const alertsContainer = document.getElementById('budget-alerts');
        
        if (!overviewContainer) return;

        // Calculate budget statistics
        const totalBudget = this.budgets.reduce((sum, budget) => sum + budget.limit, 0);
        const totalSpent = this.calculateTotalSpentByBudgets();
        const budgetsOnTrack = this.budgets.filter(budget => {
            const spent = this.calculateSpentForBudget(budget);
            return (spent / budget.limit) <= (budget.alertThreshold / 100);
        }).length;

        // Display budget stats
        if (statsContainer) {
            statsContainer.innerHTML = `
                <div class="budget-stats-grid">
                    <div class="budget-stat-card">
                        <h4>Total Budget</h4>
                        <p class="stat-value">${this.formatCurrency(totalBudget)}</p>
                    </div>
                    <div class="budget-stat-card">
                        <h4>Total Spent</h4>
                        <p class="stat-value">${this.formatCurrency(totalSpent)}</p>
                    </div>
                    <div class="budget-stat-card">
                        <h4>Budgets On Track</h4>
                        <p class="stat-value">${budgetsOnTrack}/${this.budgets.length}</p>
                    </div>
                </div>
            `;
        }

        if (this.budgets.length === 0) {
            overviewContainer.innerHTML = `
                <div class="budget-placeholder">
                    <i class="fas fa-wallet" style="font-size: 3rem; color: #6366f1; margin-bottom: 1rem;"></i>
                    <h3>No Budgets Set</h3>
                    <p>Create your first budget to start tracking your spending limits and financial goals.</p>
                    <button class="btn-primary" onclick="document.getElementById('create-budget-btn').click()" style="margin-top: 1rem;">
                        <i class="fas fa-plus"></i> Create Your First Budget
                    </button>
                </div>
            `;
            return;
        }

        // Display budgets
        overviewContainer.innerHTML = `
            <div class="budgets-grid">
                ${this.budgets.map(budget => {
                    const spent = this.calculateSpentForBudget(budget);
                    const percentage = (spent / budget.limit) * 100;
                    const isOverBudget = percentage > 100;
                    const isNearLimit = percentage > budget.alertThreshold;
                    
                    return `
                        <div class="budget-card ${isOverBudget ? 'over-budget' : isNearLimit ? 'near-limit' : ''}">
                            <div class="budget-header">
                                <h4>${this.getCategoryName(budget.category)}</h4>
                                <span class="budget-period">${budget.period}</span>
                            </div>
                            <div class="budget-progress">
                                <div class="progress-bar">
                                    <div class="progress-fill" style="width: ${Math.min(percentage, 100)}%"></div>
                                </div>
                                <div class="budget-amounts">
                                    <span class="spent">${this.formatCurrency(spent)}</span>
                                    <span class="limit">/ ${this.formatCurrency(budget.limit)}</span>
                                </div>
                            </div>
                            <div class="budget-status">
                                <span class="percentage ${isOverBudget ? 'over' : isNearLimit ? 'warning' : 'good'}">
                                    ${percentage.toFixed(1)}% used
                                </span>
                                <div class="budget-actions">
                                    <button onclick="app.deleteBudget(${budget.id})" class="btn-delete">
                                        <i class="fas fa-trash"></i>
                                    </button>
                                </div>
                            </div>
                        </div>
                    `;
                }).join('')}
            </div>
        `;

        // Display alerts
        this.displayBudgetAlerts(alertsContainer);
    }

    calculateSpentForBudget(budget) {
        const currentMonth = new Date().getMonth();
        const currentYear = new Date().getFullYear();
        
        return this.transactions
            .filter(t => {
                const transactionDate = new Date(t.date);
                return t.type === 'expense' && 
                       t.category === budget.category &&
                       transactionDate.getMonth() === currentMonth && 
                       transactionDate.getFullYear() === currentYear;
            })
            .reduce((total, t) => total + t.amount, 0);
    }

    calculateTotalSpentByBudgets() {
        return this.budgets.reduce((total, budget) => {
            return total + this.calculateSpentForBudget(budget);
        }, 0);
    }

    displayBudgetAlerts(container) {
        if (!container) return;

        const alerts = this.budgets
            .map(budget => {
                const spent = this.calculateSpentForBudget(budget);
                const percentage = (spent / budget.limit) * 100;
                
                if (percentage > 100) {
                    return {
                        type: 'danger',
                        message: `You've exceeded your ${this.getCategoryName(budget.category)} budget by ${this.formatCurrency(spent - budget.limit)}!`,
                        icon: 'fas fa-exclamation-triangle'
                    };
                } else if (percentage > budget.alertThreshold) {
                    return {
                        type: 'warning',
                        message: `You've used ${percentage.toFixed(1)}% of your ${this.getCategoryName(budget.category)} budget.`,
                        icon: 'fas fa-exclamation-circle'
                    };
                }
                return null;
            })
            .filter(alert => alert !== null);

        if (alerts.length === 0) {
            container.innerHTML = '';
            return;
        }

        container.innerHTML = `
            <div class="budget-alerts-container">
                <h4><i class="fas fa-bell"></i> Budget Alerts</h4>
                ${alerts.map(alert => `
                    <div class="alert alert-${alert.type}">
                        <i class="${alert.icon}"></i>
                        <span>${alert.message}</span>
                    </div>
                `).join('')}
            </div>
        `;
    }

    deleteBudget(id) {
        if (confirm('Are you sure you want to delete this budget?')) {
            this.budgets = this.budgets.filter(budget => budget.id !== id);
            this.saveData();
            this.loadBudgets();
            this.showNotification('Budget deleted successfully!', 'success');
        }
    }

    addInvestment() {
        const form = document.getElementById('investment-form');
        
        const investment = {
            id: Date.now(),
            name: document.getElementById('investment-name').value,
            type: document.getElementById('investment-type').value,
            initialAmount: parseFloat(document.getElementById('investment-amount').value),
            currentValue: parseFloat(document.getElementById('investment-current-value').value),
            date: document.getElementById('investment-date').value,
            notes: document.getElementById('investment-notes').value,
            timestamp: new Date().toISOString()
        };

        this.investments.push(investment);
        this.saveData();
        this.loadInvestments();
        
        // Close modal and reset form
        document.getElementById('investment-modal').style.display = 'none';
        form.reset();
        
        this.showNotification('Investment added successfully!', 'success');
    }

    loadInvestments() {
        const container = document.getElementById('investments-grid');
        if (!container) return;

        if (this.investments.length === 0) {
            container.innerHTML = `
                <div class="investments-placeholder">
                    <i class="fas fa-chart-pie" style="font-size: 3rem; color: #6366f1; margin-bottom: 1rem;"></i>
                    <h3>No Investments Yet</h3>
                    <p>Start building your investment portfolio by adding your first investment.</p>
                    <button class="btn-primary" onclick="document.getElementById('add-investment-btn').click()" style="margin-top: 1rem;">
                        <i class="fas fa-plus"></i> Add Your First Investment
                    </button>
                </div>
            `;
            this.updateSavingsSummary();
            return;
        }

        this.displayInvestments(this.investments);
        this.updateSavingsSummary();
    }

    updateSavingsSummary() {
        const totalSavingsElement = document.getElementById('total-savings');
        const monthlyInterestElement = document.getElementById('monthly-interest');
        const annualGrowthElement = document.getElementById('annual-growth');

        if (!totalSavingsElement || !monthlyInterestElement || !annualGrowthElement) return;

        // Calculate savings-specific investments
        const savingsInvestments = this.investments.filter(inv => 
            inv.type.includes('savings') || 
            inv.type.includes('deposit') || 
            inv.type.includes('ppf') || 
            inv.type.includes('nps') ||
            inv.type.includes('post-office')
        );

        const totalSavings = savingsInvestments.reduce((sum, inv) => sum + inv.currentValue, 0);
        const totalInitialSavings = savingsInvestments.reduce((sum, inv) => sum + inv.initialAmount, 0);

        // Calculate interest rates based on investment type
        const monthlyInterest = savingsInvestments.reduce((sum, inv) => {
            let rate = 0;
            if (inv.type.includes('ppf')) rate = 0.071; // 7.1% annually
            else if (inv.type.includes('nps')) rate = 0.09; // 9% annually
            else if (inv.type.includes('fixed-deposit')) rate = 0.065; // 6.5% annually
            else if (inv.type.includes('savings-account')) rate = 0.035; // 3.5% annually
            else if (inv.type.includes('recurring-deposit')) rate = 0.06; // 6% annually
            else rate = 0.05; // Default 5% annually
            
            return sum + (inv.currentValue * rate / 12);
        }, 0);

        const annualGrowth = totalInitialSavings > 0 ? 
            ((totalSavings - totalInitialSavings) / totalInitialSavings) * 100 : 0;

        // Update UI
        totalSavingsElement.textContent = this.formatCurrency(totalSavings);
        monthlyInterestElement.textContent = this.formatCurrency(monthlyInterest);
        annualGrowthElement.textContent = `${annualGrowth.toFixed(2)}%`;
    }

    switchInvestmentTab(tab) {
        // Update active tab
        document.querySelectorAll('.tab-btn').forEach(btn => {
            btn.classList.remove('active');
        });
        document.querySelector(`[data-tab="${tab}"]`).classList.add('active');

        // Filter investments based on tab
        let filteredInvestments = [];
        
        switch(tab) {
            case 'savings':
                filteredInvestments = this.investments.filter(inv => 
                    inv.type.includes('savings') || 
                    inv.type.includes('deposit') || 
                    inv.type.includes('ppf') || 
                    inv.type.includes('nps') ||
                    inv.type.includes('post-office')
                );
                break;
            case 'market':
                filteredInvestments = this.investments.filter(inv => 
                    inv.type === 'stocks' || 
                    inv.type === 'bonds' || 
                    inv.type === 'etf' || 
                    inv.type === 'mutual-fund' ||
                    inv.type === 'crypto' ||
                    inv.type === 'real-estate' ||
                    inv.type === 'commodities'
                );
                break;
            case 'insurance':
                filteredInvestments = this.investments.filter(inv => 
                    inv.type === 'ulip' || 
                    inv.type === 'endowment'
                );
                break;
            default:
                filteredInvestments = this.investments;
        }

        this.displayInvestments(filteredInvestments);
    }

    displayInvestments(investments) {
        const container = document.getElementById('investments-grid');
        if (!container) return;

        const totalInvestmentValue = this.investments.reduce((sum, inv) => sum + inv.currentValue, 0);
        const totalInitialInvestment = this.investments.reduce((sum, inv) => sum + inv.initialAmount, 0);
        const totalGainLoss = totalInvestmentValue - totalInitialInvestment;
        const gainLossPercentage = totalInitialInvestment > 0 ? (totalGainLoss / totalInitialInvestment) * 100 : 0;

        const investmentsByType = this.investments.reduce((acc, inv) => {
            acc[inv.type] = (acc[inv.type] || 0) + inv.currentValue;
            return acc;
        }, {});

        container.innerHTML = `
            <div class="investment-summary">
                <div class="investment-stat-card">
                    <h3>Total Portfolio Value</h3>
                    <p class="investment-value">${this.formatCurrency(totalInvestmentValue)}</p>
                </div>
                <div class="investment-stat-card">
                    <h3>Total Invested</h3>
                    <p class="investment-value">${this.formatCurrency(totalInitialInvestment)}</p>
                </div>
                <div class="investment-stat-card">
                    <h3>Total Gain/Loss</h3>
                    <p class="investment-value ${totalGainLoss >= 0 ? 'positive' : 'negative'}">
                        ${totalGainLoss >= 0 ? '+' : ''}${this.formatCurrency(totalGainLoss)}
                    </p>
                    <span class="investment-percentage ${totalGainLoss >= 0 ? 'positive' : 'negative'}">
                        ${gainLossPercentage >= 0 ? '+' : ''}${gainLossPercentage.toFixed(2)}%
                    </span>
                </div>
            </div>
            
            <div class="investment-allocation">
                <h3>Portfolio Allocation</h3>
                <div class="allocation-chart">
                    ${Object.entries(investmentsByType).map(([type, value]) => {
                        const percentage = (value / totalInvestmentValue) * 100;
                        return `
                            <div class="allocation-item">
                                <div class="allocation-bar">
                                    <div class="allocation-fill" style="width: ${percentage}%"></div>
                                </div>
                                <div class="allocation-info">
                                    <span class="allocation-type">${this.getInvestmentTypeName(type)}</span>
                                    <span class="allocation-value">${this.formatCurrency(value)} (${percentage.toFixed(1)}%)</span>
                                </div>
                            </div>
                        `;
                    }).join('')}
                </div>
            </div>
            
            <div class="investments-list">
                <h3>Individual Investments</h3>
                <div class="investments-table">
                    <div class="investment-header">
                        <div>Name</div>
                        <div>Type</div>
                        <div>Initial</div>
                        <div>Current Value</div>
                        <div>Gain/Loss</div>
                        <div>Actions</div>
                    </div>
                    ${this.investments.map(investment => {
                        const gainLoss = investment.currentValue - investment.initialAmount;
                        const gainLossPercent = (gainLoss / investment.initialAmount) * 100;
                        return `
                            <div class="investment-row" data-type="${investment.type}">
                                <div class="investment-name">
                                    <strong>${investment.name}</strong>
                                    ${investment.notes ? `<small>${investment.notes}</small>` : ''}
                                </div>
                                <div class="investment-type">${this.getInvestmentTypeName(investment.type)}</div>
                                <div class="investment-initial">${this.formatCurrency(investment.initialAmount)}</div>
                                <div class="investment-current">${this.formatCurrency(investment.currentValue)}</div>
                                <div class="investment-gain ${gainLoss >= 0 ? 'positive' : 'negative'}">
                                    ${gainLoss >= 0 ? '+' : ''}${this.formatCurrency(gainLoss)}<br>
                                    <small>(${gainLossPercent >= 0 ? '+' : ''}${gainLossPercent.toFixed(2)}%)</small>
                                </div>
                                <div class="investment-actions">
                                    <button onclick="app.editInvestment(${investment.id})" class="btn-edit">
                                        <i class="fas fa-edit"></i>
                                    </button>
                                    <button onclick="app.deleteInvestment(${investment.id})" class="btn-delete">
                                        <i class="fas fa-trash"></i>
                                    </button>
                                </div>
                            </div>
                        `;
                    }).join('')}
                </div>
            </div>
        `;
    }

    loadPredictions() {
        // Predictions are loaded when the generate button is clicked
    }

    loadReports() {
        const container = document.getElementById('reports-grid');
        if (!container) return;

        container.innerHTML = `
            <div class="reports-placeholder">
                <i class="fas fa-file-alt" style="font-size: 3rem; color: #6366f1; margin-bottom: 1rem;"></i>
                <h3>Financial Reports Coming Soon</h3>
                <p>Generate comprehensive reports and export your financial data.</p>
            </div>
        `;
    }

    getCategoryName(category) {
        const categories = {
            food: 'Food & Dining',
            transport: 'Transportation',
            shopping: 'Shopping',
            bills: 'Bills & Utilities',
            entertainment: 'Entertainment',
            income: 'Income'
        };
        return categories[category] || category;
    }

    getInvestmentTypeName(type) {
        const types = {
            stocks: 'Stocks',
            bonds: 'Bonds',
            etf: 'ETF',
            'mutual-fund': 'Mutual Fund',
            crypto: 'Cryptocurrency',
            'real-estate': 'Real Estate',
            commodities: 'Commodities',
            'savings-account': 'Savings Account',
            'fixed-deposit': 'Fixed Deposit',
            'recurring-deposit': 'Recurring Deposit',
            'ppf': 'Public Provident Fund (PPF)',
            'nps': 'National Pension System (NPS)',
            'sukanya-samriddhi': 'Sukanya Samriddhi Yojana',
            'gold-savings': 'Gold Savings',
            'post-office': 'Post Office Schemes',
            'ulip': 'Unit Linked Insurance Plan (ULIP)',
            'endowment': 'Endowment Plans',
            'money-market': 'Money Market Funds',
            'liquid-funds': 'Liquid Funds',
            'debt-funds': 'Debt Funds',
            'hybrid-funds': 'Hybrid Funds',
            'index-funds': 'Index Funds',
            'sectoral-funds': 'Sectoral Funds',
            'international-funds': 'International Funds'
        };
        return types[type] || type;
    }

    editInvestment(id) {
        const investment = this.investments.find(inv => inv.id === id);
        if (!investment) return;

        // Populate the form with existing data
        document.getElementById('investment-name').value = investment.name;
        document.getElementById('investment-type').value = investment.type;
        document.getElementById('investment-amount').value = investment.initialAmount;
        document.getElementById('investment-current-value').value = investment.currentValue;
        document.getElementById('investment-date').value = investment.date;
        document.getElementById('investment-notes').value = investment.notes || '';

        // Show modal
        document.getElementById('investment-modal').style.display = 'block';

        // Update form submission to edit instead of add
        const form = document.getElementById('investment-form');
        form.onsubmit = (e) => {
            e.preventDefault();
            this.updateInvestment(id);
        };
    }

    updateInvestment(id) {
        const investmentIndex = this.investments.findIndex(inv => inv.id === id);
        if (investmentIndex === -1) return;

        this.investments[investmentIndex] = {
            ...this.investments[investmentIndex],
            name: document.getElementById('investment-name').value,
            type: document.getElementById('investment-type').value,
            initialAmount: parseFloat(document.getElementById('investment-amount').value),
            currentValue: parseFloat(document.getElementById('investment-current-value').value),
            date: document.getElementById('investment-date').value,
            notes: document.getElementById('investment-notes').value
        };

        this.saveData();
        this.loadInvestments();
        
        // Close modal and reset form
        document.getElementById('investment-modal').style.display = 'none';
        document.getElementById('investment-form').reset();
        
        // Reset form submission to add mode
        document.getElementById('investment-form').onsubmit = (e) => {
            e.preventDefault();
            this.addInvestment();
        };
        
        this.showNotification('Investment updated successfully!', 'success');
    }

    editInvestment(id) {
        const investment = this.investments.find(inv => inv.id === id);
        if (!investment) return;

        // Populate the form with existing data
        document.getElementById('investment-name').value = investment.name;
        document.getElementById('investment-type').value = investment.type;
        document.getElementById('investment-amount').value = investment.initialAmount;
        document.getElementById('investment-current-value').value = investment.currentValue;
        document.getElementById('investment-date').value = investment.date;
        document.getElementById('investment-notes').value = investment.notes || '';

        // Show modal
        document.getElementById('investment-modal').style.display = 'block';

        // Update form submission to edit instead of add
        const form = document.getElementById('investment-form');
        form.onsubmit = (e) => {
            e.preventDefault();
            this.updateInvestment(id);
        };
    }

    updateInvestment(id) {
        const investmentIndex = this.investments.findIndex(inv => inv.id === id);
        if (investmentIndex === -1) return;

        this.investments[investmentIndex] = {
            ...this.investments[investmentIndex],
            name: document.getElementById('investment-name').value,
            type: document.getElementById('investment-type').value,
            initialAmount: parseFloat(document.getElementById('investment-amount').value),
            currentValue: parseFloat(document.getElementById('investment-current-value').value),
            date: document.getElementById('investment-date').value,
            notes: document.getElementById('investment-notes').value
        };

        this.saveData();
        this.loadInvestments();
        
        // Close modal and reset form
        document.getElementById('investment-modal').style.display = 'none';
        document.getElementById('investment-form').reset();
        
        // Reset form submission to add mode
        document.getElementById('investment-form').onsubmit = (e) => {
            e.preventDefault();
            this.addInvestment();
        };
        
        this.showNotification('Investment updated successfully!', 'success');
    }

    deleteInvestment(id) {
        if (confirm('Are you sure you want to delete this investment?')) {
            this.investments = this.investments.filter(inv => inv.id !== id);
            this.saveData();
            this.loadInvestments();
            this.showNotification('Investment deleted successfully!', 'success');
        }
    }

    formatCurrency(amount) {
        return new Intl.NumberFormat('en-US', {
            style: 'currency',
            currency: 'USD'
        }).format(amount);
    }

    formatDate(dateString) {
        return new Date(dateString).toLocaleDateString('en-US', {
            year: 'numeric',
            month: 'short',
            day: 'numeric'
        });
    }

    addGoal() {
        const form = document.getElementById('goal-form');
        
        const goal = {
            id: Date.now(),
            name: document.getElementById('goal-name').value,
            target: parseFloat(document.getElementById('goal-target').value),
            current: parseFloat(document.getElementById('goal-current').value),
            deadline: document.getElementById('goal-deadline').value,
            priority: document.getElementById('goal-priority').value,
            createdAt: new Date().toISOString()
        };

        this.goals.push(goal);
        this.saveData();
        this.loadGoals();
        
        // Close modal and reset form
        document.getElementById('goal-modal').style.display = 'none';
        form.reset();
        
        this.showNotification('Financial goal created successfully!', 'success');
    }

    loadGoals() {
        const statsContainer = document.getElementById('goals-stats');
        const gridContainer = document.getElementById('goals-grid');
        
        if (!gridContainer) return;

        // Calculate goal statistics
        const totalGoals = this.goals.length;
        const completedGoals = this.goals.filter(goal => goal.current >= goal.target).length;
        const totalTargetAmount = this.goals.reduce((sum, goal) => sum + goal.target, 0);
        const totalCurrentAmount = this.goals.reduce((sum, goal) => sum + goal.current, 0);

        // Display goal stats
        if (statsContainer) {
            statsContainer.innerHTML = `
                <div class="goals-stats-grid">
                    <div class="goal-stat-card">
                        <h4>Total Goals</h4>
                        <p class="stat-value">${totalGoals}</p>
                    </div>
                    <div class="goal-stat-card">
                        <h4>Completed</h4>
                        <p class="stat-value">${completedGoals}</p>
                    </div>
                    <div class="goal-stat-card">
                        <h4>Target Amount</h4>
                        <p class="stat-value">${this.formatCurrency(totalTargetAmount)}</p>
                    </div>
                    <div class="goal-stat-card">
                        <h4>Current Progress</h4>
                        <p class="stat-value">${this.formatCurrency(totalCurrentAmount)}</p>
                    </div>
                </div>
            `;
        }

        if (this.goals.length === 0) {
            gridContainer.innerHTML = `
                <div class="goals-placeholder">
                    <i class="fas fa-bullseye" style="font-size: 3rem; color: #6366f1; margin-bottom: 1rem;"></i>
                    <h3>No Financial Goals Set</h3>
                    <p>Set your first financial goal to start tracking your progress towards financial success.</p>
                    <button class="btn-primary" onclick="document.getElementById('add-goal-btn').click()" style="margin-top: 1rem;">
                        <i class="fas fa-plus"></i> Set Your First Goal
                    </button>
                </div>
            `;
            return;
        }

        // Display goals
        gridContainer.innerHTML = `
            <div class="goals-list">
                ${this.goals.map(goal => {
                    const progress = (goal.current / goal.target) * 100;
                    const isCompleted = progress >= 100;
                    const daysLeft = this.calculateDaysLeft(goal.deadline);
                    const isOverdue = daysLeft < 0;
                    
                    return `
                        <div class="goal-card ${isCompleted ? 'completed' : isOverdue ? 'overdue' : ''}">
                            <div class="goal-header">
                                <h4>${goal.name}</h4>
                                <span class="goal-priority priority-${goal.priority}">${goal.priority.toUpperCase()}</span>
                            </div>
                            <div class="goal-progress">
                                <div class="progress-bar">
                                    <div class="progress-fill" style="width: ${Math.min(progress, 100)}%"></div>
                                </div>
                                <div class="goal-amounts">
                                    <span class="current">${this.formatCurrency(goal.current)}</span>
                                    <span class="target">/ ${this.formatCurrency(goal.target)}</span>
                                </div>
                            </div>
                            <div class="goal-details">
                                <div class="goal-progress-text">
                                    <span class="percentage">${progress.toFixed(1)}% complete</span>
                                    <span class="deadline ${isOverdue ? 'overdue' : ''}">
                                        ${isOverdue ? `${Math.abs(daysLeft)} days overdue` : `${daysLeft} days left`}
                                    </span>
                                </div>
                                <div class="goal-actions">
                                    <button onclick="app.updateGoalProgress(${goal.id})" class="btn-update">
                                        <i class="fas fa-plus"></i> Update
                                    </button>
                                    <button onclick="app.deleteGoal(${goal.id})" class="btn-delete">
                                        <i class="fas fa-trash"></i>
                                    </button>
                                </div>
                            </div>
                        </div>
                    `;
                }).join('')}
            </div>
        `;
    }

    calculateDaysLeft(deadline) {
        const today = new Date();
        const deadlineDate = new Date(deadline);
        const timeDiff = deadlineDate.getTime() - today.getTime();
        return Math.ceil(timeDiff / (1000 * 3600 * 24));
    }

    updateGoalProgress(id) {
        const goal = this.goals.find(g => g.id === id);
        if (!goal) return;

        const newAmount = prompt(`Update progress for "${goal.name}"\nCurrent: ${this.formatCurrency(goal.current)}\nTarget: ${this.formatCurrency(goal.target)}\n\nEnter new current amount:`, goal.current);
        
        if (newAmount !== null && !isNaN(newAmount)) {
            goal.current = parseFloat(newAmount);
            this.saveData();
            this.loadGoals();
            this.showNotification('Goal progress updated successfully!', 'success');
        }
    }

    deleteGoal(id) {
        if (confirm('Are you sure you want to delete this financial goal?')) {
            this.goals = this.goals.filter(goal => goal.id !== id);
            this.saveData();
            this.loadGoals();
            this.showNotification('Financial goal deleted successfully!', 'success');
        }
    }

    saveData() {
        localStorage.setItem('transactions', JSON.stringify(this.transactions));
        localStorage.setItem('budgets', JSON.stringify(this.budgets));
        localStorage.setItem('investments', JSON.stringify(this.investments));
        localStorage.setItem('goals', JSON.stringify(this.goals));
    }

    showNotification(message, type = 'info') {
        const notification = document.createElement('div');
        notification.className = `notification ${type}`;
        notification.innerHTML = `
            <i class="fas ${type === 'success' ? 'fa-check-circle' : 'fa-info-circle'}"></i>
            <span>${message}</span>
        `;
        
        document.body.appendChild(notification);
        
        setTimeout(() => {
            notification.classList.add('show');
        }, 100);
        
        setTimeout(() => {
            notification.classList.remove('show');
            setTimeout(() => {
                document.body.removeChild(notification);
            }, 300);
        }, 3000);
    }
}

// Initialize the application
const app = new FinanceApp();

// Add notification styles
const notificationStyles = `
    .notification {
        position: fixed;
        top: 20px;
        right: 20px;
        background: var(--bg-card);
        border: 1px solid var(--border-color);
        border-radius: var(--radius-lg);
        padding: var(--spacing-md) var(--spacing-lg);
        display: flex;
        align-items: center;
        gap: var(--spacing-sm);
        color: var(--text-primary);
        box-shadow: var(--shadow-lg);
        transform: translateX(400px);
        transition: transform 0.3s ease;
        z-index: 1000;
    }
    
    .notification.show {
        transform: translateX(0);
    }
    
    .notification.success {
        border-left: 4px solid var(--success-color);
    }
    
    .notification.error {
        border-left: 4px solid var(--danger-color);
    }
    
    .notification.info {
        border-left: 4px solid var(--info-color);
    }
    
    .transaction-item {
        display: flex;
        justify-content: space-between;
        align-items: center;
        padding: var(--spacing-md);
        border-bottom: 1px solid var(--border-color);
    }
    
    .transaction-item:last-child {
        border-bottom: none;
    }
    
    .transaction-description {
        font-weight: 600;
        color: var(--text-primary);
    }
    
    .transaction-category {
        font-size: var(--font-size-sm);
        color: var(--text-secondary);
    }
    
    .transaction-amount {
        font-weight: 600;
    }
    
    .transaction-amount.income {
        color: var(--success-color);
    }
    
    .transaction-amount.expense {
        color: var(--danger-color);
    }
    
    .transaction-header {
        display: grid;
        grid-template-columns: 120px 1fr 150px 120px 80px;
        gap: var(--spacing-md);
        padding: var(--spacing-md) var(--spacing-lg);
        background: var(--bg-tertiary);
        font-weight: 600;
        color: var(--text-secondary);
        font-size: var(--font-size-sm);
        text-transform: uppercase;
        letter-spacing: 0.05em;
    }
    
    .transaction-row {
        display: grid;
        grid-template-columns: 120px 1fr 150px 120px 80px;
        gap: var(--spacing-md);
        padding: var(--spacing-md) var(--spacing-lg);
        border-bottom: 1px solid var(--border-color);
        align-items: center;
    }
    
    .transaction-row:hover {
        background: var(--bg-tertiary);
    }
    
    .btn-delete {
        background: none;
        border: none;
        color: var(--danger-color);
        cursor: pointer;
        padding: var(--spacing-sm);
        border-radius: var(--radius-sm);
        transition: all 0.3s ease;
    }
    
    .btn-delete:hover {
        background: rgba(239, 68, 68, 0.1);
    }
    
    .budget-placeholder,
    .investments-placeholder,
    .reports-placeholder {
        text-align: center;
        padding: var(--spacing-2xl);
        color: var(--text-secondary);
    }
    
    .budget-placeholder h3,
    .investments-placeholder h3,
    .reports-placeholder h3 {
        margin-bottom: var(--spacing-md);
        color: var(--text-primary);
    }
`;

// Inject notification styles
const styleSheet = document.createElement('style');
styleSheet.textContent = notificationStyles;
document.head.appendChild(styleSheet);
