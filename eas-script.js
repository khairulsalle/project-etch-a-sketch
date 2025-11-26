const container = document.querySelector('#container');
const resetBtn = document.querySelector('#resetBtn');

function createGrid(size) {
  const squareSize = 960 / size;
  
  for (let i = 0; i < size * size; i++) {
    const square = document.createElement('div');
    square.classList.add('grid-square');
    square.style.width = `${squareSize}px`;
    square.style.height = `${squareSize}px`;
    
    // Hover effect
    square.addEventListener('mouseenter', function() {
      square.style.backgroundColor = 'black';
    });
    
    container.appendChild(square);
  }
}

function clearGrid() {
  container.innerHTML = '';
}

// Button click handler
resetBtn.addEventListener('click', function() {
  let newSize = prompt('Enter number of squares per side (max 100):');
  newSize = parseInt(newSize);
  
  if (newSize > 0 && newSize <= 100) {
    clearGrid();
    createGrid(newSize);
  } else {
    alert('Please enter a number between 1 and 100');
  }
});

// Create initial grid
createGrid(16);