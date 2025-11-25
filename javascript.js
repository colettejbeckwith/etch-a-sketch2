const container = document.getElementById("container");

function getRandomColor() {
    r = Math.floor(Math.random() * 256);
    g = Math.floor(Math.random() * 256);
    b = Math.floor(Math.random() * 256);
    return `rgb(${r}, ${g}, ${b})`;
}

function createGrid(size) {

    let squareSize = 640 / size;
    container.innerHTML - "";

    for (let i = 1; i <= size * size; i++) {
        const square = document.createElement("div");
        square.classList.add("square");
        square.style.height = `${squareSize}px`;
        square.style.width = `${squareSize}px`;
        square.style.opacity = "0.1";
        container.appendChild(square);
    }

    const squares = document.querySelectorAll(".square");
    squares.forEach((square) => {
        square.addEventListener("mouseover", () => {
            const color = getRandomColor();
            square.style.backgroundColor = color;

            let opacity = parseFloat(square.style.opacity);
            if (opacity < 1) {
                square.style.opacity = (opacity + 0.1).toString();
            }
        });
        
    });
}

createGrid(16);