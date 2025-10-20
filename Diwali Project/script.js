const lamp = document.getElementById("last");
const heading = document.getElementById("happy");
const first = document.getElementById("first");
const second = document.getElementById("second");
const third = document.getElementById("third");
const four = document.getElementById("four");
const box = document.getElementById("box");
const body = document.getElementById("body");

lamp.addEventListener("click", () => {
  lamp.style.backgroundColor = "orange";
  heading.textContent = "......Happy Diwali......";
  box.style.backgroundColor = "aqua";
  body.style.backgroundColor = "black";
});
first.addEventListener("click", () => {
  first.style.backgroundColor = "orange";
});
second.addEventListener("click", () => {
  second.style.backgroundColor = "orange";
});
third.addEventListener("click", () => {
  third.style.backgroundColor = "orange";
});
four.addEventListener("click", () => {
  four.style.backgroundColor = "orange";
});
