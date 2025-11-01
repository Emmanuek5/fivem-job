function GetDistance(coords1, coords2) {
    const dx = coords1.x - coords2.x;
    const dy = coords1.y - coords2.y;
    const dz = coords1.z - coords2.z;
    return Math.sqrt(dx * dx + dy * dy + dz * dz);
}

function TableLength(tbl) {
    let count = 0;
    for (let k in tbl) {
        if (tbl.hasOwnProperty(k)) count++;
    }
    return count;
}

function DeepCopy(obj) {
    return JSON.parse(JSON.stringify(obj));
}

function RandomString(length) {
    const chars = "ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789";
    let result = "";
    for (let i = 0; i < length; i++) {
        result += chars.charAt(Math.floor(Math.random() * chars.length));
    }
    return result;
}

function FormatMoney(amount) {
    return "$" + amount.toString().replace(/\B(?=(\d{3})+(?!\d))/g, ",");
}
