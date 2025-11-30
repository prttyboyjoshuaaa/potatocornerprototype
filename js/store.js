// sample stores
const stores = [
    {
        id: 1,
        name: "Centrio Mall Cagayan de Oro GF",
        address: "G/F Centrio Mall C.M. Recto Avenue",
        lat: 8.4823,
        lng: 124.6472
    },
    {
        id: 2,
        name: "Gaisano Kapatagan",
        address: "Kapatagan, Lanao del Norte",
        lat: 7.9167,
        lng: 123.7500
    },
    {
        id: 3,
        name: "Gaisano City Mall Iligan 3F",
        address: "G/F Gaisano Mall Iligan/Roxas Avenue Iligan City",
        lat: 8.2280,
        lng: 124.2452
    },
    {
        id: 4,
        name: "Lifestyle District",
        address: "Lifestyle District, Shopping Center",
        lat: 8.4950,
        lng: 124.6550
    },
    {
        id: 5,
        name: "SM City Manila",
        address: "SM City Manila, Arroceros Street",
        lat: 14.5920,
        lng: 120.9820
    },
    {
        id: 6,
        name: "Robinsons Place Manila",
        address: "Pedro Gil corner Adriatico Street",
        lat: 14.5850,
        lng: 120.9950
    },
    {
        id: 7,
        name: "Greenbelt Mall",
        address: "Ayala Center, Makati City",
        lat: 14.5530,
        lng: 121.0230
    },
    {
        id: 8,
        name: "Mall of Asia",
        address: "Seaside Boulevard, Pasay City",
        lat: 14.5350,
        lng: 120.9820
    }
];

let filteredStores = [...stores];
let activeStoreId = null;

const storeList = document.getElementById('storeList');
const searchInput = document.getElementById('searchInput');
const searchBtn = document.querySelector('.search-btn');
const fullscreenBtn = document.getElementById('fullscreenBtn');
const mapContainer = document.getElementById('mapContainer');

function init() {
    renderStores(stores);
    setupEventListeners();
}

function renderStores(storesToRender) {
    storeList.innerHTML = '';
    
    if (storesToRender.length === 0) {
        storeList.innerHTML = '<div style="padding: 20px; text-align: center; color: #999;">No stores found</div>';
        return;
    }
    
    storesToRender.forEach(store => {
        const storeItem = createStoreItem(store);
        storeList.appendChild(storeItem);
    });
}

function createStoreItem(store) {
    const item = document.createElement('div');
    item.className = 'store-item';
    item.dataset.storeId = store.id;
    
    if (store.id === activeStoreId) {
        item.classList.add('active');
    }
    
    item.innerHTML = `
        <div class="store-icon">
            <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
                <path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0 1 18 0z"></path>
                <circle cx="12" cy="10" r="3"></circle>
            </svg>
        </div>
        <div class="store-info">
            <div class="store-name">${store.name}</div>
            <div class="store-address">${store.address}</div>
        </div>
    `;
    
    item.addEventListener('click', () => handleStoreClick(store.id));
    
    return item;
}

function handleStoreClick(storeId) {
    activeStoreId = storeId;

    document.querySelectorAll('.store-item').forEach(item => {
        if (parseInt(item.dataset.storeId) === storeId) {
            item.classList.add('active');
            item.scrollIntoView({ behavior: 'smooth', block: 'nearest' });
        } else {
            item.classList.remove('active');
        }
    });
    const store = stores.find(s => s.id === storeId);
    console.log('Selected store:', store);
    
    updateMapView(store);
}

function updateMapView(store) {
    console.log(`Map centered on: ${store.name} at coordinates (${store.lat}, ${store.lng})`);
}

function handleSearch() {
    const query = searchInput.value.toLowerCase().trim();
    
    if (query === '') {
        filteredStores = [...stores];
    } else {
        filteredStores = stores.filter(store => 
            store.name.toLowerCase().includes(query) || 
            store.address.toLowerCase().includes(query)
        );
    }
    
    renderStores(filteredStores);
}

function setupEventListeners() {
    searchBtn.addEventListener('click', handleSearch);
    searchInput.addEventListener('keypress', (e) => {
        if (e.key === 'Enter') {
            handleSearch();
        }
    });
    searchInput.addEventListener('input', debounce(handleSearch, 300));
    fullscreenBtn.addEventListener('click', toggleFullscreen);
}

function debounce(func, wait) {
    let timeout;
    return function executedFunction(...args) {
        const later = () => {
            clearTimeout(timeout);
            func(...args);
        };
        clearTimeout(timeout);
        timeout = setTimeout(later, wait);
    };
}

function toggleFullscreen() {
    if (!document.fullscreenElement) {
        mapContainer.requestFullscreen().catch(err => {
            console.log(`Error attempting to enable fullscreen: ${err.message}`);
        });
    } else {
        document.exitFullscreen();
    }
}

document.addEventListener('DOMContentLoaded', init);

window.storeLocator = {
    stores,
    selectStore: handleStoreClick,
    search: handleSearch,
    getActiveStore: () => stores.find(s => s.id === activeStoreId)
};