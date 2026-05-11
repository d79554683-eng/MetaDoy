function processBuy() {
    let btn = document.getElementById('buyButton');

    if (btn.innerHTML === "Buy Plan") {
        btn.innerHTML = "Success!";
        btn.style.backgroundColor = "#2ecc71";
        alert("Оплата прошла!");
    } else {
        alert("Вы уже купили этот план!");
    }
}
