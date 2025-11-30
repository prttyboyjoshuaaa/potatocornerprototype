const pageMap = {
  "home": { url: "/index.html", keywords: ["homepage", "main", "landing"], display: "Home" },
  "about": { url: "/pages/countries/usa.html", keywords: ["about us", "company", "team"], display: "About Us" },
  "contact": { url: "/pages/ctc.html", keywords: ["contact us", "reach us", "email"], display: "Contact Us" },
  "franchise": { url: "/pages/franchise.html", keywords: ["franchising", "partner"], display: "Franchise" },
  "menu": { url: "/pages/menu.html", keywords: ["food", "items", "products"], display: "Menu" },
  "countries": { url: "/pages/countries.html", keywords: ["locations", "where"], display: "Countries" },
  "usa": { url: "/pages/countries/usa.html", keywords: ["america", "united states"], display: "USA" },
  "csr": { url: "/pages/csr.html", keywords: ["corporate social responsibility"], display: "CSR" },
  "events": { url: "/pages/eventHighlight.html", keywords: ["happenings", "news"], display: "Events" },
  "promotions": { url: "/pages/promotion.html", keywords: ["deals", "offers"], display: "Promotions" },
  "store": { url: "/pages/store.html", keywords: ["shop", "locations"], display: "Store Locator" },
  "whats shaking": { url: "/pages/whatsShaking.html", keywords: ["news", "updates", "latest"], display: "What's Shaking" },
  "terms": { url: "/pages/terms.html", keywords: ["terms and conditions", "conditions", "legal"], display: "Terms & Conditions" },
  "privacy": { url: "/pages/privacy_policy.html", keywords: ["privacy policy", "data protection"], display: "Privacy Policy" }
};

function similarity(s1, s2) {
  const longer = s1.length > s2.length ? s1 : s2;
  const shorter = s1.length > s2.length ? s2 : s1;
  if (longer.length === 0) return 1.0;
  if (longer.includes(shorter)) return 0.8;
  
  const costs = [];
  for (let i = 0; i <= s1.length; i++) {
    let lastValue = i;
    for (let j = 0; j <= s2.length; j++) {
      if (i === 0) costs[j] = j;
      else if (j > 0) {
        let newValue = costs[j - 1];
        if (s1.charAt(i - 1) !== s2.charAt(j - 1)) {
          newValue = Math.min(Math.min(newValue, lastValue), costs[j]) + 1;
        }
        costs[j - 1] = lastValue;
        lastValue = newValue;
      }
    }
    if (i > 0) costs[s2.length] = lastValue;
  }
  return (s2.length - costs[s2.length]) / s2.length;
}

function findMatches(query) {
  if (!query || query.length < 1) return [];
  const matches = [];
  const lowerQuery = query.toLowerCase();

  for (const [page, data] of Object.entries(pageMap)) {
    let score = similarity(lowerQuery, page);
    for (const keyword of data.keywords) {
      score = Math.max(score, similarity(lowerQuery, keyword));
    }
    if (score >= 0.3) {
      matches.push({ page, url: data.url, score, display: data.display });
    }
  }
  return matches.sort((a, b) => b.score - a.score).slice(0, 5);
}

function getBasePath() {
  const path = window.location.pathname;
  const depth = (path.match(/\//g) || []).length - 1;
  return depth > 0 ? '../'.repeat(depth) : './';
}

function navigateToPage(url) {
  if (url.startsWith('/')) {
    const basePath = getBasePath();
    const cleanUrl = url.replace(/^\//, '');
    window.location.href = basePath + cleanUrl;
  } else {
    window.location.href = url;
  }
}

document.addEventListener('DOMContentLoaded', function() {
  const searchInput = document.querySelector('.footer-search input');
  const searchButton = document.querySelector('.footer-search button');
  const footerSearch = document.querySelector('.footer-search');
  
  if (!searchInput || !searchButton || !footerSearch) return;
  
  footerSearch.classList.add('search-wrapper');
  
  const suggestionsDiv = document.createElement('div');
  suggestionsDiv.className = 'search-suggestions';
  footerSearch.appendChild(suggestionsDiv);
  
  let selectedIndex = -1;
  let currentSuggestions = [];

  function showSuggestions(suggestions) {
    currentSuggestions = suggestions;
    selectedIndex = -1;
    
    if (suggestions.length === 0) {
      suggestionsDiv.classList.remove('show');
      return;
    }
    
    suggestionsDiv.innerHTML = suggestions.map((s, i) => `
      <div class="suggestion-item" data-index="${i}">
        <div class="suggestion-title">${s.display}</div>
        <div class="suggestion-url">${s.url}</div>
      </div>
    `).join('');
    
    suggestionsDiv.classList.add('show');
    
    suggestionsDiv.querySelectorAll('.suggestion-item').forEach(item => {
      item.addEventListener('click', () => {
        const index = parseInt(item.dataset.index);
        navigateToPage(currentSuggestions[index].url);
      });
    });
  }

  function updateSelection() {
    const items = suggestionsDiv.querySelectorAll('.suggestion-item');
    items.forEach((item, i) => {
      item.classList.toggle('selected', i === selectedIndex);
    });
  }

  searchInput.addEventListener('input', (e) => {
    const query = e.target.value;
    if (query.trim().length >= 1) {
      const matches = findMatches(query);
      showSuggestions(matches);
    } else {
      suggestionsDiv.classList.remove('show');
    }
  });

  searchInput.addEventListener('keydown', (e) => {
    if (e.key === 'ArrowDown') {
      e.preventDefault();
      if (currentSuggestions.length > 0) {
        selectedIndex = Math.min(selectedIndex + 1, currentSuggestions.length - 1);
        updateSelection();
      }
    } else if (e.key === 'ArrowUp') {
      e.preventDefault();
      selectedIndex = Math.max(selectedIndex - 1, -1);
      updateSelection();
    } else if (e.key === 'Enter') {
      e.preventDefault();
      if (selectedIndex >= 0 && currentSuggestions[selectedIndex]) {
        navigateToPage(currentSuggestions[selectedIndex].url);
      } else {
        const matches = findMatches(searchInput.value);
        if (matches.length > 0) {
          navigateToPage(matches[0].url);
        } else {
          alert('No matching page found. Try: home, menu, franchise, contact');
        }
      }
    } else if (e.key === 'Escape') {
      suggestionsDiv.classList.remove('show');
    }
  });

  searchButton.addEventListener('click', (e) => {
    e.preventDefault();
    const matches = findMatches(searchInput.value);
    if (matches.length > 0) {
      navigateToPage(matches[0].url);
    } else {
      alert('No matching page found. Try: home, menu, franchise, contact');
    }
  });

  document.addEventListener('click', (e) => {
    if (!footerSearch.contains(e.target)) {
      suggestionsDiv.classList.remove('show');
    }
  });
});