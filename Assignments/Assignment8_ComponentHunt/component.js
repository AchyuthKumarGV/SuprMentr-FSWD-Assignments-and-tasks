let components = [
    { title: "Card 1", desc: "Feature 1" },
    { title: "Card 2", desc: "Feature 2" },
    { title: "Card 3", desc: "Feature 3" }
];

let cardsDiv = document.getElementById("cards");


for (let i = 0; i < components.length; i++) {
    let card = document.createElement("div");
    card.classList.add("card");

    card.innerHTML = `
        <h3>${components[i].title}</h3>
        <p>${components[i].desc}</p>
    `;

    cardsDiv.appendChild(card);
}