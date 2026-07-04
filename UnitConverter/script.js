// Get DOM elements
const celsiusInput = document.getElementById('inputFieldOne');
const fahrenheitInput = document.getElementById('inputFieldTwo');
const celsiusButton = document.getElementById('submitButton');
const fahrenheitButton = document.getElementById('submitButton2');
const celsiusOutput = document.getElementById('output');
const fahrenheitOutput = document.getElementById('output2');

/**
 * Converts Celsius to Fahrenheit
 * Formula: (C × 9/5) + 32
 */
function convertCelsiusToFahrenheit() {
    const celsiusValue = parseFloat(celsiusInput.value);

    // Validate input
    if (isNaN(celsiusValue)) {
        celsiusOutput.textContent = '⚠️ Please enter a valid number';
        celsiusOutput.classList.remove('show');
        return;
    }

    const fahrenheitValue = (celsiusValue * 9/5) + 32;
    // const roundedValue = Math.round(fahrenheitValue * 10) / 10; // Round to 1 decimal place
const roundedValue = Math.round(fahrenheitValue);
    celsiusOutput.textContent = `${roundedValue}°F`;
    celsiusOutput.classList.add('show');

    // Clear input field
    celsiusInput.value = '';
}

/**
 * Converts Fahrenheit to Celsius
 * Formula: (F - 32) × 5/9
 */
function convertFahrenheitToCelsius() {
    const fahrenheitValue = parseFloat(fahrenheitInput.value);

    // Validate input
    if (isNaN(fahrenheitValue)) {
        fahrenheitOutput.textContent = '⚠️ Please enter a valid number';
        fahrenheitOutput.classList.remove('show');
        return;
    }

    const celsiusValue = (fahrenheitValue - 32) * 5/9;
    // const roundedValue = Math.round(celsiusValue * 10) / 10; // Round to 1 decimal place
    const roundedValue = Math.round(celsiusValue) 
    fahrenheitOutput.textContent = `${roundedValue}°C`;
    fahrenheitOutput.classList.add('show');

    // Clear input field
    fahrenheitInput.value = '';
}

// Add event listeners
celsiusButton.addEventListener('click', convertCelsiusToFahrenheit);
fahrenheitButton.addEventListener('click', convertFahrenheitToCelsius);

// Allow Enter key to trigger conversion
celsiusInput.addEventListener('keypress', (event) => {
    if (event.key === 'Enter') {
        convertCelsiusToFahrenheit();
    }
});

fahrenheitInput.addEventListener('keypress', (event) => {
    if (event.key === 'Enter') {
        convertFahrenheitToCelsius();
    }
});