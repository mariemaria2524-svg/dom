function convert() {
    let amount = document.getElementById("amount").value;
    let from = document.getElementById("from").value;
    let to = document.getElementById("to").value;
    let rate = 1;

    if (from === "DZD" && to === "EUR") rate = 0.0067;
    if (from === "EUR" && to === "DZD") rate = 150;
    if (from === "DZD" && to === "USD") rate = 0.0074;
    if (from === "USD" && to === "DZD") rate = 135;

    let result = amount * rate;
    document.getElementById("result").innerText =
      "Result : " + result.toFixed(2);
}

function reset() {
    document.getElementById("amount").value = '';
    document.getElementById("result").innerText = '';
}
