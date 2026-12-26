const products = [
    {
        id: "nike-air-max-270",
        name: "Nike Air Max 270",
        price: 150,
        image: "./image/Products/nike-air-max-270.png"
    },
    {
        id: "adidas-ultraboost",
        name: "Adidas Ultraboost",
        price: 230,
        image: "./image/Products/adidas-ultraboost.jpg"
    },
    {
        id: "puma-suede-classic",
        name: "Puma Suede Classic",
        price: 90,
        image: "./image/Products/puma-suede-classic.jpg"
    },
    {
        id: "reebok-classic-leather",
        name: "Reebok Classic Leather",
        price: 126,
        image: "./image/Products/reebok-classic-leather.jpg"
    },
    {
        id: "asics-gel-kayano",
        name: "Asics Gel Kayano",
        price: 194,
        image: "./image/Products/asics-gel-kayano.jpg"
    },
    {
        id: "vans-old-skool",
        name: "Vans Old Skool",
        price: 135,
        image: "./image/Products/vans-old-skool.jpg"
    },
    {
        id: "new-balance-574",
        name: "New Balance 574",
        price: 100,
        image: "./image/Products/new-balance-574.jpg"
    },
    {
        id: "converse-chuck-taylor",
        name: "Converse Chuck Taylor",
        price: 80,
        image: "./image/Products/converse-chuck-taylor.jpg"
    },

    // ==== New Arrivals ====

    {
        id: "nike-air-force-1",
        name: "Nike Air Force 1 '07",
        price: 115,
        image: "./image/new Arrivals/n1.jpg"
    },
    {
        id: "adidas-samba-og",
        name: "Adidas Samba OG",
        price: 100,
        image: "./image/new Arrivals/n2.jpg"
    },
    {
        id: "puma-speedcat",
        name: "Puma Speedcat",
        price: 90,
        image: "./image/new Arrivals/n3.jpg"
    },
    {
        id: "asics-gel-1130",
        name: "Asics Gel-1130",
        price: 110,
        image: "./image/new Arrivals/n4.jpg"
    },
    {
        id: "new-balance-530",
        name: "New Balance 530",
        price: 110,
        image: "./image/new Arrivals/n5.jpg"
    },
    {
        id: "reebok-club-c-85",
        name: "Reebok Club C 85",
        price: 85,
        image: "./image/new Arrivals/n6.jfif"
    },
    {
        id: "converse-chuck-70",
        name: "Converse Chuck 70",
        price: 90,
        image: "./image/new Arrivals/n7.jpg"
    },
    {
        id: "vans-knu-skool",
        name: "Vans Knu Skool",
        price: 80,
        image: "./image/new Arrivals/n8.webp"
    }
];

const cartItems = document.getElementById("cart-items");
const cartSubtotal = document.getElementById("cart-subtotal");
const cartTotal = document.getElementById("cart-total");
const emptyCart = document.getElementById("empty-cart");

let cart = JSON.parse(localStorage.getItem("cart")) || [];

function saveCart() {
    localStorage.setItem("cart", JSON.stringify(cart));
}

// ==== Coupon System ====

const coupons = {
    NOVA10: 10,
    NOVA20: 20,
    WELCOME15: 15
};

const couponInput =
    document.getElementById("coupon-input");

const applyCoupon =
    document.getElementById("apply-coupon");

const couponMessage =
    document.getElementById("coupon-message");

const cartDiscount =
    document.getElementById("cart-discount");

let discountPercent = 0;


// ==== Apply Coupon ====

applyCoupon.addEventListener("click", () => {

    const code = couponInput.value
        .trim()
        .toUpperCase();

    if (!cart.length) {

        couponMessage.textContent =
            "Your cart is empty!";

        couponMessage.style.color = "red";

        return;

    }

    if (discountPercent > 0) {

        couponMessage.textContent =
            "A coupon is already applied!";

        couponMessage.style.color = "red";

        return;

    }

    if (Object.hasOwn(coupons, code)) {

        discountPercent = coupons[code];

        couponMessage.textContent =
            `Coupon applied! ${discountPercent}% OFF`;

        couponMessage.style.color = "green";

        couponInput.value = "";

        renderCart();

    } else {

        couponMessage.textContent =
            "Invalid coupon code!";

        couponMessage.style.color = "red";

    }

});

function renderCart() {

    cartItems.innerHTML = "";

    let total = 0;

    cart.forEach(item => {

        const product = products.find(
            product => product.id === item.id
        );

        if (!product) return;

        const subtotal = product.price * item.quantity;

        total += subtotal;

        cartItems.innerHTML += `
            <tr>
                <td>
                    <button class="remove-item" data-id="${product.id}">
                        <i class="fa-regular fa-circle-xmark"></i>
                    </button>
                </td>

                <td>
                    <img src="${product.image}"
                    alt="${product.name}">
                </td>

                <td>${product.name}</td>

                <td>$${product.price}</td>

                <td>
                    <input type="number"
                           min="1"
                           value="${item.quantity}"
                           data-id="${product.id}"
                           class="quantity">
                </td>

                <td>$${subtotal}</td>
            </tr>
        `;
    });

    // ==== Calculate Discount ====

    const discountAmount =
        total * (discountPercent / 100);

    const finalTotal =
        total - discountAmount;

    cartSubtotal.textContent =
        `$${total.toFixed(2)}`;

    cartDiscount.textContent =
        `-$${discountAmount.toFixed(2)}`;

    cartTotal.textContent =
        `$${finalTotal.toFixed(2)}`;

    emptyCart.style.display = cart.length ? "none" : "block";
}

cartItems.addEventListener("change", event => {

    if (!event.target.classList.contains("quantity")) return;

    const id = event.target.dataset.id;

    const item = cart.find(item => item.id === id);

    if (!item) return;

    item.quantity = Math.max(1, Number(event.target.value) || 1);

    saveCart();
    renderCart();
});

cartItems.addEventListener("click", event => {

    const button = event.target.closest(".remove-item");

    if (!button) return;

    const id = button.dataset.id;

    cart = cart.filter(item => item.id !== id);

    saveCart();
    renderCart();
});

renderCart();