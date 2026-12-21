
const products = [
    {id: 1, name: "Qizil olma", category: "Mevalar", price: 18000, emoji: "🍎"},
    {id: 2, name: "Banan", category: "Mevalar", price: 22000, emoji: "🍌"},
    {id: 3, name: "Uzum", category: "Mevalar", price: 25000, emoji: "🍇"},
    {id: 4, name: "Apelsin", category: "Mevalar", price: 20000, emoji: "🍊"},
    {id: 5, name: "Sabzi", category: "Sabzavotlar", price: 8000, emoji: "🥕"},
    {id: 6, name: "Pomidor", category: "Sabzavotlar", price: 12000, emoji: "🍅"},
    {id: 7, name: "Kartoshka", category: "Sabzavotlar", price: 7000, emoji: "🥔"},
    {id: 8, name: "Bodring", category: "Sabzavotlar", price: 10000, emoji: "🥒"},
    {id: 9, name: "Sut", category: "Sut mahsulotlari", price: 12000, emoji: "🥛"},
    {id: 10, name: "Pishloq", category: "Sut mahsulotlari", price: 35000, emoji: "🧀"},
    {id: 11, name: "Yogurt", category: "Sut mahsulotlari", price: 9000, emoji: "🥣"},
    {id: 12, name: "Muzqaymoq", category: "Sut mahsulotlari", price: 15000, emoji: "🍦"},
    {id: 13, name: "Cola", category: "Ichimliklar", price: 14000, emoji: "🥤"},
    {id: 14, name: "Sharbat", category: "Ichimliklar", price: 16000, emoji: "🧃"},
    {id: 15, name: "Suv", category: "Ichimliklar", price: 4000, emoji: "💧"},
    {id: 16, name: "Choy", category: "Ichimliklar", price: 18000, emoji: "🍵"},
    {id: 17, name: "Shokolad", category: "Shirinliklar", price: 12000, emoji: "🍫"},
    {id: 18, name: "Tort", category: "Shirinliklar", price: 55000, emoji: "🎂"},
    {id: 19, name: "Konfet", category: "Shirinliklar", price: 30000, emoji: "🍬"},
    {id: 20, name: "Pechenye", category: "Shirinliklar", price: 14000, emoji: "🍪"}
];

let cart = [];
let currentCategory = "Barchasi";
let currentSearch = "";

const formatPrice = price =>
    price.toLocaleString("uz-UZ") + " so'm";

// MAHSULOTLARNI KO'RSATISH
function displayProducts(list) {
    const container = document.getElementById("products");

    if (list.length === 0) {
        container.innerHTML = '<div class="empty">😕 Mahsulot topilmadi!</div>';
        return;
    }

    container.innerHTML = list.map(product => `
        <div class="product-card">
            <div class="product-image">${product.emoji}</div>
            <h3>${product.name}</h3>
            <p class="product-category">${product.category}</p>
            <div class="product-bottom">
                <span class="price">${formatPrice(product.price)}</span>
                <button class="add-btn" onclick="addToCart(${product.id})">
                    + Savatga
                </button>
            </div>
        </div>
    `).join("");
}

// KATEGORIYA BO'YICHA SARALASH
function filterCategory(category, button) {
    currentCategory = category;

    document.querySelectorAll(".categories button").forEach(btn => {
        btn.classList.remove("active");
    });

    button.classList.add("active");
    updateProducts();
}

// QIDIRUV
function searchProducts() {
    currentSearch = document.getElementById("searchInput").value
        .trim().toLowerCase();

    updateProducts();
}

document.getElementById("searchInput").addEventListener("input", searchProducts);

// MAHSULOTLARNI YANGILASH
function updateProducts() {
    let filtered = products.filter(product => {
        const categoryMatch =
            currentCategory === "Barchasi" ||
            product.category === currentCategory;

        const searchMatch =
            product.name.toLowerCase().includes(currentSearch);

        return categoryMatch && searchMatch;
    });

    displayProducts(filtered);
}

// NARX BO'YICHA SARALASH
function sortProducts() {
    const sort = document.getElementById("sortSelect").value;

    let filtered = products.filter(product => {
        return (currentCategory === "Barchasi" ||
                product.category === currentCategory) &&
               product.name.toLowerCase().includes(currentSearch);
    });

    if (sort === "cheap") {
        filtered.sort((a, b) => a.price - b.price);
    }

    if (sort === "expensive") {
        filtered.sort((a, b) => b.price - a.price);
    }

    displayProducts(filtered);
}

// SAVATGA QO'SHISH
function addToCart(id) {
    const product = products.find(p => p.id === id);
    const existing = cart.find(item => item.id === id);

    if (existing) {
        existing.quantity++;
    } else {
        cart.push({...product, quantity: 1});
    }

    updateCart();
}

// MIQDORNI O'ZGARTIRISH
function changeQuantity(id, amount) {
    const item = cart.find(p => p.id === id);

    if (!item) return;

    item.quantity += amount;

    if (item.quantity <= 0) {
        cart = cart.filter(p => p.id !== id);
    }

    updateCart();
}

// SAVATNI YANGILASH
function updateCart() {
    const cartItems = document.getElementById("cartItems");
    const cartCount = document.getElementById("cartCount");
    const totalPrice = document.getElementById("totalPrice");

    let count = cart.reduce((sum, item) => sum + item.quantity, 0);

    let total = cart.reduce(
        (sum, item) => sum + item.price * item.quantity, 0
    );

    cartCount.textContent = count;
    totalPrice.textContent = formatPrice(total);

    if (cart.length === 0) {
        cartItems.textContent = "Savatingiz hozircha bo'sh.";
        return;
    }

    cartItems.innerHTML = cart.map(item => `
        <div class="cart-item">
            <span class="emoji">${item.emoji}</span>

            <div class="cart-item-info">
                <strong>${item.name}</strong>
                <p>${formatPrice(item.price * item.quantity)}</p>
            </div>

            <div class="quantity">
                <button onclick="changeQuantity(${item.id}, -1)">−</button>
                <span>${item.quantity}</span>
                <button onclick="changeQuantity(${item.id}, 1)">+</button>
            </div>
        </div>
    `).join("");
}

// SAVATNI OCHISH VA YOPISH
function toggleCart() {
    document.getElementById("cartPanel").classList.toggle("open");
    document.getElementById("cartOverlay").classList.toggle("show");
}

// BUYURTMA OYNASI
function checkout() {
    if (cart.length === 0) {
        alert("Avval savatga mahsulot qo'shing!");
        return;
    }

    document.getElementById("orderModal").classList.add("show");
}

function closeModal() {
    document.getElementById("orderModal").classList.remove("show");
}

// BUYURTMANI TASDIQLASH
document.getElementById("orderForm").addEventListener("submit", function(event) {
    event.preventDefault();

    if (cart.length === 0) {
        alert("Savatingiz bo'sh!");
        closeModal();
        return;
    }

    const name = document.getElementById("customerName").value.trim();
    const phone = document.getElementById("customerPhone").value.trim();
    const address = document.getElementById("customerAddress").value.trim();

    if (!name || !phone || !address) {
        alert("Barcha maydonlarni to'ldiring!");
        return;
    }

    const total = cart.reduce(
        (sum, item) => sum + item.price * item.quantity, 0
    );

    alert(
        "Rahmat, " + name + "!\n" +
        "Buyurtmangiz qabul qilindi.\n" +
        "Telefon: " + phone + "\n" +
        "Manzil: " + address + "\n" +
        "Jami: " + formatPrice(total) +
        "\n\nBu demo buyurtma. Haqiqiy do'konga yuborilmadi."
    );

    cart = [];
    updateCart();
    closeModal();
    document.getElementById("orderForm").reset();
    toggleCart();
});

// BOSHLANG'ICH ISHGA TUSHIRISH
displayProducts(products);
updateCart();