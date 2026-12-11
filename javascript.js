const container= document.querySelector("#container");

//function to create the grid
function createGrid(sideLength){
    for(let count=1; count<=(sideLength*sideLength); count++ ){
        const square= document.createElement("div");
        square.classList.add("square");
        container.appendChild(square);
        //coloring the square
        square.addEventListener("mouseenter",colorSquare);

    }
}

//function to color the squares in the grid
function colorSquare(event){
    //event.target is the square the mouse just entered
    //We color it by changing the square background color
    event.target.style.backgroundColor = "black";
}

createGrid(16);




