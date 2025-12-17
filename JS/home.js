// Featured products data
const featuredProducts = [
    {
        id: 1,
        name: "Organic Honey",
        description: "Pure, natural honey collected from local beehives.",
        price: "$12.99",
        seller: "Ahmed's Apiary",
        emoji: "🍯"
    },
    {
        id: 2,
        name: "Embroidered Pillow",
        description: "Hand-embroidered cushion with traditional patterns.",
        price: "$24.99",
        seller: "Sara's Crafts",
        emoji: "🧵"
    },
    {
        id: 3,
        name: "Homemade Bread",
        description: "Freshly baked sourdough bread made with organic flour.",
        price: "$8.99",
        seller: "Baker's Corner",
        emoji: "🍞"
    },
    {
        id: 4,
        name: "Wooden Stool",
        description: "Handcrafted wooden stool from reclaimed wood.",
        price: "$45.99",
        seller: "Mohammed's Workshop",
        emoji: "🪑"
    }
];

// Display featured products
document.addEventListener('DOMContentLoaded', function() {
    const productsContainer = document.querySelector('.products');
    
    if (productsContainer) {
        featuredProducts.forEach(product => {
            const productCard = document.createElement('div');
            productCard.className = 'product-card';
            productCard.innerHTML = `
                <div class="product-img">
                    <span>${product.emoji}</span>
                </div>
                <div class="product-content">
                    <h3>${product.name}</h3>
                    <p>${product.description}</p>
                    <div class="product-price">${product.price}</div>
                    <div class="seller-info">
                        <div class="seller-avatar">${product.seller.charAt(0)}</div>
                        <span>${product.seller}</span>
                    </div>
                </div>
            `;
            productsContainer.appendChild(productCard);
        });
    }
});