// The embedded dataset (from the Excel/CSV file)
const dataset = [
    { id: 1, english: "You've got to be kidding me.", korean: "장난하는 거지? / 농담이지?" },
    { id: 2, english: "I'll make it up to you.", korean: "내가 보상할게. / 신세 갚을게." },
    { id: 3, english: "Don't take it personally.", korean: "기분 나쁘게 듣지 마. / 개인적인 감정이 있는 건 아니야." },
    { id: 4, english: "I'm on my way.", korean: "지금 가는 중이야." },
    { id: 5, english: "Can you cover for me?", korean: "내 대신 좀 해줄 수 있어? / 나 좀 도와줄래?" },
    { id: 6, english: "It is what it is.", korean: "어쩔 수 없지. / 있는 그대로 받아들여야지." },
    { id: 7, english: "Keep me in the loop.", korean: "어떻게 진행되는지 계속 알려줘." },
    { id: 8, english: "I don't buy it.", korean: "난 안 믿어. / 말도 안 돼." },
    { id: 9, english: "Let's call it a day.", korean: "오늘은 여기까지 하자." },
    { id: 10, english: "That makes sense.", korean: "일리 있네. / 말 되네." }
];

// DOM Elements
const mainContent = document.getElementById('main-content');
const resultsHeader = document.getElementById('results-header');
const resultsContainer = document.getElementById('results-container');
const mainSearchInput = document.getElementById('main-search-input');
const topSearchInput = document.getElementById('top-search-input');
const searchResults = document.getElementById('search-results');
const resultsCount = document.getElementById('results-count');
const topClearButton = document.getElementById('top-clear-button');

// Event Listeners
mainSearchInput.addEventListener('keypress', function(e) {
    if (e.key === 'Enter') {
        performSearch(this.value);
    }
});

topSearchInput.addEventListener('keypress', function(e) {
    if (e.key === 'Enter') {
        performSearch(this.value);
    }
});

topSearchInput.addEventListener('input', function() {
    if (this.value.length > 0) {
        topClearButton.classList.add('visible');
    } else {
        topClearButton.classList.remove('visible');
    }
});

// Functions
function performSearchFromMain() {
    performSearch(mainSearchInput.value);
}

function showAll() {
    performSearch("");
}

function clearTopSearch() {
    topSearchInput.value = '';
    topClearButton.classList.remove('visible');
    topSearchInput.focus();
}

function resetSearch() {
    // Transition back to Home state
    resultsHeader.classList.add('hidden');
    resultsContainer.classList.add('hidden');
    mainContent.classList.remove('hidden');
    mainSearchInput.value = '';
    topSearchInput.value = '';
    topClearButton.classList.remove('visible');
    mainSearchInput.focus();
}

function performSearch(query) {
    const q = query.toLowerCase().trim();
    
    // Switch to results view
    mainContent.classList.add('hidden');
    resultsHeader.classList.remove('hidden');
    resultsContainer.classList.remove('hidden');
    
    // Sync inputs
    topSearchInput.value = query;
    if (query.length > 0) {
        topClearButton.classList.add('visible');
    }
    
    const startTime = performance.now();
    
    // Filter dataset
    let results = dataset;
    if (q !== "") {
        results = dataset.filter(item => 
            item.english.toLowerCase().includes(q) || 
            item.korean.toLowerCase().includes(q)
        );
    }
    
    const endTime = performance.now();
    const timeTaken = ((endTime - startTime) / 1000).toFixed(2);
    
    // Render Results
    renderResults(results, q, timeTaken);
}

function highlightText(text, query) {
    if (!query) return text;
    const regex = new RegExp(`(${query})`, 'gi');
    return text.replace(regex, '<span class="highlight">$1</span>');
}

function renderResults(results, query, timeTaken) {
    resultsCount.innerHTML = `About ${results.length} results (${timeTaken} seconds)`;
    
    if (results.length === 0) {
        searchResults.innerHTML = `
            <div style="margin-top: 30px; font-size: 16px;">
                <p>Your search - <b>${query}</b> - did not match any documents.</p>
                <p style="margin-top: 15px;">Suggestions:</p>
                <ul style="margin-top: 10px; margin-left: 30px; line-height: 1.5;">
                    <li>Make sure all words are spelled correctly.</li>
                    <li>Try different keywords.</li>
                    <li>Try more general keywords.</li>
                </ul>
            </div>
        `;
        return;
    }
    
    let html = '';
    results.forEach((item, index) => {
        const highlightedEnglish = highlightText(item.english, query);
        const highlightedKorean = highlightText(item.korean, query);
        
        // Stagger animation delay
        const delay = index * 0.05;
        
        html += `
            <div class="result-item" style="animation-delay: ${delay}s">
                <div class="result-cite">
                    <span class="result-cite-url">expressions.app › item › ${item.id}</span>
                </div>
                <a href="#" class="result-title" onclick="event.preventDefault();">${item.english}</a>
                <div class="result-desc">
                    ${highlightedKorean}
                </div>
            </div>
        `;
    });
    
    searchResults.innerHTML = html;
}

// Initial focus
window.onload = () => {
    mainSearchInput.focus();
};
