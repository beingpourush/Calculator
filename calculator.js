let expression = '';
let prevClick = '';
let prevExpression = '';

document.querySelectorAll('#buttons button').forEach(button => {
  button.addEventListener('click', () => {
    let value = button.getAttribute('data-value');
    handleOperation(value);
  });
});

function handleOperation(value) {
  if (value === 'AC') {
    prevExpression = expression;
    expression = '';
  } 
  else if (value === 'DEL') {
    if (prevClick !== '=') {
      prevExpression = expression;
      expression = expression.slice(0, -1);
    } else {
      expression = prevExpression.slice(0, -1);
      prevClick = '';
    }
  } 
  else if (value === '=') {
    prevExpression = expression;
    prevClick = '=';
    try {
      expression = eval(expression).toString();
    } catch {
      expression = 'Error';
    }
  } 
  else if (value === '+' || value === '/') {
    if (expression !== '' && (prevClick === '' || prevClick === '=')) {
      prevClick = value;
      prevExpression = expression;
      expression += value;
    }
  } 
  else if (value === 'x') {
    value = '*';
    if (expression !== '' && expression !== '-' && (prevClick === '' || prevClick === '=')) {
      prevClick = 'x';
      prevExpression = expression; 
      expression += value;
    }
  } 
  else if (value === '-') {
    if (expression !== '-' && (prevClick === '' || prevClick === '=')) {
      prevClick = '-';
      prevExpression = expression;
      expression += value;
    }
  } 
  else {
    prevClick = '';
    prevExpression = expression;
    expression += value;
  }

  document.getElementById('output').innerHTML = `<div>${expression}</div>`;
}
