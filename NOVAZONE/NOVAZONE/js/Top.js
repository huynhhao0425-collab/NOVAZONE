// let products = JSON.parse(
//     localStorage.getItem("products")
// );

// let gamesTop = document.getElementById("games-top");
// let moreBtn = document.getElementById("more-btn");

// let displayedGames = 8;


// function convertDownloads(value) {

//     value = value.toLowerCase().trim();

//     if (value.includes("m")) {
//         return Number(value.replace("m", "")) * 1000000;
//     }

//     return Number(value.replace(/\./g, ""));
// }

// if (products && gamesTop && moreBtn) {

//     let filteredGames = products.filter(game => {

//         let downloads = convertDownloads(game.downloads);

//         let rating = Number(game.rating.split("/")[0]);

//         return downloads >= 600000 && rating >= 60;

//     });

//     filteredGames = filteredGames.slice(0, 16);

//     function showGames() {

//         let gamesToShow = filteredGames.slice(
//             gamesTop.children.length,
//             displayedGames
//         );

//         gamesToShow.forEach(game => {

//             gamesTop.innerHTML += `
//                 <div class="game">

//                     <img src="${game.image}"
//                          alt="${game.name}"
//                          width="351"
//                          height="265">

//                     <h3>${game.name}</h3>

//                     <p>${game.genre}</p>

//                     <p>Downloads: ${game.downloads}</p>

//                     <b>${game.price}</b>

//                     <button class:"Buy-btn" data-id="${game.id}">Buy</button>

//                 </div>
//             `;

//         });

//         if (gamesTop.children.length >= filteredGames.length) {
//             moreBtn.style.display = "none";
//         }
//     }

//     showGames();

//     moreBtn.addEventListener("click", function() {

//         displayedGames += 8;

//         if (displayedGames > 16) {
//             displayedGames = 16;
//         }

//         showGames();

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

function convertDownloads(value) {
    value = String(value).toLowerCase().trim();

    if (value.includes("m")) {
        return Number(value.replace("m", "")) * 1000000;
    }

    return Number(value.replace(/\./g, "").replace(/,/g, ""));
}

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

            <img src="${game.image}"
                 alt="${game.name}"
                 width="351"
                 height="265">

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

let gamesTop = document.getElementById("games-top");
let moreBtn = document.getElementById("more-btn");

let displayedGames = 8;

if (products && gamesTop && moreBtn) {

    let filteredGames = products.filter(game => {

        let downloads = convertDownloads(game.downloads);

        let rating = Number(String(game.rating).split("/")[0]);

        return downloads >= 600000 && rating >= 60;
    });


    filteredGames = filteredGames.slice(0, 16);

    function showGames() {

        let gamesToShow = filteredGames.slice(
            gamesTop.children.length,
            displayedGames
        );

        gamesToShow.forEach(game => {
            gamesTop.innerHTML += createGameCard(game);
        });

        updateBuyButtons();

        if (gamesTop.children.length >= filteredGames.length) {
            moreBtn.style.display = "none";
        }
    }

    showGames();

    moreBtn.addEventListener("click", function() {

        displayedGames += 8;

        if (displayedGames > 16) {
            displayedGames = 16;
        }

        showGames();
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

    cart.forEach(function(id) {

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
