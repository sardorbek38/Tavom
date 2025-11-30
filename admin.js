let login = "Admin1"
let password = "1234"
let inputLogin = document.querySelector(".login")
let inputPassword = document.querySelector(".password")
let enterBtn = document.querySelector(".enter__feedback")



enterBtn.addEventListener("click", function () {
    console.log(inputLogin.value, inputPassword.value);

    if (login === inputLogin.value && password===inputPassword.value) {
        window.location.href = "https://mockapi.io/projects/692c3a61c829d464006ee3b2";

        alert("Login ham password to'g'ri")
    } else {
        alert("Login ham password ham noto'g'ri")
        inputLogin.style.borderColor="red";
    }
})



