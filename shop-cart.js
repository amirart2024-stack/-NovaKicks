// ==== Shopping Cart System ====

const cartButtons = document.querySelectorAll(
    "#product1 .pro .cart"
);

let cart = JSON.parse(
    localStorage.getItem("cart")
) || [];


// ==== Add Product To Cart ====

function addToCart(productId) {

    const existingProduct = cart.find(
        item => item.id === productId
    );

    if (existingProduct) {

        existingProduct.quantity++;

    } else {

        cart.push({
            id: productId,
            quantity: 1
        });

    }

    saveCart();

}


// ==== Save Cart ====

function saveCart() {

    localStorage.setItem(
        "cart",
        JSON.stringify(cart)
    );

}


// ==== Cart Buttons Events ====

cartButtons.forEach(button => {

    button.addEventListener("click", event => {

        event.preventDefault();

        event.stopPropagation();

        const product = button.closest(".pro");

        const productId = product.dataset.id;

        const productName =
            product.querySelector("h5").textContent;

        if (!productId) return;

        addToCart(productId);

        showToast(productName);

    });

});


// ==== Success Notification ====

function showToast(productName) {

    const oldToast = document.querySelector(".cart-toast");

    if (oldToast) {

        oldToast.remove();

    }

    const toast = document.createElement("div");

    toast.className = "cart-toast";

    toast.innerHTML = `
        <i class="fa-solid fa-circle-check"></i>
        <span>${productName} added to cart!</span>
    `;

    document.body.appendChild(toast);

    setTimeout(() => {

        toast.remove();

    }, 2500);

}