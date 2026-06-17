const container = document.querySelector('.container');
const gridBox = document.createElement('div');
gridBox.id = 'grid-box';


container.appendChild(gridBox);

const count = 17;
const size = 25;

const colorPicker = document.getElementById('colorInput').addEventListener('input', function() {
	const color = this.value;
	document.getElementById('hexValue').textContent = color;
	document.getElementById('rgbValue').textContent = hexToRgb(color);
});

console.log(colorPicker);
for (let j = 0; j < count * count; j++) {
	const square = document.createElement("div");
	square.classList.add("square");
	square.style.width = size + "px";
	square.style.height = size + "px";
	square.style.backgroundColor = "red";
	square.style.margin = "2px";

	const colorPicked = document.getElementById('hexValue');
	square.addEventListener("mouseover", (event) => {
		square.style.backgroundColor = colorPicked.textContent;
	});
	gridBox.appendChild(square);
}

 function hexToRgb(hex) {
     const r = parseInt(hex.slice(1, 3), 16);
     const g = parseInt(hex.slice(3, 5), 16);
     const b = parseInt(hex.slice(5, 7), 16);
     return `rgb(${r}, ${g}, ${b})`;
 }