// const container = document.getElementById('snow-container');
// const snowflakeCount = 300;

// for (let i = 0; i < snowflakeCount; i++) {
//     const snowflake = document.createElement('div');
//     snowflake.classList.add('snowflake');

//     snowflake.style.left = Math.random() * window.innerWidth + 'px';
//     const size = Math.random() * 5 + 5;
//     snowflake.style.width = size + 'px';
//     snowflake.style.height = size + 'px';

//     const duration = Math.random() * 5 + 5;
//     snowflake.style.animationDuration = duration + 's';
//     snowflake.style.animationDelay = Math.random() * 5 + 's';

//     container.appendChild(snowflake);
// }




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








const slides = document.querySelectorAll('.slide')
const next = document.querySelector('#next')
const prev = document.querySelector('#prev')
let index = 0

const hideSlide = () => {
    slides.forEach((slide) => {
        slide.style.opacity = 0
        slide.classList.remove('active_slide')
    })
}
const showSlide = (i = 0) => {
    slides[i].style.opacity = 1
    slides[i].classList.add('active_slide')
}

hideSlide()
showSlide(index)


const autoSlider = (i = 0) => {
    setInterval(() => {
        i++
        if (i > slides.length - 1) {
            i = 0
        }
        hideSlide()
        showSlide(i)
    }, 10000)
}

next.onclick = () => {
    index < slides.length - 1 ? index++ : index = 0
    hideSlide()
    showSlide(index)
}

prev.onclick = () => {
    index > 0 ? index-- : index = slides.length - 1
    hideSlide()
    showSlide(index)
}

autoSlider(index)
















