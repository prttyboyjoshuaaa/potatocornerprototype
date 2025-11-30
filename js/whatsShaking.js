const newsItems = document.querySelectorAll('.news-item');
newsItems.forEach(item => {
  const header = item.querySelector('.news-header');
  header.addEventListener('click', () => {
    const isActive = item.classList.contains('active');
    newsItems.forEach(otherItem => otherItem.classList.remove('active'));
    if (!isActive) {
      item.classList.add('active');
    }
  });
});

const searchBar = document.getElementById('searchBar');
searchBar.addEventListener('input', (e) => {
  const searchTerm = e.target.value.toLowerCase();
  newsItems.forEach(item => {
    const title = item.querySelector('h3').textContent.toLowerCase();
    const category = item.querySelector('.news-category').textContent.toLowerCase();
    const body = item.querySelector('.news-body p').textContent.toLowerCase();
    
    if (title.includes(searchTerm) || category.includes(searchTerm) || body.includes(searchTerm)) {
      item.style.display = 'block';
    } else {
      item.style.display = 'none';
    }
  });
  if (searchTerm === '') {
    updateVisibleNews();
  }
});

const loadMoreBtn = document.getElementById('loadMoreBtn');
let isExpanded = false;
const initialVisibleCount = calculateInitialVisibleNews();

function calculateInitialVisibleNews() {
  const viewportHeight = window.innerHeight;
  const availableHeight = viewportHeight - 800;
  const newsItemHeight = 120;
  const itemsToShow = Math.max(3, Math.floor(availableHeight / newsItemHeight));
  return Math.min(itemsToShow, newsItems.length);
}

function updateVisibleNews() {
  if (isExpanded) {
    newsItems.forEach(item => {
      item.style.display = 'block';
    });
    loadMoreBtn.innerHTML = '<i class="fas fa-chevron-up"></i> Show Less';
  } else {
    newsItems.forEach((item, index) => {
      if (index < initialVisibleCount) {
        item.style.display = 'block';
      } else {
        item.style.display = 'none';
      }
    });
    loadMoreBtn.innerHTML = '<i class="fas fa-chevron-down"></i> Load More News';
  }
}
updateVisibleNews();
loadMoreBtn.addEventListener('click', () => {
  isExpanded = !isExpanded;
  updateVisibleNews();
  
  if (!isExpanded) {
    document.querySelector('.news-section').scrollIntoView({ 
      behavior: 'smooth',
      block: 'start'
    });
  }
});

window.addEventListener('resize', () => {
  if (!isExpanded) {
    const newCount = calculateInitialVisibleNews();
    newsItems.forEach((item, index) => {
      if (index < newCount) {
        item.style.display = 'block';
      } else {
        item.style.display = 'none';
      }
    });
  }
});