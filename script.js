// script.js
let display = document.getElementById('display');
let history = document.getElementById('history');
let currentInput = '0';
let shouldResetDisplay = false;

function updateDisplay() {
  display.textContent = currentInput;
}

function appendToDisplay(value) {
  if (shouldResetDisplay) {
    currentInput = '';
    shouldResetDisplay = false;
  }

  if (currentInput === '0' && value !== '.') {
    currentInput = value;
  } else {
    currentInput += value;
  }
  updateDisplay();
}

function clearAll() {
  currentInput = '0';
  history.textContent = '';
  updateDisplay();
}

function clearEntry() {
  currentInput = '0';
  updateDisplay();
}

function backspace() {
  if (currentInput.length > 1) {
    currentInput = currentInput.slice(0, -1);
  } else {
    currentInput = '0';
  }
  updateDisplay();
}

function toggleSign() {
  if (currentInput !== '0') {
    if (currentInput.startsWith('-')) {
      currentInput = currentInput.substring(1);
    } else {
      currentInput = '-' + currentInput;
    }
    updateDisplay();
  }
}

function scientificFunction(func) {
  try {
    let value = parseFloat(currentInput);
    let result;

    switch(func) {
      case 'sin':
        result = Math.sin(value * Math.PI / 180);
        break;
      case 'cos':
        result = Math.cos(value * Math.PI / 180);
        break;
      case 'tan':
        result = Math.tan(value * Math.PI / 180);
        break;
      case 'log':
        result = Math.log10(value);
        break;
      case 'ln':
        result = Math.log(value);
        break;
      case 'sqrt':
        result = Math.sqrt(value);
        break;
      case 'factorial':
        result = factorial(Math.floor(value));
        break;
      case 'abs':
        result = Math.abs(value);
        break;
      default:
        return;
    }

    history.textContent = `${func}(${currentInput}) =`;
    currentInput = result.toString();
    shouldResetDisplay = true;
    updateDisplay();
  } catch (error) {
    currentInput = 'Error';
    updateDisplay();
  }
}

function factorial(n) {
  if (n < 0) return NaN;
  if (n === 0 || n === 1) return 1;
  let result = 1;
  for (let i = 2; i <= n; i++) {
    result *= i;
  }
  return result;
}

function calculate() {
  try {
    history.textContent = currentInput + ' =';
    let expression = currentInput
      .replace(/×/g, '*')
      .replace(/÷/g, '/')
      .replace(/\^/g, '**');

    let result = eval(expression);

    if (isNaN(result) || !isFinite(result)) {
      currentInput = 'Error';
    } else {
      currentInput = result.toString();
    }

    shouldResetDisplay = true;
    updateDisplay();
  } catch (error) {
    currentInput = 'Error';
    updateDisplay();
  }
}

document.addEventListener('keydown', function(event) {
  const key = event.key;

  if (key >= '0' && key <= '9' || key === '.') {
    appendToDisplay(key);
  } else if (key === '+' || key === '-') {
    appendToDisplay(key);
  } else if (key === '*') {
    appendToDisplay('*');
  } else if (key === '/') {
    event.preventDefault();
    appendToDisplay('/');
  } else if (key === 'Enter' || key === '=') {
    event.preventDefault();
    calculate();
  } else if (key === 'Escape') {
    clearAll();
  } else if (key === 'Backspace') {
    event.preventDefault();
    backspace();
  } else if (key === '(' || key === ')') {
    appendToDisplay(key);
  }
});
