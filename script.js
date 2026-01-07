let cart = [];

// Відкриття модального вікна
function openModal(id, title, price, imgSrc) {
    // Блокуємо прокручування сторінки
    document.body.style.overflow = 'hidden';
    
    document.getElementById('modal-image').src = imgSrc;
    document.getElementById('modal-title').textContent = title;
    document.getElementById('modal-price').textContent = price;
    document.getElementById('product-modal').style.display = 'flex';
    document.getElementById('product-modal').dataset.id = id;
}

// Закриття модального вікна
function closeModal() {
    // Відновлюємо прокручування сторінки
    document.body.style.overflow = 'auto';
    
    document.getElementById('product-modal').style.display = 'none';
}


// Додавання товару у кошик
function addToCart() {
    const id = document.getElementById('product-modal').dataset.id;
    const title = document.getElementById('modal-title').textContent;
    const price = document.getElementById('modal-price').textContent;
    const imgSrc = document.getElementById('modal-image').src;
    
    const item = { id, title, price, imgSrc };
    cart.push(item);
    updateCartCount();
    closeModal();
}

// Оновлення кількості товарів у кошику
function updateCartCount() {
    document.getElementById('cart-count').textContent = cart.length;
}

// Відкриття кошика
function openCart() {
    const cartModal = document.getElementById('cart-modal');
    const cartItemsList = document.getElementById('cart-items');
    cartItemsList.innerHTML = '';
    
    cart.forEach((item, index) => {
        const li = document.createElement('li');
        li.innerHTML = `<img src="${item.imgSrc}" width="50"> ${item.title} - ${item.price} <button onclick="removeFromCart(${index})">❌</button>`;
        cartItemsList.appendChild(li);
    });
    
    cartModal.style.display = 'flex';
}

// Закриття кошика
function closeCart() {
    document.getElementById('cart-modal').style.display = 'none';
}

// Видалення товару з кошика
function removeFromCart(index) {
    cart.splice(index, 1);
    updateCartCount();
    openCart();
}

// Оформлення замовлення
function checkout() {
    alert('Дякуємо за покупку! Ваше замовлення прийняте.');
    cart = [];
    updateCartCount();
    closeCart();
}
// Функція для пошуку товарів
function searchProducts() {
    const searchQuery = document.getElementById('search-input').value.toLowerCase();
    const productCards = document.querySelectorAll('.product-card');

    productCards.forEach(card => {
        const title = card.querySelector('h3').textContent.toLowerCase();
        const description = card.querySelector('p').textContent.toLowerCase();

        // Якщо пошуковий запит є в назві чи описі товару, то показуємо його
        if (title.includes(searchQuery) || description.includes(searchQuery)) {
            card.style.display = 'block';
        } else {
            card.style.display = 'none';
        }
    });
}

var canvas = document.querySelector('#scene');
var ctx = canvas.getContext('2d');

canvas.width = window.innerWidth;
canvas.height = document.querySelector("footer").offsetHeight;

var particles = [];
var maxParticles = 100;

function Particle() {
    this.x = Math.random() * canvas.width;
    this.y = Math.random() * canvas.height;
    this.vx = (Math.random() - 0.5) * 2;
    this.vy = (Math.random() - 0.5) * 2;
    this.radius = Math.random() * 3 + 1;
    this.opacity = Math.random() * 0.5 + 0.3;
}

Particle.prototype.update = function () {
    this.x += this.vx;
    this.y += this.vy;

    if (this.x < 0 || this.x > canvas.width) this.vx *= -1;
    if (this.y < 0 || this.y > canvas.height) this.vy *= -1;
};

Particle.prototype.draw = function () {
    ctx.beginPath();
    ctx.arc(this.x, this.y, this.radius, 0, Math.PI * 2);
    ctx.fillStyle = `rgba(255, 255, 255, ${this.opacity})`;
    ctx.fill();
};

function init() {
    for (let i = 0; i < maxParticles; i++) {
        particles.push(new Particle());
    }
}

function animate() {
    ctx.clearRect(0, 0, canvas.width, canvas.height);
    particles.forEach(p => {
        p.update();
        p.draw();
    });
    requestAnimationFrame(animate);
}

init();
animate();
