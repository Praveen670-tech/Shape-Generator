function generateShapes() {

    const container = document.getElementById("shapeContainer");
    container.innerHTML = "";

    let total = 0;

    addShape("circle", "circleCount", "circleColor");
    addShape("square", "squareCount", "squareColor");
    addShape("rectangle", "rectangleCount", "rectangleColor");
    addTriangle();
    addShape("rhombus", "rhombusCount", "rhombusColor");
    addShape("parallelogram", "paraCount", "paraColor");

    function addShape(className, countId, colorId) {
        const count = parseInt(document.getElementById(countId).value);
        const color = document.getElementById(colorId).value;

        for (let i = 0; i < count; i++) {
            const div = document.createElement("div");
            div.className = className;
            div.style.backgroundColor = color;
            container.appendChild(div);
            total++;
        }
    }

    function addTriangle() {
        const count = parseInt(document.getElementById("triangleCount").value);
        const color = document.getElementById("triangleColor").value;

        for (let i = 0; i < count; i++) {
            const tri = document.createElement("div");
            tri.className = "triangle";
            tri.style.borderBottomColor = color;
            container.appendChild(tri);
            total++;
        }
    }

    document.getElementById("totalShapes").innerText = total;
}

function resetShapes() {
    document.getElementById("shapeContainer").innerHTML = "";
    document.getElementById("totalShapes").innerText = 0;

    document.querySelectorAll("input[type='number']").forEach(i => i.value = 0);
}
