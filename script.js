function checkNumber() {
    let number = document.getElementById("num").value;
    number = Number(number);

    let result = document.getElementById("result");

    if (number > 0) {
        result.innerHTML = "Positive";
    } 
    else if (number < 0) {
        result.innerHTML = "Negative";
    } 
    else {
        result.innerHTML = "Zero";
    }
}