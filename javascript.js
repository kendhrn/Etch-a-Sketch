const container= document.querySelector("#container");
const resizeBtn= document.querySelector("#resize");
const clearBtn= document.querySelector("#clear");
const colorBtn= document.querySelector("#colorPicker");
const randomizeBtn= document.querySelector("#randomColor");
const darkeningBtn= document.querySelector("#darkeningMode");

let currentLength=16;
let currentColor="#000000";
let randomizeOn= false;
let darkeningOn= false;

//function to resize grid
function resizeGrid(){
    while(true){
        const userInput= prompt("Please enter the number of squares per side for the new grid");
        // 1. Stop if the user clicks "Cancel"
        if(userInput===null){
            break;
        }
        // 2. Reject empty spaces 
        if(userInput.trim()===""){
            alert("Input cannot be empty. Try Again.");
            continue;
        }
        // 3. Convert to number and Reject if its text
        const sideLength = Number(userInput);
        if(Number.isNaN(sideLength)){
            alert("Please enter numbers only.");
            continue;
        }
        // 4. Reject decimal number
        if(!Number.isInteger(sideLength)){
            alert("Input must be a whole integer.");
            continue;
        }
        // 5. Reject if it is outside the range of 1-100
        if((sideLength<1)||(sideLength>100)){
            alert("Out of range! Please choose a number between 1-100.");
            continue;
        }
        currentLength=sideLength;
        /*Clear the old grid
        container.replaceChildren();
        Build the new grid
        createGrid(sideLength);*/
        clearGrid(); //simplify
        break;
    }
}

//function to create the grid
function createGrid(sideLength){
    for(let count=1; count<=(sideLength*sideLength); count++ ){
        const square= document.createElement("div");
        square.classList.add("square");
        square.style.width= `${100/sideLength}%`; //Adaptive width
        container.appendChild(square);
        //coloring the square
        square.addEventListener("mouseenter",colorSquare);

    }
}

//function to clear grid
function clearGrid(){
    container.replaceChildren();
    createGrid(currentLength);
}

//function to color the squares in the grid
function colorSquare(event){
    const square= event.target;
    //event.target is the square the mouse just entered
    //We color it by changing the square background color
    square.style.backgroundColor = randomizeOn ? getRandomColor() : currentColor;
    //Set opacity
    if(darkeningOn){
        const currentOpacity = Number(square.style.opacity);
        const newOpacity = Math.min(currentOpacity + 0.1, 1);
        square.style.opacity = newOpacity;
    }else{
        square.style.opacity = 1;
    }
}

//function to change pen color
function changeColor(){
    currentColor = colorBtn.value;
    // turning off randomize color when we choose color
    randomizeOn = false;
    randomizeBtn.classList.remove("active");
}

//function to toggle Random Color mode
function toggleRandomize(){
    randomizeOn= !randomizeOn;
    randomizeBtn.classList.toggle("active");
}

//function to get random color
function getRandomColor(){
    const red = Math.floor(Math.random()*256);
    const green = Math.floor(Math.random()*256);
    const blue = Math.floor(Math.random()*256);
    return `rgb(${red}, ${green}, ${blue})`;
}

//function to toggle darkening mode
function toggleDarkening(){
    darkeningOn = !darkeningOn;
    darkeningBtn.classList.toggle("active");
}

createGrid(currentLength);

resizeBtn.addEventListener("click",resizeGrid);
clearBtn.addEventListener("click",clearGrid);
colorBtn.addEventListener("input",changeColor);
randomizeBtn.addEventListener("click",toggleRandomize);
darkeningBtn.addEventListener("click",toggleDarkening);





