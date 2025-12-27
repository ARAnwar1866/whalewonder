// Sample funds for demo
const sampleFunds = [
    { name: "Berkshire Hathaway", ticker: "BRK.B", holdings: ["AAPL", "KO", "AXP"] },
    { name: "ARK Innovation", ticker: "ARKK", holdings: ["TSLA", "RKT", "RBLX"] }
];

// Popular stocks to show
const popularStocks = [
    { ticker: "AAPL", name: "Apple Inc." },
    { ticker: "TSLA", name: "Tesla Inc." },
    { ticker: "AMZN", name: "Amazon.com Inc." },
    { ticker: "GOOGL", name: "Alphabet Inc." },
    { ticker: "MSFT", name: "Microsoft Corp." }
];

const searchBtn = document.getElementById('searchBtn');
const searchInput = document.getElementById('searchInput');
const results = document.getElementById('results');
const favoritesList = document.getElementById('favoritesList');
const popularStocksList = document.getElementById('popularStocksList');

// Load favorites from localStorage
let favorites = JSON.parse(localStorage.getItem('favorites')) || [];
updateFavoritesList();

// Display popular stocks
function displayPopularStocks() {
    popularStocksList.innerHTML = '';
    popularStocks.forEach(stock => {
        const li = document.createElement('li');
        li.innerHTML = `
            ${stock.name} (${stock.ticker})
            <button onclick="addToFavorites('${stock.ticker}')">Add to Favorites</button>
        `;
        popularStocksList.appendChild(li);
    });
}

displayPopularStocks();

// Search functionality
searchBtn.addEventListener('click', () => {
    const query = searchInput.value.toLowerCase();
    results.innerHTML = '';

    const filtered = sampleFunds.filter(fund => 
        fund.name.toLowerCase().includes(query) || fund.ticker.toLowerCase().includes(query)
    );

    if(filtered.length === 0) {
        results.innerHTML = '<p>No results found.</p>';
    } else {
        filtered.forEach(fund => {
            const li = document.createElement('li');
            li.innerHTML = `
                <strong>${fund.name} (${fund.ticker})</strong>
                <br>Holdings: ${fund.holdings.join(', ')}
                <br><button onclick="addToFavorites('${fund.ticker}')">Add to Favorites</button>
            `;
            results.appendChild(li);
        });
    }
});

// Add to favorites
function addToFavorites(ticker) {
    if(!favorites.includes(ticker)) {
        favorites.push(ticker);
        localStorage.setItem('favorites', JSON.stringify(favorites));
        updateFavoritesList();
        alert('Added to favorites!');
    }
}

// Update favorites list
function updateFavoritesList() {
    favoritesList.innerHTML = '';
    favorites.forEach(fav => {
        const li = document.createElement('li');
        li.textContent = fav;
        favoritesList.appendChild(li);
    });
}
