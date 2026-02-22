let correctPin = "1234";
let balance = 1000;

function login() {
    let enteredPin = document.getElementById("pin").value;
    let error = document.getElementById("login-error");

    if (enteredPin === correctPin) {
        document.getElementById("login-screen").classList.add("hidden");
        document.getElementById("atm-screen").classList.remove("hidden");
        error.textContent = "";
    } else {
        error.textContent = "Incorrect PIN!";
    }
}

function deposit() {
    let amount = parseFloat(document.getElementById("amount").value);
    let message = document.getElementById("message");

    if (amount > 0) {
        balance += amount;
        document.getElementById("balance").textContent = balance;
        message.textContent = "Deposit Successful!";
    } else {
        message.textContent = "Enter valid amount!";
    }
}

function withdraw() {
    let amount = parseFloat(document.getElementById("amount").value);
    let message = document.getElementById("message");

    if (amount > 0 && amount <= balance) {
        balance -= amount;
        document.getElementById("balance").textContent = balance;
        message.textContent = "Withdrawal Successful!";
    } else {
        message.textContent = "Insufficient balance or invalid amount!";
    }
}

function logout() {
    document.getElementById("atm-screen").classList.add("hidden");
    document.getElementById("login-screen").classList.remove("hidden");
    document.getElementById("pin").value = "";
    document.getElementById("amount").value = "";
    document.getElementById("message").textContent = "";
}
