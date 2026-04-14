const products = [
    { 
        id: 1, 
        name: "AVON ultra colour the perfect wear", 
        category: "eyes", 
        price: 870, 
        image: "images/avon_shadow.jpg",
        link: "item.html"
    },
    { 
        id: 2, 
        name: "BEAUTY BOMB laser blade", 
        category: "eyes", 
        price: 450, 
        image: "images/beauty.bomb_pencil.jpg",
        link: "item2.html"
    },
    { 
        id: 3, 
        name: "KIKO MILANO volume mascara", 
        category: "eyes", 
        price: 1290, 
        image: "images/kiko_mascara.jpg",
        link: "item3.html"
    },
   
];

let cart = []; 

const saveCartToLocalStorage = () => {
    localStorage.setItem("cart", JSON.stringify(cart));
};

const loadCartFromLocalStorage = () => {
    const savedCart = localStorage.getItem("cart");
    if (savedCart) {
        cart = JSON.parse(savedCart);
        renderCart();
    }
};

const catalogGrid = document.querySelector('.catalog_grid');
const cartItemsEl = document.getElementById('cart-items');
const cartTotalEl = document.getElementById('cart-total');
const clearCartBtn = document.getElementById('clear-cart-btn');
const checkoutBtn = document.getElementById('checkout-btn');

const renderProducts = (category = 'all') => {
    if (!catalogGrid) return;
    
    const filteredProducts = category === 'all' 
        ? products 
        : products.filter(product => product.category === category);
    
    catalogGrid.innerHTML = filteredProducts.map(product => `
        <div class="product_card" data-category="${product.category}">
            <img src="${product.image}" alt="${product.name}" width="200">
            <h3>${product.name}</h3>
            <div class="category">${getCategoryName(product.category)}</div>
            <div class="price">${product.price.toLocaleString()} ₽</div>
            <button class="add-to-cart-btn" data-id="${product.id}">Добавить в корзину</button>
            <p><a href="${product.link}">Подробнее</a></p>
        </div>
    `).join('');
    
    document.querySelectorAll('.add-to-cart-btn').forEach(btn => {
        btn.addEventListener('click', (e) => {
            const productId = parseInt(btn.dataset.id);
            addToCart(productId);
        });
    });
};

const getCategoryName = (category) => {
    const categories = {
        eyes: 'Для глаз',
        lips: 'Для губ',
    };
    return categories[category] || category;
};

const addToCart = (productId) => {
    const product = products.find(p => p.id === productId);
    if (product) {
        cart.push(product);
        renderCart();
        saveCartToLocalStorage();
        showNotification(`${product.name} добавлен в корзину`);
    }
};

const removeFromCart = (index) => {
    const removedItem = cart[index];
    cart.splice(index, 1);
    renderCart();
    saveCartToLocalStorage();
    showNotification(`${removedItem.name} удалён из корзины`);
};

const calculateTotal = () => {
    return cart.reduce((total, item) => total + item.price, 0);
};

const renderCart = () => {
    if (!cartItemsEl) return;
    
    if (cart.length === 0) {
        cartItemsEl.innerHTML = '<p class="empty-cart-message"> Корзина пуста</p>';
        if (cartTotalEl) cartTotalEl.textContent = 'Итого: 0 ₽';
        return;
    }
    
    cartItemsEl.innerHTML = cart.map((item, index) => `
        <div class="cart-item">
            <div class="cart-item-info">
                <div class="cart-item-title">${item.name}</div>
                <div class="cart-item-price">${item.price.toLocaleString()} ₽</div>
            </div>
            <button class="remove-item-btn" data-index="${index}"> Удалить</button>
        </div>
    `).join('');
    
    const total = calculateTotal();
    if (cartTotalEl) cartTotalEl.textContent = `Итого: ${total.toLocaleString()} ₽`;
    
    document.querySelectorAll('.remove-item-btn').forEach(btn => {
        btn.addEventListener('click', (e) => {
            const index = parseInt(btn.dataset.index);
            removeFromCart(index);
        });
    });
};

const clearCart = () => {
    if (cart.length === 0) {
        alert('Корзина уже пуста.');
        return;
    }
    cart = [];
    renderCart();
    saveCartToLocalStorage();
    showNotification('Корзина очищена');
};

const checkout = () => {
    if (cart.length === 0) {
        alert('Корзина пуста. Добавьте товары перед оплатой.');
    } else {
        const total = calculateTotal();
        alert(`Покупка прошла успешно!\nСписано: ${total.toLocaleString()} ₽\nСпасибо за покупку!`);
        cart = [];
        renderCart();
        saveCartToLocalStorage();
    }
};

const showNotification = (message) => {
    console.log(message);
};

const setupFilter = () => {
    const filterBtns = document.querySelectorAll('.filter-btn');
    if (!filterBtns.length) return;
    
    filterBtns.forEach(btn => {
        btn.addEventListener('click', () => {
            filterBtns.forEach(b => b.classList.remove('active'));
            btn.classList.add('active');
            
            const category = btn.dataset.category;
            renderProducts(category);
        });
    });
};

const init = () => {
    loadCartFromLocalStorage();
    renderProducts('all');
    setupFilter();
    
    if (clearCartBtn) clearCartBtn.addEventListener('click', clearCart);
    if (checkoutBtn) checkoutBtn.addEventListener('click', checkout);
};

document.addEventListener('DOMContentLoaded', init);