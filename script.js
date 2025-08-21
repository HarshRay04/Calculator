let display = document.getElementById('display');
let buttons = document.querySelectorAll('.btn');
let operand1 = '';
let operator = '';
let operand2 = '';
let resetDisplay = false;

buttons.forEach(btn => {
  btn.addEventListener('click', function() {
    let value = this.getAttribute('data-value');

    if ('0123456789.'.includes(value)) {
      if (display.textContent === '0' || resetDisplay) {
        display.textContent = value;
        resetDisplay = false;
      } else if (value !== '.' || !display.textContent.includes('.')) {
        display.textContent += value;
      }
    } else if (['+', '-', '*', '/'].includes(value)) {
      operand1 = display.textContent;
      operator = value;
      resetDisplay = true;
    } else if (value === '=') {
      operand2 = display.textContent;
      let result = operate(operator, parseFloat(operand1), parseFloat(operand2));
      display.textContent = result;
      operand1 = result;
      resetDisplay = true;
    } else if (value === 'C') {
      display.textContent = '0';
      operand1 = operator = operand2 = '';
      resetDisplay = false;
    }
  });
});

function operate(operator, a, b) {
  switch(operator) {
    case '+': return (a + b).toFixed(5).replace(/\.?0+$/,"");
    case '-': return (a - b).toFixed(5).replace(/\.?0+$/,"");
    case '*': return (a * b).toFixed(5).replace(/\.?0+$/,"");
    case '/': return b !== 0 ? (a / b).toFixed(5).replace(/\.?0+$/,"") : 'Error';
    default: return b;
  }
}
