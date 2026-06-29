
const mainHeading = document.getElementById('main-heading');
console.log("Heading Text:", mainHeading.textContent);

const subText = document.getElementById('sub-text');
console.log("Sub-text Content:", subText.textContent);

const listItems = document.querySelectorAll('#color-list li');
console.log("Number of list items:", listItems.length);

const message = document.getElementById('message');
message.textContent = "Hello from JavaScript!";

const info = document.getElementById('info');
info.textContent = "This information has been updated.";

const colorBox = document.getElementById('color-box');
colorBox.style.color = "blue";

const highlight = document.getElementById('highlight');
highlight.style.backgroundColor = "yellow";

const textSize = document.getElementById('text-size');
textSize.style.fontSize = "24px";
textSize.style.color = "red";