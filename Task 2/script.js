const displayElement = document.getElementById('display');

function appendValue(value) {
    displayElement.value += value;
}


function clearScreen() {
    displayElement.value = '';
}

function calculateResult() {
    try {
        if (displayElement.value.trim() !== "") {
          
            displayElement.value = Function('"use strict";return (' + displayElement.value + ')')();
        }
    } catch (error) {
        displayElement.value = 'Error';
    }
}