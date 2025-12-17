// Sample products data
const products = [
    {
        id: 1,
        name: "Organic Honey",
        description: "Pure, natural honey collected from local beehives. Rich in flavor and nutrients.",
        price: "$12.99",
        category: "food",
        seller: "Ahmed's Apiary",
        rating: 4.8,
        emoji: "🍯",
        dateAdded: "2023-10-15"
    },
    {
        id: 2,
        name: "Embroidered Pillow",
        description: "Hand-embroidered cushion with traditional patterns. Perfect for home decor.",
        price: "$24.99",
        category: "home",
        seller: "Sara's Crafts",
        rating: 4.9,
        emoji: "🧵",
        dateAdded: "2023-10-12"
    },
    {
        id: 3,
        name: "Homemade Bread",
        description: "Freshly baked sourdough bread made with organic flour. Baked daily.",
        price: "$8.99",
        category: "food",
        seller: "Baker's Corner",
        rating: 4.7,
        emoji: "🍞",
        dateAdded: "2023-10-18"
    },
    {
        id: 4,
        name: "Wooden Stool",
        description: "Handcrafted wooden stool from reclaimed wood. Sturdy and eco-friendly.",
        price: "$45.99",
        category: "home",
        seller: "Mohammed's Workshop",
        rating: 4.6,
        emoji: "🪑",
        dateAdded: "2023-10-10"
    },
    {
        id: 5,
        name: "Handmade Soap Set",
        description: "Natural soap bars with essential oils. Gentle on skin and environmentally friendly.",
        price: "$18.99",
        category: "home",
        seller: "Natural Essence",
        rating: 4.8,
        emoji: "🧼",
        dateAdded: "2023-10-14"
    },
    {
        id: 6,
        name: "Traditional Pottery",
        description: "Beautiful hand-thrown pottery with traditional designs. Each piece is unique.",
        price: "$35.99",
        category: "heritage",
        seller: "Clay Masters",
        rating: 4.9,
        emoji: "🏺",
        dateAdded: "2023-10-08"
    },
    {
        id: 7,
        name: "Handcrafted Knife",
        description: "Sharp, durable kitchen knife with handmade wooden handle. Perfect for cooking.",
        price: "$32.99",
        category: "tools",
        seller: "Blade Artisans",
        rating: 4.7,
        emoji: "🔪",
        dateAdded: "2023-10-16"
    },
    {
        id: 8,
        name: "Herbal Tea Collection",
        description: "Assortment of organic herbal teas with healing properties. Soothing and aromatic.",
        price: "$15.99",
        category: "food",
        seller: "Tea Garden",
        rating: 4.8,
        emoji: "🍵",
        dateAdded: "2023-10-11"
    }
];

let displayedProducts = 6;
const productsPerLoad = 4;

// Display products
function displayProducts(productsToShow) {
    const productsGrid = document.getElementById('productsGrid');
    const productsCount = document.getElementById('productsCount');
    
    productsGrid.innerHTML = '';
    
    productsToShow.forEach(product => {
        const productCard = document.createElement('div');
        productCard.className = 'product-card';
        productCard.innerHTML = `
            <div class="product-image">
                <span>${product.emoji}</span>
            </div>
            <div class="product-details">
                <h3 class="product-title">${product.name}</h3>
                <p class="product-description">${product.description}</p>
                <div class="product-price">${product.price}</div>
                <div class="product-meta">
                    <div class="seller-info">
                        <div class="seller-avatar">${product.seller.charAt(0)}</div>
                        <span>${product.seller}</span>
                    </div>
                    <div class="product-rating">
                        <span>⭐</span>
                        <span>${product.rating}</span>
                    </div>
                </div>
            </div>
        `;
        productsGrid.appendChild(productCard);
    });
    
    productsCount.textContent = productsToShow.length;
}

// Filter products
function filterProducts() {
    const categoryFilter = document.getElementById('categoryFilter').value;
    const priceFilter = document.getElementById('priceFilter').value;
    const searchInput = document.getElementById('searchInput').value.toLowerCase();
    const sortBy = document.getElementById('sortBy').value;
    
    let filteredProducts = products.filter(product => {
        // Category filter
        if (categoryFilter && product.category !== categoryFilter) {
            return false;
        }
        
        // Search filter
        if (searchInput && !product.name.toLowerCase().includes(searchInput) && 
            !product.description.toLowerCase().includes(searchInput)) {
            return false;
        }
        
        // Price filter
        if (priceFilter) {
            const price = parseFloat(product.price.replace('$', ''));
            if (priceFilter === '0-25' && (price < 0 || price > 25)) return false;
            if (priceFilter === '25-50' && (price < 25 || price > 50)) return false;
            if (priceFilter === '50-100' && (price < 50 || price > 100)) return false;
            if (priceFilter === '100+' && price < 100) return false;
        }
        
        return true;
    });
    
    // Sort products
    filteredProducts.sort((a, b) => {
        if (sortBy === 'price-low') {
            return parseFloat(a.price.replace('$', '')) - parseFloat(b.price.replace('$', ''));
        } else if (sortBy === 'price-high') {
            return parseFloat(b.price.replace('$', '')) - parseFloat(a.price.replace('$', ''));
        } else if (sortBy === 'rating') {
            return b.rating - a.rating;
        } else { // newest first
            return new Date(b.dateAdded) - new Date(a.dateAdded);
        }
    });
    
    return filteredProducts;
}

// Initialize page
document.addEventListener('DOMContentLoaded', function() {
    // Display initial products
    const initialProducts = products.slice(0, displayedProducts);
    displayProducts(initialProducts);
    
    // Add event listeners for filters
    document.getElementById('categoryFilter').addEventListener('change', function() {
        const filteredProducts = filterProducts();
        displayProducts(filteredProducts.slice(0, displayedProducts));
    });
    
    document.getElementById('priceFilter').addEventListener('change', function() {
        const filteredProducts = filterProducts();
        displayProducts(filteredProducts.slice(0, displayedProducts));
    });
    
    document.getElementById('sortBy').addEventListener('change', function() {
        const filteredProducts = filterProducts();
        displayProducts(filteredProducts.slice(0, displayedProducts));
    });
    
    document.getElementById('searchInput').addEventListener('input', function() {
        const filteredProducts = filterProducts();
        displayProducts(filteredProducts.slice(0, displayedProducts));
    });
    
    // Load more products
    document.getElementById('loadMore').addEventListener('click', function() {
        displayedProducts += productsPerLoad;
        const filteredProducts = filterProducts();
        displayProducts(filteredProducts.slice(0, displayedProducts));
        
        // Hide load more button if all products are displayed
        if (displayedProducts >= filteredProducts.length) {
            this.style.display = 'none';
        }
    });
});