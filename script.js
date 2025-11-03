const colorBox = document.querySelector('.color-box');
const colorHex = document.querySelector('.color-hex');
const generateBtn = document.querySelector('.generate-btn');

function generateColor() {
    const randomColor = '#' + Math.floor(Math.random()*16777215).toString(16);
    colorBox.style.backgroundColor = randomColor;
    colorHex.textContent = randomColor;
}

generateBtn.addEventListener('click', generateColor);

// Generate a color on page load
generateColor();
