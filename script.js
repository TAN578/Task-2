document.addEventListener('DOMContentLoaded', function() {
    const displayCurrent = document.querySelector('.current-operand');
    const displayPrevious = document.querySelector('.previous-operand');
    const numberButtons = document.querySelectorAll('[data-number]');
    const operatorButtons = document.querySelectorAll('[data-operation]');
    const equalsButton = document.querySelector('.equals');
    const clearButton = document.querySelector('.clear');
    const deleteButton = document.querySelector('.delete');
    
    let currentOperand = '0';
    let previousOperand = '';
    let operation = null;
    let resetScreen = false;
    
    // Update display
    function updateDisplay() {
        displayCurrent.textContent = currentOperand;
        displayPrevious.textContent = previousOperand;
        
        // Add animation effect
        displayCurrent.classList.add('display-update');
        setTimeout(() => {
            displayCurrent.classList.remove('display-update');
        }, 200);
    }
    
    // Append number to current operand
    function appendNumber(number) {
        if (resetScreen) {
            currentOperand = '';
            resetScreen = false;
        }
        
        if (number === '.' && currentOperand.includes('.')) return;
        
        if (currentOperand === '0' && number !== '.') {
            currentOperand = number;
        } else {
            currentOperand += number;
        }
    }
    
    // Choose operation
    function chooseOperation(op) {
        if (currentOperand === '') return;
        
        if (previousOperand !== '') {
            calculate();
        }
        
        operation = op;
        previousOperand = `${currentOperand} ${op}`;
        currentOperand = '';
    }
    
    // Calculate result
    function calculate() {
        let computation;
        const prev = parseFloat(previousOperand);
        const current = parseFloat(currentOperand);
        
        if (isNaN(prev) || isNaN(current)) return;
        
        switch (operation) {
            case '+':
                computation = prev + current;
                break;
            case '−':
                computation = prev - current;
                break;
            case '×':
                computation = prev * current;
                break;
            case '÷':
                if (current === 0) {
                    alert("Cannot divide by zero!");
                    return;
                }
                computation = prev / current;
                break;
            default:
                return;
        }
        
        currentOperand = computation.toString();
        operation = null;
        previousOperand = '';
        resetScreen = true;
    }
    
    // Clear calculator
    function clear() {
        currentOperand = '0';
        previousOperand = '';
        operation = null;
    }
    
    // Delete last digit
    function deleteDigit() {
        if (resetScreen) {
            currentOperand = '0';
            resetScreen = false;
            return;
        }
        
        if (currentOperand.length === 1) {
            currentOperand = '0';
        } else {
            currentOperand = currentOperand.slice(0, -1);
        }
    }
    
    // Number button event listeners
    numberButtons.forEach(button => {
        button.addEventListener('click', () => {
            appendNumber(button.dataset.number);
            updateDisplay();
        });
    });
    
    // Operator button event listeners
    operatorButtons.forEach(button => {
        button.addEventListener('click', () => {
            chooseOperation(button.dataset.operation);
            updateDisplay();
        });
    });
    
    // Equals button event listener
    equalsButton.addEventListener('click', () => {
        calculate();
        updateDisplay();
    });
    
    // Clear button event listener
    clearButton.addEventListener('click', () => {
        clear();
        updateDisplay();
    });
    
    // Delete button event listener
    deleteButton.addEventListener('click', () => {
        deleteDigit();
        updateDisplay();
    });
    
    // Keyboard support
    document.addEventListener('keydown', event => {
        if (event.key >= '0' && event.key <= '9') {
            appendNumber(event.key);
            updateDisplay();
        } else if (event.key === '.') {
            appendNumber('.');
            updateDisplay();
        } else if (event.key === '+' || event.key === '-') {
            chooseOperation(event.key === '+' ? '+' : '−');
            updateDisplay();
        } else if (event.key === '*' || event.key === 'x') {
            chooseOperation('×');
            updateDisplay();
        } else if (event.key === '/') {
            chooseOperation('÷');
            updateDisplay();
        } else if (event.key === 'Enter' || event.key === '=') {
            calculate();
            updateDisplay();
        } else if (event.key === 'Escape') {
            clear();
            updateDisplay();
        } else if (event.key === 'Backspace') {
            deleteDigit();
            updateDisplay();
        }
    });
    
    // Initialize display
    updateDisplay();
});