let button = document.querySelector("#logoutBtn")

button.addEventListener("click" , () => {
    let savol = confirm("siz haqiqatdan ham chiqmoqchimisz !")
    if(savol){
        localStorage.removeItem("token")
    }
    else{
        return
    }
    setTimeout(() => {
        window.location.href  = "./index.html"
    }, 1500);

  
})