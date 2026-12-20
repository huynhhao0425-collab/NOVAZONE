let form = document.querySelector("form");

form.addEventListener("submit", (e) => {
    e.preventDefault();

    let accounts = JSON.parse(
        localStorage.getItem("accounts") || "[]"
    );

    if (accounts.length === 0) {
        alert("Chưa có tài khoản nào!");
        return;
    }

    let email = document.getElementById("EMAIL").value.trim();
    let password = document.getElementById("PASSWORD").value;


    let existingUser = accounts.find(
        (u) => u.EMAIL === email && u.PASSWORD === password
    );

    if (existingUser) {

        localStorage.setItem(
            "currentUser",
            JSON.stringify(existingUser)
        );

        alert("Đăng nhập thành công!");

        location.href = "./home.html";

    } else {
        alert("Email hoặc mật khẩu không chính xác!");
    }
});

