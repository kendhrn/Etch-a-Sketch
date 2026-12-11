const container= document.querySelector("#container");

function createGrid(sideLength){
    for(let count=1; count<=(sideLength*sideLength); count++ ){
        const square= document.createElement("div");
        square.classList.add("square");
        container.appendChild(square);
    }
}

createGrid(16);




