// Navigation Logic
let currentPage = 'page-1';

function showPage(pageId, event) {
    if (event) event.stopPropagation(); // Prevent global click listener from firing
    document.querySelectorAll('.page').forEach(page => {
        page.classList.remove('active');
    });
    const targetPage = document.getElementById(pageId);
    if (targetPage) {
        targetPage.classList.add('active');
        window.scrollTo(0, 0);
        targetPage.scrollTop = 0;

        // Update curved lines if entering intervention page
        if (pageId === 'page-2') {
            setTimeout(updateMobileCurves, 50);
        }
    }
    currentPage = pageId;
}

function showSubPage(subPageId, event) {
    showPage(subPageId, event);
}

function updateMobileCurves() {
    if (window.innerWidth > 768) return;

    const page = document.getElementById('page-2');
    const svg = document.querySelector('.mobile-curves');
    const mainNode = document.querySelector('.main-node');
    const items = document.querySelectorAll('.headline-item');

    if (!page || !svg || !mainNode || items.length < 3) return;

    svg.style.height = page.scrollHeight + 'px';

    const pageRect = page.getBoundingClientRect();
    const scrollTop = page.scrollTop;

    const getCoords = (rect, pos) => {
        return {
            x: (rect.left + rect.width / 2) - pageRect.left,
            y: (pos === 'top' ? rect.top : rect.bottom) - pageRect.top + scrollTop
        };
    };

    const mainRect = mainNode.getBoundingClientRect();
    const item0Rect = items[0].getBoundingClientRect();
    const item1Rect = items[1].getBoundingClientRect();
    const item2Rect = items[2].getBoundingClientRect();

    const drawCurve = (id, start, end) => {
        const path = document.getElementById(id);
        if (path) {
            // Control point: midway vertically, but halfway horizontally between start and end
            const cpX = (start.x + end.x) / 2;
            const cpY = (start.y + end.y) / 2;
            // For a graceful curve, we can shift cpX slightly or just use Quadratic Bezier
            // Q cpX cpY endX endY
            path.setAttribute('d', `M ${start.x} ${start.y} Q ${cpX} ${cpY} ${end.x} ${end.y}`);
        }
    };

    // Main Node (bottom) -> Item 1 (top)
    drawCurve('curve1', getCoords(mainRect, 'bottom'), getCoords(item0Rect, 'top'));

    // Item 1 (bottom) -> Item 2 (top)
    drawCurve('curve2', getCoords(item0Rect, 'bottom'), getCoords(item1Rect, 'top'));

    // Item 2 (bottom) -> Item 3 (top)
    drawCurve('curve3', getCoords(item1Rect, 'bottom'), getCoords(item2Rect, 'top'));
}

// Ensure updateMobileCurves is called on load and interaction
window.addEventListener('load', updateMobileCurves);
document.addEventListener('click', () => {
    if (currentPage === 'page-2') setTimeout(updateMobileCurves, 50);
});

window.addEventListener('resize', () => {
    updateMobileCurves();
});

// Global click for Page 1
document.addEventListener('click', (e) => {
    if (currentPage === 'page-1') {
        showPage('page-2');
    }
});

// Touch Swipe Logic
let touchStartX = 0;
let touchEndX = 0;
let touchStartY = 0;
let touchEndY = 0;

document.addEventListener('touchstart', (e) => {
    touchStartX = e.changedTouches[0].screenX;
    touchStartY = e.changedTouches[0].screenY;
}, false);

document.addEventListener('touchend', (e) => {
    touchEndX = e.changedTouches[0].screenX;
    touchEndY = e.changedTouches[0].screenY;
    handleSwipe();
}, false);

function handleSwipe() {
    const diffX = touchEndX - touchStartX;
    const diffY = touchEndY - touchStartY;

    if (Math.abs(diffX) > Math.abs(diffY) && Math.abs(diffX) > 50) {
        if (diffX < 0) {
            if (currentPage === 'page-1') {
                showPage('page-2');
            }
        }
    }
}

// Shooting Stars Generation
function createStars() {
    const container = document.getElementById('stars-container');
    if (!container) return;

    const starCount = window.innerWidth < 768 ? 80 : 150;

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

    star.style.top = Math.random() * 50 + '%';
    star.style.left = Math.random() * 100 + '%';

    container.appendChild(star);

    setTimeout(() => {
        star.remove();
    }, 3000);
}

// Initialize
createStars();
updateMobileCurves();
setInterval(spawnShootingStar, 2000);
