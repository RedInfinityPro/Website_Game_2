function rgb_hex(r, g, b) {
    return '#' + ((1 << 24) + (r << 16) + (g << 8) + b)
        .toString(16)
        .slice(1)
        .toUpperCase();
}

let levelUp = false;
let xp = 0;
let max_xp = 100;
let level = 1;
let tick = 1;
let open_form = false;
function updateLevel() {
    let arrow_color;
    let arrow_default = "#FFFFFF";
    let arrow_active = "#008000";
    if (open_form == false) {
        if (xp < max_xp) {
            xp++;
            arrow_color = arrow_default;
        } else {
            if (levelUp == false) {
                levelUp = true;
                xp = 0;
                level++;
                max_xp = 100 * level;
                arrow_color = arrow_active;
            }
        }
        document.getElementById('arrowIcon').style.color = arrow_color;
    }
    setTimeout(updateLevel, tick);
}

updateLevel()