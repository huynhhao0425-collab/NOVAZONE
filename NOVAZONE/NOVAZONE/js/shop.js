// let products = JSON.parse(localStorage.getItem("products"));

// let allGames = document.getElementById("All-Games");

// if (products && allGames) {

//     products.forEach(game => {

//         allGames.innerHTML += `
//             <div class="game">

//                 <div class="game-image">
//                     <img src="${game.image}"
//                          alt="${game.name}"
//                          width="351"
//                          height="265">
//                 </div>

//                 <h3>${game.name}</h3>

//                 <p>${game.genre}</p>

//                 <p>Downloads: ${game.downloads}</p>

//                 <b>${game.price}</b>

//                 <button class="Buy-btn" data-id="${game.id}">
//                     Buy
//                 </button>

//             </div>
//         `;

//     });

// }

// Thêm game vào Cart
// allGames.addEventListener("click", function(event) {

//     if (event.target.classList.contains("Buy-btn")) {

//         let id = Number(event.target.dataset.id);

//         let cart = JSON.parse(
//             localStorage.getItem("cart")
//         ) || [];

//         if (cart.includes(id)) {
//             alert("Game đã có trong Cart!");
//             return;
//         }

//         cart.push(id);

//         localStorage.setItem(
//             "cart",
//             JSON.stringify(cart)
//         );

//         alert("Đã thêm game vào Cart!");

//     }

// });


// Lấy dữ liệu

function getProducts() {
    return JSON.parse(localStorage.getItem("products")) || [];
}

function getCart() {
    return JSON.parse(localStorage.getItem("cart")) || [];
}

function getLibrary() {
    return JSON.parse(localStorage.getItem("library")) || [];
}

// Hiển thị game
function renderGames() {

    let products = getProducts();

    let cart = getCart().map(Number);
    let library = getLibrary().map(Number);

    let container = document.getElementById("All-Games");

    if (!container) return;

    container.innerHTML = "";

    products.forEach(function(game) {

        let gameID = Number(game.id);

        let isOwned = library.includes(gameID);
        let isInCart = cart.includes(gameID);

        let buttonText = "Buy";
        let buttonDisabled = "";

        if (isOwned) {
            buttonText = "Owned";
            buttonDisabled = "disabled";
        }
        else if (isInCart) {
            buttonText = "Added to Cart";
            buttonDisabled = "disabled";
        }

        container.innerHTML += `
            <div class="game">
                <div class="game-image">
                    <img src="${game.image}"
                         alt="${game.name}"
                         width="351"
                         height="265">
                </div>

                <h3>${game.name}</h3>
                <p>${game.genre}</p>
                <p>Downloads: ${game.downloads}</p>
                <b>${game.price}</b>

                <button class="Buy-btn"
                        data-id="${game.id}"
                        ${buttonDisabled}>
                    ${buttonText}
                </button>
            </div>
        `;
    });
}

// Nhấn Buy để thêm game vào Cart
document.addEventListener("click", function(event) {

    if (!event.target.classList.contains("Buy-btn")) return;

    let button = event.target;

    if (button.disabled) return;

    let id = Number(button.dataset.id);

    let cart = getCart().map(Number);
    let library = getLibrary().map(Number);

    // Không cho thêm game đã mua hoặc đã có trong Cart
    if (cart.includes(id) || library.includes(id)) {
        renderGames();
        return;
    }

    cart.push(id);

    localStorage.setItem("cart", JSON.stringify(cart));

    // Đổi nút ngay lập tức
    button.textContent = "Added to Cart";
    button.disabled = true;
});

// Hiển thị game khi mở Shop
renderGames();
