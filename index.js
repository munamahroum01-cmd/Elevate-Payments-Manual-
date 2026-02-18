// Navigation Logic
let currentPage = 'page-1';

function showPage(pageId) {
    document.querySelectorAll('.page').forEach(page => {
        page.classList.remove('active');
    });
    document.getElementById(pageId).classList.add('active');
    currentPage = pageId;
}

function showSubPage(subPageId) {
    showPage(subPageId);
}

// Global click for Page 1
document.addEventListener('click', (e) => {
    // Check if we are on landing page
    if (currentPage === 'page-1') {
        showPage('page-2');
    }
});

// Shooting Stars Generation
function createStars() {
    const container = document.getElementById('stars-container');
    const starCount = 150; // Increased star count for better density on lighter bg

    for (let i = 0; i < starCount; i++) {
        const star = document.createElement('div');
        star.className = 'star';

        const size = Math.random() * 3 + 'px';
        star.style.width = size;
        star.style.height = size;

        star.style.top = Math.random() * 100 + '%';
        star.style.left = Math.random() * 100 + '%';
        star.style.opacity = Math.random() * 0.8;

        container.appendChild(star);
    }
}

function spawnShootingStar() {
    const container = document.getElementById('stars-container');
    if (!container) return;

    const star = document.createElement('div');
    star.className = 'shooting-star';

    star.style.top = Math.random() * 50 + '%'; // Spawn mostly in upper half
    star.style.left = Math.random() * 100 + '%';

    container.appendChild(star);

    setTimeout(() => {
        star.remove();
    }, 3000);
}

// Initialize
createStars();
setInterval(spawnShootingStar, 1500); // More frequent shooting stars
