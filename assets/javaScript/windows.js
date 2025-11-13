const clearBtn = document.getElementById('clear-btn');

let format = new Intl.NumberFormat('en-IN', {
    style: 'currency',
    currency: 'USD',
    minimumFractionDigits: 2,
});

function showForm(formId) {
    open_form = true;
    document.getElementById(formId).style.opacity = 1;
    document.getElementById(formId).style.display = 'block';
}

function closeForm(formId) {
    open_form = false
    document.getElementById(formId).style.opacity = 0;
    document.getElementById(formId).style.display = 'none';
}

let minimumCost_item = 100000;
function AddItems_Shop(amount) {
    const store_grid = document.getElementById("store_grid");
    for (let i = 0; i < amount; i++) {
        const store_item = document.createElement("div");
        const item_icon = document.createElement("i");
        const item_name = document.createElement("div");
        const item_cost = document.createElement("div");
        randomItem = itemsDatabase[Math.floor(Math.random() * itemsDatabase.length)];
        item_icon.className = "fas " + randomItem.icon;
        item_icon.setAttribute('aria-hidden', true);
        item_name.className = "item-name";
        item_name.innerHTML = randomItem.name;
        item_cost.className = "item-price";
        randomCost = Math.random() * (999.99 - 0.01) + 0.01;
        item_cost.innerHTML = format.format(randomCost);
        if (minimumCost_item > randomCost) {
            minimumCost_item = randomCost;
        }
        store_item.className = "grid-item";
        store_item.appendChild(item_icon);
        store_item.appendChild(item_name);
        store_item.appendChild(item_cost);
        store_grid.appendChild(store_item);
    }
}

function AddCells_Player(amount, addItems) {
    const player_grid = document.getElementById("player_grid");
    for (let i = 0; i < amount; i++) {
        const player_item = document.createElement("div");
        player_item.className = "grid-item";
        if (addItems == true) {
            randomItem = itemsDatabase[Math.floor(Math.random() * itemsDatabase.length)];
            const item_icon = document.createElement("i");
            const item_name = document.createElement("div");
            const item_cost = document.createElement("div");
            item_icon.className = "fa " + randomItem.icon;
            item_icon.setAttribute('aria-hidden', true);
            item_name.className = "item-name";
            item_cost.className = "item-price";
            item_name.innerHTML = randomItem.name;
            item_cost.innerHTML = format.format(Math.random() * (999.99 - 0.01) + 0.01);
            player_item.appendChild(item_icon);
            player_item.appendChild(item_name);
            player_item.appendChild(item_cost);
        }
        player_grid.appendChild(player_item);
    }
}

let store_money = 100;
let player_money = 0;
function Update_Cash() {
    const store_cash = document.getElementById("story_money");
    store_cash.innerText = format.format(store_money);

    const player_cash = document.getElementById("player_money");
    player_cash.innerText = format.format(player_money);
    if (player_money < minimumCost_item) {
        player_cash.style.color = "red";
    }
    setTimeout(Update_Cash, 1000);
}

AddItems_Shop(100);
AddCells_Player(100, false);
Update_Cash();