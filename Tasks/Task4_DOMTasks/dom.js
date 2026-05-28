document.getElementById("myBtn").innerText = "Submit";

function addDiv() {
    let newDiv = document.createElement("div");
    newDiv.innerText = "New Div Added!";
    newDiv.style.margin = "10px";
    newDiv.style.padding = "10px";
    newDiv.style.backgroundColor = "#ddd";

    document.getElementById("container").appendChild(newDiv);
}

function changeColor() {
    document.body.style.backgroundColor = "lightblue";
}