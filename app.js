function showSpecial() {
    const specials = [
        "Hazelnut Latte - $4.75",
        "Caramel Macchiato - $5.25",
        "Pumpkin Spice Cappuccino - $4.50",
        "Vanilla Cold Brew - $4.25"
    ];

    // Choose a random special
    const special = specials[Math.floor(Math.random() * specials.length)];

    document.getElementById("special").innerText = "Today’s Special: " + special;
}
