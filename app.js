

const STORAGE_KEY_TXS = 'fintrack_transactions';
const STORAGE_KEY_PREFS = 'fintrack_preferences';


const CURRENCY_SYMBOLS = { USD: '$', EUR: '€', GBP: '£', INR: '₹', JPY: '¥' };

const CURRENCY_RATES = { USD: 1.0, EUR: 0.92, GBP: 0.79, INR: 83.5, JPY: 161.0 };


let state = {
    transactions: JSON.parse(localStorage.getItem(STORAGE_KEY_TXS)) || [],
    preferences: JSON.parse(localStorage.getItem(STORAGE_KEY_PREFS)) || {
        name: 'User',
        currency: 'USD',
        theme: 'dark'
    },
    currentFilter: 'all'
};


const totalBalanceEl = document.getElementById('total-balance');
const totalIncomeEl = document.getElementById('total-income');
const totalExpenseEl = document.getElementById('total-expense');
const incomeBar = document.getElementById('income-bar');
const expenseBar = document.getElementById('expense-bar');
const incomePct = document.getElementById('income-pct');
const expensePct = document.getElementById('expense-pct');
const transactionForm = document.getElementById('transaction-form');
const transactionList = document.getElementById('transaction-list');
const filterBtns = document.querySelectorAll('.filter-btn');
const themeToggleBtn = document.getElementById('theme-toggle');
const settingsToggleBtn = document.getElementById('settings-toggle');
const settingsModal = document.getElementById('settings-modal');
const closeSettingsBtn = document.getElementById('close-settings');
const saveSettingsBtn = document.getElementById('save-settings');
const profileNameInput = document.getElementById('profile-name');
const currencySelect = document.getElementById('currency-select');
const welcomeNameEl = document.getElementById('welcome-name');
const resetDataBtn = document.getElementById('reset-data');


function saveState() {
    localStorage.setItem(STORAGE_KEY_TXS, JSON.stringify(state.transactions));
    localStorage.setItem(STORAGE_KEY_PREFS, JSON.stringify(state.preferences));
}

 
function formatValue(amountInUSD) {
    const targetCurrency = state.preferences.currency;
    const rate = CURRENCY_RATES[targetCurrency] || 1.0;
    const symbol = CURRENCY_SYMBOLS[targetCurrency] || '$';
    const convertedAmount = amountInUSD * rate;
    
    return `${symbol}${convertedAmount.toLocaleString(undefined, { minimumFractionDigits: 2, maximumFractionDigits: 2 })}`;
}


function updateDashboard() {
    let incomeSum = 0;
    let expenseSum = 0;

    state.transactions.forEach(tx => {
        if (tx.type === 'income') incomeSum += tx.amount;
        else if (tx.type === 'expense') expenseSum += tx.amount;
    });

    const currentBalance = incomeSum - expenseSum;

   
    totalBalanceEl.textContent = formatValue(currentBalance);
    totalIncomeEl.textContent = `+${formatValue(incomeSum)}`;
    totalExpenseEl.textContent = `-${formatValue(expenseSum)}`;

    
    if(currentBalance < 0) {
        totalBalanceEl.style.color = 'var(--expense-color)';
    } else {
        totalBalanceEl.style.color = 'var(--primary)';
    }

    
    const combinedTurnover = incomeSum + expenseSum;
    let incomePercentage = 50;
    let expensePercentage = 50;

    if (combinedTurnover > 0) {
        incomePercentage = Math.round((incomeSum / combinedTurnover) * 100);
        expensePercentage = 100 - incomePercentage;
    }

    incomeBar.style.width = `${incomePercentage}%`;
    expenseBar.style.width = `${expensePercentage}%`;
    incomePct.textContent = `${incomePercentage}%`;
    expensePct.textContent = `${expensePercentage}%`;

    renderLedgerList();
}


function renderLedgerList() {
    transactionList.innerHTML = '';

    const filteredTransactions = state.transactions.filter(tx => {
        if (state.currentFilter === 'all') return true;
        return tx.type === state.currentFilter;
    });

    if (filteredTransactions.length === 0) {
        transactionList.innerHTML = `<li style="text-align:center; padding:20px; color:var(--text-muted); font-size:0.9rem;">No transactions recorded.</li>`;
        return;
    }

    filteredTransactions.forEach(tx => {
        const li = document.createElement('li');
        li.className = `ledger-item ${tx.type}`;
        
        li.innerHTML = `
            <div class="details">
                <span class="desc">${tx.description}</span>
                <span class="date">${new Date(tx.date).toLocaleDateString()}</span>
            </div>
            <div class="amount-area">
                <span class="amount">${tx.type === 'income' ? '+' : '-'}${formatValue(tx.amount)}</span>
                <button class="btn-delete" onclick="deleteTransaction('${tx.id}')" title="Delete record">🗑️</button>
            </div>
        `;
        transactionList.appendChild(li);
    });
}


window.deleteTransaction = function(id) {
    state.transactions = state.transactions.filter(tx => tx.id !== id);
    saveState();
    updateDashboard();
};


transactionForm.addEventListener('submit', (e) => {
    e.preventDefault();

    const descValue = document.getElementById('description').value.trim();
    const amountValue = parseFloat(document.getElementById('amount').value);
    const typeValue = document.getElementById('type').value;

    if (!descValue || isNaN(amountValue) || amountValue <= 0) return;

    
    const targetCurrency = state.preferences.currency;
    const conversionBaseRate = CURRENCY_RATES[targetCurrency] || 1.0;
    const amountInUSD = amountValue / conversionBaseRate;

    const newTransaction = {
        id: crypto.randomUUID ? crypto.randomUUID() : Date.now().toString(),
        description: descValue,
        amount: amountInUSD,
        type: typeValue,
        date: new Date().toISOString()
    };

    state.transactions.unshift(newTransaction);
    saveState();
    updateDashboard();
    transactionForm.reset();
});


filterBtns.forEach(btn => {
    btn.addEventListener('click', (e) => {
        filterBtns.forEach(b => b.classList.remove('active'));
        e.target.classList.add('active');
        state.currentFilter = e.target.getAttribute('data-filter');
        renderLedgerList();
    });
});


themeToggleBtn.addEventListener('click', () => {
    const currentTheme = document.documentElement.getAttribute('data-theme') || 'dark';
    const nextTheme = currentTheme === 'dark' ? 'light' : 'dark';
    
    document.documentElement.setAttribute('data-theme', nextTheme);
    state.preferences.theme = nextTheme;
    themeToggleBtn.textContent = nextTheme === 'dark' ? '🌙' : '☀️';
    saveState();
});


settingsToggleBtn.addEventListener('click', () => {
    profileNameInput.value = state.preferences.name;
    currencySelect.value = state.preferences.currency;
    settingsModal.classList.remove('hidden');
});

closeSettingsBtn.addEventListener('click', () => {
    settingsModal.classList.add('hidden');
});

saveSettingsBtn.addEventListener('click', () => {
    state.preferences.name = profileNameInput.value.trim() || 'User';
    state.preferences.currency = currencySelect.value;
    welcomeNameEl.textContent = state.preferences.name;
    
    settingsModal.classList.add('hidden');
    saveState();
    updateDashboard(); 
});


resetDataBtn.addEventListener('click', () => {
    if(confirm('Are you absolutely sure you want to clear all data and logs? This action cannot be reversed.')) {
        localStorage.clear();
        state.transactions = [];
        state.preferences = { name: 'User', currency: 'USD', theme: 'dark' };
        state.currentFilter = 'all';
        
        
        document.documentElement.setAttribute('data-theme', 'dark');
        themeToggleBtn.textContent = '🌙';
        welcomeNameEl.textContent = 'User';
        
        saveState();
        updateDashboard();
    }
});


(function initializeOnBoot() {
    const activeTheme = state.preferences.theme;
    document.documentElement.setAttribute('data-theme', activeTheme);
    themeToggleBtn.textContent = activeTheme === 'dark' ? '🌙' : '☀️';
    welcomeNameEl.textContent = state.preferences.name;
    
    updateDashboard();
})();