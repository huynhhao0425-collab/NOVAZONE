let registerForm = document.getElementById("register-form")

registerForm.addEventListener("submit", function(event) {
    event.preventDefault()

    // 1. Lấy thông tin từ giao diện
    let EMAIL = registerForm.EMAIL.value.trim()
    let PASSWORD = registerForm.PASSWORD.value.trim()
    let RE_PASSWORD = registerForm.RE_PASSWORD.value.trim()
    let USERNAME = registerForm.USERNAME.value.trim()

    console.log(EMAIL, PASSWORD, RE_PASSWORD, USERNAME)

    // 2. Kiểm tra thông tin và thông báo
    // kiểm tra fullname

    // kiểm tra password
    if (!EMAIL.endsWith("@gmail.com")) {
        alert("Tài khoản email không hợp lệ!")
    }
    else if (PASSWORD.length < 6){
        alert("Mật khẩu phải có ít nhất 6 ký tự!")
    }
    else if (PASSWORD !== RE_PASSWORD){
        alert("Xác nhận mật khẩu không đúng!")
    }
    else{
        // 3. Lưu thông tin
        let user = {
            EMAIL: EMAIL,
            PASSWORD: PASSWORD,
            USERNAME: USERNAME
        }

        let accounts;
        if (localStorage.getItem("accounts") === null){
            accounts = []
        }
        else {
            accounts = JSON.parse(localStorage.getItem("accounts"))
        }
        // console.log(accounts)
        // Kiểm tra có trùng thông tin không

        // Lưu thông tin
        // accounts.push(user)
        // localStorage.setItem("accounts", JSON.stringify(accounts))

        // 4. Thông báo đăng ký thành công
        // alert("Đăng ký tài khoản thành công")

        // 5. Chuyển sang trang đăng nhập
        // localStorage.setItem("user", JSON.stringify(user));

        // alert("User created successfully, please login");
        // location.href = "./Login.html";
        
        // Kiểm tra email đã tồn tại chưa
        let checkEmail = accounts.find(
            (item) => item.EMAIL === EMAIL
        )

        if (checkEmail) {
            alert("Email này đã được đăng ký!")
            return;
        }
        // Lưu thông tin
        accounts.push(user)

        localStorage.setItem("accounts", JSON.stringify(accounts))

        alert("Đăng ký thành công! Vui lòng đăng nhập.")

        location.href = "./Login.html";

    }
    
})

