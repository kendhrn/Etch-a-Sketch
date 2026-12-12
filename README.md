# Etch-a-Sketch
A browser-based drawing application inspired by the classic Etch A Sketch toy, built with HTML, CSS, and JavaScript.
**Live Demo:** https://kendhrn.github.io/Etch-a-Sketch/

Create pixelated artwork by hovering your mouse over a grid of squares, leaving a trail of colors like a digital sketchpad.

**Live Demo:** [kendhrn.github.io/Etch-a-Sketch](https://kendhrn.github.io/Etch-a-Sketch/)

![Etch-a-Sketch screenshot: a heart drawn in random colors on a 16x16 grid](screenshot.png)

## How to Use
- **Draw:** Move your mouse over the grid to color the squares.
- **Resize:** Click **Resize** and enter the number of squares per side (1–100) to get a new, empty grid.
- **Pen Color:** Click the color swatch to choose any drawing color.
- **Randomize:** Click **Randomize** to draw with a new random color on every square. Choosing a pen color turns it off.
- **Darkening:** Click **Darkening** to shade squares gradually, getting 10% darker with each pass.
- **Clear:** Click **Clear** to erase your drawing and keep the current grid size.

## Features
- **Dynamic Grid:** The grid is generated with JavaScript and laid out with Flexbox (16x16 by default).
- **Interactive Drawing:** Hover over squares to color them and create pixelated artwork.
- **Custom Grid Size:** Generate a new grid with up to 100 squares per side.
- **Input Validation:** Empty input, text, decimals, and numbers outside 1–100 are rejected with a helpful message.
- **Fixed Canvas Size:** The grid always fills the same space, whatever the number of squares.
- **Responsive Canvas:** The grid scales with the height of the browser window.
- **Pen Color Picker:** Choose any color to draw with.
- **Clear Button:** Reset the drawing without changing the grid size.
- **Random Colors:** Randomize RGB values with each interaction.
- **Progressive Darkening:** Darken squares by 10% with each interaction, reaching full color in ten passes.

## Built With
- HTML5
- CSS3
- JavaScript (Vanilla JS)
- Flexbox

