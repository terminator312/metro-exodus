const h1Text = document.getElementById("colors");

const yellowColor = document.getElementById("yellow-btn");
const redColor = document.getElementById("red-btn");
const whiteColor = document.getElementById("white-btn")
const brownColor = document.getElementById("brown-btn");
const orengeColor = document.getElementById("orange-btn");

function enableYellow() {
    h1Text.style.color = "yellow";
}
yellowColor.addEventListener("click", enableYellow);


function enableRed() {
    h1Text.style.color = "red";
}
redColor.addEventListener("click", enableRed);


function enableWhite() {
    h1Text.style.color = "white"
}
whiteColor.addEventListener("click", enableWhite)


function enableBrown() {
    h1Text.style.color = "brown";
}
brownColor.addEventListener("click", enableBrown);


function enableOrange() {
    h1Text.style.color = "orange";
}
orengeColor.addEventListener("click", enableOrange);
// сверху для цветного METRO-EXODUS 








