function checkUser() {
    
    let username = prompt("შეიყვანეთ სახელი:");
    let password = prompt("შეიყვანეთ პაროლი:");

   
    if (username === "admin" && password === "1234") {
        console.log("Hello Admin");
        alert("Hello Admin");
    } else {
        console.log("Hello guest");
        alert("Hello guest");
    }
}
checkUser();