function analyzeNumber() {
    let num = parseInt(document.getElementById("numberInput").value);
    let output = document.getElementById("output");

    if (isNaN(num) || num <= 0) {
        output.innerHTML = "Please enter a valid positive number!";
        return;
    }

    let result = "";

    if (num % 2 === 0) {
        result += "<p>" + num + " is Even</p>";
    } else {
        result += "<p>" + num + " is Odd</p>";
    }

    result += "<p>Numbers from 1 to " + num + ":</p>";
    for (let i = 1; i <= num; i++) {
        result += i + " ";
    }

    result += "<p>Squares:</p>";
    for (let i = 1; i <= num; i++) {
        result += i + "² = " + (i * i) + "<br>";
    }

    output.innerHTML = result;
}