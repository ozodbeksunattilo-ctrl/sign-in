const form = document.querySelector("form")
const username = document.querySelector("#username")
const password = document.getElementById("password")

let myUsername = "otabek0876"
let myPassword = '12345678'



form.addEventListener("submit" , (o) => {
o.preventDefault()
if(username.value === "" || password.value === ""){
    alert("Iltimos username yoki password kiriting !")
}

if(username !== myUsername && password.value !== myPassword){
    return alert("Password yoki username xato !")
}

if(username.value === myUsername && password.value === myPassword){
    let token = crypto.randomUUID()
    localStorage.setItem("token" , token)

    setTimeout(() => {
        window.location.href = "./home.html"
    }, 1500);
}
})
