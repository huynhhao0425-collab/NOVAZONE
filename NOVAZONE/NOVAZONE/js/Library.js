
// async function renderLibrary() {

//     let response = await fetch(
//         "/NOVAZONE/Data/Product.json"
//     );

//     let products = await response.json();

//     let library = JSON.parse(
//         localStorage.getItem("library")
//     ) || [];

//     let container = document.getElementById(
//         "library-products"
//     );

//     container.innerHTML = "";

//     library.forEach(function(id) {

//         let game = products.find(function(product) {
//             return product.id === id;
//         });

//         if (!game) return;

//         let div = document.createElement("div");

//         div.className = "product";

//         div.innerHTML = `
//             <img src="${game.image}"
//                  width="240"
//                  height="150">

//             <h3>${game.name}</h3>

//             <p>${game.genre}</p>

//             <strong>Owned</strong>
//         `;

//         container.appendChild(div);

//     });

// }

// renderLibrary();


let products = JSON.parse(
    localStorage.getItem("products")
) || [];

let library = JSON.parse(
    localStorage.getItem("library")
) || [];

let libraryGames = document.getElementById("library-games");

// Hiển thị game trong Library
function renderLibrary() {

    libraryGames.innerHTML = "";

    library.forEach(id => {

        let game = products.find(function(product) {
            return Number(product.id) === Number(id);
        });

        if (!game) return;

        libraryGames.innerHTML += `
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

                <button class="owned-btn" disabled>
                    Owned
                </button>

            </div>
        `;

    });

    if (library.length === 0) {
        libraryGames.innerHTML = "<p>Your Library is empty!</p>";
    }

}

renderLibrary();
