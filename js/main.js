const productImages = [
    'assets/products/Free Foulard Mockup Collection Scene 1.webp',
    'assets/products/Free Foullnn╠âlknard Mockup Collection Scene 1.webp',
    'assets/products/Free Fouxxxxxlard Mockup Collection Scene 1.webp',
    'assets/products/Free Fzzzzoulard Mockup Collection Scene 1.webp',
    'assets/products/cojin-sobre-sofass.webp',
    'assets/products/cojin-sobre-sofrrrra.webp',
    'assets/products/cojin-sobre-sofssa.webp',
    'assets/products/cojinsss-sobre-sofa.webp'
];

async function loadComponent(elementId, filePath) {
    try {
        const response = await fetch(filePath);
        const html = await response.text();
        document.getElementById(elementId).innerHTML = html;
    } catch (error) {
        console.error(`Error loading ${filePath}:`, error);
    }
}

function createProductCard(imagePath) {
    return `
        <div class="product-card">
            <div class="product-image" style="background-image: url('${imagePath}');"></div>
            <div class="product-info">
                <h4>ITEM</h4>
                <p class="product-description">Lorem ipsum dolor sit amet consectetur adipiscing elit sed do eiusmod tempor incididunt ut labore et dolore magna aliqua</p>
                <div class="product-tags">
                    <span class="tag">Tag 1</span>
                    <span class="tag">Tag 2</span>
                    <span class="tag">Tag 3</span>
                </div>
                <div class="product-actions">
                    <button class="btn-like">
                        <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
                            <path d="M20.84 4.61a5.5 5.5 0 0 0-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 0 0-7.78 7.78l1.06 1.06L12 21.23l7.78-7.78 1.06-1.06a5.5 5.5 0 0 0 0-7.78z"></path>
                        </svg>
                        Like
                    </button>
                    <button class="btn-add">+</button>
                </div>
            </div>
        </div>
    `;
}

function loadProducts() {
    const productsGrid = document.querySelector('.products-grid');
    if (productsGrid) {
        productsGrid.innerHTML = productImages.map(img => createProductCard(img)).join('');
    }
}

document.addEventListener('DOMContentLoaded', async () => {
    await loadComponent('navbar', 'components/navbar.html');
    await loadComponent('hero', 'sections/hero/hero.html');
    await loadComponent('categories', 'sections/carousel/categories.html');
    
    const productsSection = document.getElementById('products');
    if (productsSection) {
        productsSection.innerHTML = `
            <section class="products">
                <div class="products-grid"></div>
                <div class="products-footer">
                    <button class="btn-secondary">Ver más</button>
                </div>
            </section>
        `;
        loadProducts();
    }
    
    await loadComponent('footer', 'components/footer.html');
    
    initializeSlider();
    initializeProductActions();
});

function initializeSlider() {
    const leftArrow = document.querySelector('.slider-arrow-left');
    const rightArrow = document.querySelector('.slider-arrow-right');
    
    if (leftArrow && rightArrow) {
        leftArrow.addEventListener('click', () => {
            console.log('Previous slide');
        });
        
        rightArrow.addEventListener('click', () => {
            console.log('Next slide');
        });
    }
}

function initializeProductActions() {
    document.addEventListener('click', (e) => {
        if (e.target.closest('.btn-like')) {
            const btn = e.target.closest('.btn-like');
            btn.classList.toggle('active');
        }
        
        if (e.target.closest('.btn-add')) {
            console.log('Add to cart');
        }
    });
}
