// Product Data
const products = [
    {
        id: 1,
        name: "Batom Matte Luxury Nude",
        price: 89.90,
        category: "makeup",
        image: "lipstick.png",
        description: "Um batom matte de alta cobertura com acabamento aveludado. Sua fórmula hidratante garante conforto o dia todo sem ressecar os lábios. O tom nude perfeito para qualquer ocasião."
    },
    {
        id: 2,
        name: "Brincos Argola Ouro 18k",
        price: 299.90,
        category: "accessories",
        image: "earrings.png",
        description: "Argolas clássicas banhadas a ouro 18k com design atemporal. Leves e elegantes, são o complemento ideal para looks sofisticados e modernos."
    },
    {
        id: 3,
        name: "Paleta Sombras Lumière",
        price: 159.90,
        category: "makeup",
        image: "palette.png",
        description: "Paleta com 12 cores intensas e pigmentadas. Tons terrosos e cintilantes que permitem criar desde looks naturais até produções glamourosas."
    },
    {
        id: 4,
        name: "Colar Minimalista Gold",
        price: 189.90,
        category: "accessories",
        image: "earrings.png",
        description: "Colar delicado com corrente fina e pingente sutil. Banhado a ouro, é a peça chave para um visual clean e elegante. (Imagem ilustrativa)"
    },
    {
        id: 5,
        name: "Gloss Labial Crystal",
        price: 69.90,
        category: "makeup",
        image: "lipstick.png",
        description: "Brilho intenso com efeito espelhado. Pode ser usado sozinho ou por cima do batom. Não fica pegajoso e hidrata os lábios. (Imagem ilustrativa)"
    },
    {
        id: 6,
        name: "Kit Pinceis Profissionais",
        price: 129.90,
        category: "makeup",
        image: "palette.png",
        description: "Conjunto completo com 5 pincéis essenciais para uma maquiagem perfeita. Cerdas macias e sintéticas que não absorvem produto. (Imagem ilustrativa)"
    }
];

// Cart State
let cart = [];

// DOM Elements
const productsGrid = document.getElementById('products-grid');
const cartBtn = document.getElementById('cart-btn');
const closeCartBtn = document.getElementById('close-cart');
const cartSidebar = document.getElementById('cart-sidebar');
const cartOverlay = document.getElementById('cart-overlay');
const cartItemsContainer = document.getElementById('cart-items');
const cartTotalElement = document.getElementById('cart-total-price');
const cartCountElement = document.querySelector('.cart-count');
const searchInput = document.getElementById('search-input');
const categoryCards = document.querySelectorAll('.category-card');

// Modal Elements
const productModal = document.getElementById('product-modal');
const modalClose = document.getElementById('modal-close');
const modalImg = document.getElementById('modal-img-main');
const modalTitle = document.getElementById('modal-title');
const modalCategory = document.getElementById('modal-category');
const modalPrice = document.getElementById('modal-price');
const modalDesc = document.getElementById('modal-description');
const modalAddBtn = document.getElementById('modal-add-cart');

// Initialize
document.addEventListener('DOMContentLoaded', () => {
    if (productsGrid) {
        displayProducts(products); // Show all products initially
    }
    updateCartUI();
});

// Display Products Function
function displayProducts(productsToShow) {
    if (!productsGrid) return; // Guard clause
    productsGrid.innerHTML = '';

    if (productsToShow.length === 0) {
        productsGrid.innerHTML = '<p style="grid-column: 1/-1; text-align: center;">Nenhum produto encontrado.</p>';
        return;
    }

    productsToShow.forEach(product => {
        const productCard = document.createElement('div');
        productCard.classList.add('product-card');
        productCard.onclick = (e) => {
            // Check if clicked element is NOT the add to cart button to open modal
            if (!e.target.classList.contains('btn-add-cart')) {
                openModal(product);
            }
        };

        productCard.innerHTML = `
            <img src="${product.image}" alt="${product.name}" class="product-img">
            <div class="product-info">
                <span class="product-category">${product.category === 'makeup' ? 'Maquiagem' : 'Acessórios'}</span>
                <h4 class="product-name">${product.name}</h4>
                <span class="product-price">R$ ${product.price.toFixed(2).replace('.', ',')}</span>
                <button class="btn-add-cart" onclick="event.stopPropagation(); addToCart(${product.id})">Adicionar à Sacola</button>
            </div>
        `;
        productsGrid.appendChild(productCard);
    });
}

// Modal Logic
function openModal(product) {
    modalImg.src = product.image;
    modalTitle.textContent = product.name;
    modalCategory.textContent = product.category === 'makeup' ? 'Maquiagem' : 'Acessórios';
    modalPrice.textContent = `R$ ${product.price.toFixed(2).replace('.', ',')}`;
    modalDesc.textContent = product.description;

    // Set onclick for the modal add button
    modalAddBtn.onclick = () => {
        addToCart(product.id);
        closeModal();
    };

    productModal.classList.add('open');
    document.body.style.overflow = 'hidden'; // Prevent background scrolling
}

function closeModal() {
    productModal.classList.remove('open');
    document.body.style.overflow = '';
}

modalClose.onclick = closeModal;
productModal.onclick = (e) => {
    if (e.target === productModal) closeModal();
};

// Add to Cart Function
window.addToCart = function (productId) {
    const product = products.find(p => p.id === productId);

    // Check if item already in cart
    const existingItem = cart.find(item => item.id === productId);

    if (existingItem) {
        existingItem.quantity += 1;
    } else {
        cart.push({
            ...product,
            quantity: 1
        });
    }

    updateCartUI();
    openCart();
};

// Remove from Cart Function
window.removeFromCart = function (productId) {
    cart = cart.filter(item => item.id !== productId);
    updateCartUI();
};

// Update Cart UI
function updateCartUI() {
    // Update Count
    const totalItems = cart.reduce((total, item) => total + item.quantity, 0);
    cartCountElement.textContent = totalItems;

    // Update Total Price
    const totalPrice = cart.reduce((total, item) => total + (item.price * item.quantity), 0);
    cartTotalElement.textContent = `R$ ${totalPrice.toFixed(2).replace('.', ',')}`;

    // Render Items
    cartItemsContainer.innerHTML = '';

    if (cart.length === 0) {
        cartItemsContainer.innerHTML = '<div class="empty-cart-msg">Sua sacola está vazia.</div>';
    } else {
        cart.forEach(item => {
            const cartItem = document.createElement('div');
            cartItem.classList.add('cart-item');
            cartItem.innerHTML = `
                <img src="${item.image}" alt="${item.name}">
                <div class="cart-item-details">
                    <span class="cart-item-name">${item.name}</span>
                    <span class="cart-item-price">${item.quantity}x R$ ${item.price.toFixed(2).replace('.', ',')}</span>
                    <button class="cart-item-remove" onclick="removeFromCart(${item.id})">Remover</button>
                </div>
            `;
            cartItemsContainer.appendChild(cartItem);
        });
    }
}

// Cart Sidebar Logic
function openCart() {
    cartSidebar.classList.add('open');
    cartOverlay.classList.add('open');
}

function closeCart() {
    cartSidebar.classList.remove('open');
    cartOverlay.classList.remove('open');
}

cartBtn.addEventListener('click', openCart);
closeCartBtn.addEventListener('click', closeCart);
cartOverlay.addEventListener('click', closeCart);

// Search Functionality
searchInput.addEventListener('input', (e) => {
    const term = e.target.value.toLowerCase();
    const filteredProducts = products.filter(product =>
        product.name.toLowerCase().includes(term) ||
        product.category.toLowerCase().includes(term)
    );
    displayProducts(filteredProducts);
});

// Mobile Menu Logic
const mobileMenuBtn = document.getElementById('mobile-menu-btn');
const navMenu = document.querySelector('.nav-menu');
const headerContainer = document.querySelector('.header-container');
const searchBtn = document.querySelector('.search-btn');

if (mobileMenuBtn) {
    mobileMenuBtn.addEventListener('click', () => {
        navMenu.classList.toggle('open');

        // Change icon
        const icon = mobileMenuBtn.querySelector('i');
        if (navMenu.classList.contains('open')) {
            icon.classList.remove('fa-bars');
            icon.classList.add('fa-xmark');
        } else {
            icon.classList.remove('fa-xmark');
            icon.classList.add('fa-bars');
        }
    });
}

// Mobile Menu Categories Toggle
document.addEventListener('DOMContentLoaded', () => {
    const catMenuToggle = document.getElementById('cat-menu-toggle');

    if (catMenuToggle) {
        catMenuToggle.addEventListener('click', (e) => {
            e.preventDefault();
            e.stopPropagation(); // Prevent bubbling just in case

            // Find parent and submenu relative to the toggle button
            const catItem = catMenuToggle.closest('.has-submenu');
            const submenu = catItem ? catItem.querySelector('.submenu') : null;

            if (catItem && submenu) {
                catItem.classList.toggle('open');
                submenu.classList.toggle('open');
            }
        });
    }
});

// Mobile Search Toggle
if (searchBtn && window.innerWidth <= 768) {
    searchBtn.addEventListener('click', (e) => {
        // Prevent default only if we are just toggling visibility
        // If input is visible and has value, maybe we want to submit?
        // For now, the 'input' event handles search, so we just toggle visibility.

        if (window.innerWidth <= 768) { // Explicit check again
            const isInputHidden = window.getComputedStyle(searchInput).display === 'none';

            // If we are expanding
            if (!headerContainer.classList.contains('search-active')) {
                headerContainer.classList.add('search-active');
                searchInput.focus();
            } else {
                // If we are collapsing / or submitting
                // If input is empty, just collapse
                if (searchInput.value.trim() === '') {
                    headerContainer.classList.remove('search-active');
                } else {
                    // If has text, maybe keep open or collapse? Let's just toggle for now to allow closing.
                    // Or user can click outside?
                    // Let's make the button a toggle.
                    headerContainer.classList.remove('search-active');
                }
            }
        }
    });
}

// Close mobile menu when clicking a link
document.querySelectorAll('.nav-menu a').forEach(link => {
    link.addEventListener('click', () => {
        navMenu.classList.remove('open');
        const icon = mobileMenuBtn.querySelector('i');
        if (icon) {
            icon.classList.remove('fa-xmark');
            icon.classList.add('fa-bars');
        }
    });
});

// Category Filter Logic
function handleCategoryFilter(category, activeElement) {
    // Update active class
    document.querySelectorAll('.cat-link, .category-card').forEach(el => el.classList.remove('active'));
    if (activeElement) activeElement.classList.add('active');

    // Filter products
    if (category === 'all' || category === 'best-sellers') { // Show all for best-sellers for now
        displayProducts(products);
    } else if (category === 'skincare' || category === 'kits') {
        // Since we don't have these products yet, show empty or all
        productsGrid.innerHTML = '<p style="grid-column: 1/-1; text-align: center;">Nenhum produto nesta categoria ainda.</p>';
    } else {
        const filteredProducts = products.filter(product => product.category === category);
        displayProducts(filteredProducts);
    }
}

// Attach listeners to new bar links
document.querySelectorAll('.cat-link').forEach(link => {
    link.addEventListener('click', (e) => {
        e.preventDefault();
        const category = link.getAttribute('data-category');
        handleCategoryFilter(category, link);

        // Scroll to products section
        const productsSection = document.getElementById('products');
        if (productsSection) {
            productsSection.scrollIntoView({ behavior: 'smooth' });
        }

        // Close mobile menu if open
        const navMenu = document.querySelector('.nav-menu');
        const mobileMenuBtn = document.getElementById('mobile-menu-btn');
        if (navMenu.classList.contains('open')) {
            navMenu.classList.remove('open');
            // Reset hamburger icon
            if (mobileMenuBtn) {
                const icon = mobileMenuBtn.querySelector('i');
                if (icon) {
                    icon.classList.remove('fa-xmark');
                    icon.classList.add('fa-bars');
                }
            }
        }
    });
});

// Update existing category cards listeners
categoryCards.forEach(card => {
    card.addEventListener('click', () => {
        const category = card.getAttribute('data-category');
        // Find corresponding link in bar to set active
        const correspondingLink = document.querySelector(`.cat-link[data-category="${category}"]`);
        handleCategoryFilter(category, correspondingLink);

        // Scroll to products
        document.getElementById('products').scrollIntoView();
    });
});
