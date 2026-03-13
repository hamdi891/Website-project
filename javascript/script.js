console.log("Welcome to our website❤️")

const numberlimit = document.getElementById("numberlimit");

numberlimit.addEventListener("keydown", (event) => {
    
    if (event.target.value.length > 10 && event.key !== "Backspace") {
        event.preventDefault();
    }
});
