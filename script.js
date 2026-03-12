// SLIDER

const slides = document.querySelector(".slides");
const next = document.querySelector(".next");
const prev = document.querySelector(".prev");

let index = 0;
const cardWidth = 270;

next.onclick = function(){

if(index < 2){
index++;
slides.style.transform =
"translateX(-" + index * cardWidth + "px)";
}

}

prev.onclick = function(){

if(index > 0){
index--;
slides.style.transform =
"translateX(-" + index * cardWidth + "px)";
}

}


// CART SYSTEM

function addToCart(name,price){

let cart = JSON.parse(localStorage.getItem("cart")) || [];

cart.push({
name:name,
price:price
});

localStorage.setItem("cart",JSON.stringify(cart));

alert(name + " added to cart!");

}