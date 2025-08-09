function greetUser() {
  const name = document.getElementById('nameInput').value.trim();
  const header = document.getElementById('header');
  
  if (name) {
    header.textContent = `Hello, ${name}`;
  } else {
    header.textContent = "Hello";
  }
}
function changeColor(element, color) {
  element.style.backgroundColor = color;
  element.style.color = (color === 'yellow') ? 'black' : 'white';
}