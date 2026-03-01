const column = document.getElementById("priceColumn");
const box = document.getElementById("orderBox");
const qtyInput = document.getElementById("qtyInput");

// Create numbers 1 to 10
for (let i = 1; i <= 10; i++) {
    const div = document.createElement("div");
    div.classList.add("number");
    div.innerText = i;
    column.appendChild(div);
}

let isDragging = false;
let offsetY = 0;

box.addEventListener("mousedown", (e) => {
    isDragging = true;
    offsetY = e.clientY - box.offsetTop;
});

document.addEventListener("mousemove", (e) => {
    if (!isDragging) return;

    const rect = column.getBoundingClientRect();

    let newY = e.clientY - rect.top - offsetY;

    // keep inside column height
    newY = Math.max(0, Math.min(column.clientHeight - box.clientHeight, newY));

    box.style.top = newY + "px";

    // Convert position to number
    const index = Math.floor(newY / 50);
    const value = index + 1;

    if (value >= 1 && value <= 10) {
        qtyInput.value = value;
    }
});

document.addEventListener("mouseup", () => {
    isDragging = false;
});