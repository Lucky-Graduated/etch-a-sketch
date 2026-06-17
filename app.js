const container = document.querySelector('.container');
const gridBox = document.createElement('div');
gridBox.id = 'grid-box';


container.appendChild(gridBox);

const count = 16;
const size = 25;

for(let j=0; j < 25; j++) {
	for (let i = 0; i < count; i++) {
	  const square = document.createElement("div");
	  square.style.width = size + "px";
	  square.style.height = size + "px";
	  square.style.backgroundColor = "red";
	  square.style.margin = "2px"; // Optional spacing
	  container.appendChild(square);
	}
}
