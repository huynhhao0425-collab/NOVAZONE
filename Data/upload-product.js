fetch("./Product.json")
    .then(response => response.json())
    .then(products => {

        localStorage.setItem(
            "products",
            JSON.stringify(products)
        );

        console.log("Đã lưu danh sách game!");
    })
    .catch(error => {
        console.log("Lỗi khi tải dữ liệu:", error);
    });

