// let products = JSON.parse(
//     localStorage.getItem("products")
// );

// let featuredGames = document.getElementById("featured-games");

// if (products && featuredGames) {

//     let filteredGames = products.filter(game => {

//         let downloads = Number(
//             game.downloads.replace(/\./g, "")
//         );

//         let rating = Number(
//             game.rating.split("/")[0]
//         );

//         return downloads >= 690000 &&
//                downloads <= 800000 &&
//                rating >= 70;

//     });

//     // 5. Hiển thị danh sách game
//     filteredGames.forEach(game => {

//         featuredGames.innerHTML += `
//             <div class="game">

//                 <div class="game-image">
//                     <img src="${game.image}"
//                          alt="${game.name}"
//                          width="330"
//                          height="265">
//                 </div>

//                 <h3>${game.name}</h3>

//                 <p>${game.genre}</p>

//                 <p>Downloads: ${game.downloads}</p>

//                 <b>${game.price}</b>

//                 <button class="Buy-btn" data-id="${game.id}">Buy</button>

//             </div>
//         `;

//     });

// }

// let topGames = document.getElementById("Top-games");

// if (products && topGames) {

//     let topGameList = products.filter(game => {

//         let downloads = Number(
//             game.downloads.replace(/\./g, "")
//         );

//         return downloads >= 850000;

//     });

//     topGameList = topGameList.slice(0, 4);

//     topGameList.forEach(game => {

//         topGames.innerHTML += `
//             <div class="game">

//                 <div class="game-image">
//                     <img src="${game.image}"
//                          alt="${game.name}"
//                          width="330"
//                          height="265">
//                 </div>

//                 <h3>${game.name}</h3>

//                 <p>${game.genre}</p>

//                 <p>Downloads: ${game.downloads}</p>

//                 <b>${game.price}</b>

//                 <button class="Buy-btn" data-id="${game.id}">Buy</button>

//             </div>
//         `;
//     });
// }


function getProducts() {
    return JSON.parse(localStorage.getItem("products")) || [];
}

function getCart() {
    return JSON.parse(localStorage.getItem("cart")) || [];
}

function getLibrary() {
    return JSON.parse(localStorage.getItem("library")) || [];
}

function saveCart(cart) {
    localStorage.setItem("cart", JSON.stringify(cart));
}

function saveLibrary(library) {
    localStorage.setItem("library", JSON.stringify(library));
}

// Lấy trạng thái game
function getGameStatus(id) {
    let cart = getCart().map(Number);
    let library = getLibrary().map(Number);

    id = Number(id);

    if (library.includes(id)) {
        return "Owned";
    }

    if (cart.includes(id)) {
        return "Added to Cart";
    }

    return "Buy";
}

function updateBuyButtons() {
    document.querySelectorAll(".Buy-btn").forEach(function(button) {
        let id = button.dataset.id;

        if (!id) return;

        let status = getGameStatus(id);

        button.textContent = status;
        button.disabled = status !== "Buy";
    });
}

function createGameCard(game) {
    return `
        <div class="game">
            <div class="game-image">
                <img src="${game.image}"
                     alt="${game.name}"
                     width="330"
                     height="265">
            </div>

            <h3>${game.name}</h3>

            <p>${game.genre}</p>

            <p>Downloads: ${game.downloads}</p>

            <b>${game.price}</b>

            <button class="Buy-btn" data-id="${game.id}">
                Buy
            </button>
        </div>
    `;
}


let products = getProducts();

// Featured Games
let featuredGames = document.getElementById("featured-games");

if (featuredGames) {
    featuredGames.innerHTML = "";

    let filteredGames = products.filter(game => {
        let downloads = Number(
            String(game.downloads).replace(/\./g, "").replace(/,/g, "")
        );

        let rating = Number(
            String(game.rating).split("/")[0]
        );

        return downloads >= 690000 &&
               downloads <= 800000 &&
               rating >= 70;
    });

    filteredGames.forEach(game => {
        featuredGames.innerHTML += createGameCard(game);
    });
}

// Top games
let topGames = document.getElementById("Top-games");

if (topGames) {
    topGames.innerHTML = "";

    let topGameList = products.filter(game => {
        let downloads = Number(
            String(game.downloads).replace(/\./g, "").replace(/,/g, "")
        );

        return downloads >= 850000;
    });

    topGameList = topGameList.slice(0, 4);

    topGameList.forEach(game => {
        topGames.innerHTML += createGameCard(game);
    });
}


document.addEventListener("click", function(event) {
    let button = event.target.closest(".Buy-btn");

    if (!button || button.disabled) return;

    let id = Number(button.dataset.id);

    let cart = getCart().map(Number);
    let library = getLibrary().map(Number);


    if (cart.includes(id) || library.includes(id)) {
        updateBuyButtons();
        return;
    }

    cart.push(id);

    saveCart(cart);

    updateBuyButtons();
});


document.addEventListener("click", function(event) {
    let button = event.target.closest(".Remove-btn");

    if (!button) return;

    let id = Number(button.dataset.id);

    let cart = getCart().filter(gameID => Number(gameID) !== id);

    saveCart(cart);

    updateBuyButtons();
});

function checkoutCart() {
    let cart = getCart();
    let library = getLibrary().map(Number);

    cart.forEach(id => {
        id = Number(id);

        if (!library.includes(id)) {
            library.push(id);
        }
    });

    saveLibrary(library);
    saveCart([]);

    updateBuyButtons();
}

updateBuyButtons();




