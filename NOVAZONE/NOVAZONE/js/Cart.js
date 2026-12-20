
// Lấy danh sách game
function getProducts() {
    return JSON.parse(localStorage.getItem("products")) || [];
}

// Lấy Cart
function getCart() {
    return JSON.parse(localStorage.getItem("cart")) || [];
}

// Lưu Cart
function saveCart(cart) {
    localStorage.setItem("cart", JSON.stringify(cart));
}

// Hiển thị game trong Cart
function renderCart() {

    let products = getProducts();
    let cart = getCart();

    let container = document.getElementById("cart-products");

    if (!container) return;

    container.innerHTML = "";

    let total = 0;

    cart.forEach(function(id) {

        let game = products.find(function(product) {
            return Number(product.id) === Number(id);
        });

        if (!game) return;

        let price = parseFloat(
            String(game.price).replace("$", "")
        );

        if (isNaN(price)) return;

        total += price;

        let div = document.createElement("div");

        div.className = "product";

        div.innerHTML = `
            <img src="${game.image}"
                 width="240"
                 height="150"
                 alt="${game.name}">

            <div class="infomation">
                <h3>${game.name}</h3>
                <p>${game.genre}</p>
                <b>${game.price}</b>
            </div>

            <button class="remove" data-id="${game.id}">
                Remove
            </button>

            <strong>${game.price}</strong>
        `;

        container.appendChild(div);
    });

    if (container.children.length === 0) {
        container.innerHTML = "<p>Your Cart is empty!</p>";
    }

    // Cập nhật Summary
    let amount = document.getElementById("amount");
    let discount = document.getElementById("discount");
    let totalElement = document.getElementById("total");

    if (amount) {
        amount.textContent = "$" + total.toFixed(2);
    }

    if (discount) {
        discount.textContent = "$0.00";
    }

    if (totalElement) {
        totalElement.textContent = "$" + total.toFixed(2);
    }
}

// Xóa game khỏi Cart
document.addEventListener("click", function(event) {

    if (!event.target.classList.contains("remove")) return;

    let id = Number(event.target.dataset.id);

    let cart = getCart();

    cart = cart.filter(function(gameID) {
        return Number(gameID) !== id;
    });

    saveCart(cart);

    renderCart();
});

// Checkout
let checkoutButton = document.getElementById("checkout");

if (checkoutButton) {

    checkoutButton.addEventListener("click", function() {

        let cart = getCart();

        if (cart.length === 0) {
            alert("Cart của bạn đang trống!");
            return;
        }

        let library = JSON.parse(
            localStorage.getItem("library")
        ) || [];

        cart.forEach(function(id) {

            id = Number(id);

            if (!library.map(Number).includes(id)) {
                library.push(id);
            }
        });

        // Lưu game vào Library
        localStorage.setItem(
            "library",
            JSON.stringify(library)
        );

        // Xóa Cart sau khi Checkout
        saveCart([]);

        alert("Thanh toán thành công!");

        renderCart();
    });
}

// Hiển thị Cart khi mở trang
renderCart();
