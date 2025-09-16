document.addEventListener('DOMContentLoaded', () => {
    const temperatureInput = document.getElementById('temperature-input');
    const fromUnitSelect = document.getElementById('from-unit');
    const toUnitSelect = document.getElementById('to-unit');
    const convertBtn = document.getElementById('convert-btn');
    const resultDisplay = document.getElementById('result-display');
    const errorMessage = document.getElementById('error-message');

    convertBtn.addEventListener('click', () => {
        const temperatureValue = parseFloat(temperatureInput.value);
        const fromUnit = fromUnitSelect.value;
        const toUnit = toUnitSelect.value;

        // Reset display and error message
        resultDisplay.textContent = '';
        errorMessage.textContent = '';

        // Validation for a valid number
        if (isNaN(temperatureValue)) {
            errorMessage.textContent = 'Please enter a valid number.';
            return;
        }

        let convertedValue;
        let resultUnit;

        // Conversion logic
        if (fromUnit === toUnit) {
            convertedValue = temperatureValue;
            resultUnit = toUnit;
        } else {
            // Convert everything to a base unit (Celsius) first
            let baseCelsius;
            if (fromUnit === 'fahrenheit') {
                baseCelsius = (temperatureValue - 32) * 5 / 9;
            } else if (fromUnit === 'kelvin') {
                baseCelsius = temperatureValue - 273.15;
            } else { // fromUnit === 'celsius'
                baseCelsius = temperatureValue;
            }

            // Convert from the base unit (Celsius) to the target unit
            if (toUnit === 'fahrenheit') {
                convertedValue = (baseCelsius * 9 / 5) + 32;
                resultUnit = '°F';
            } else if (toUnit === 'kelvin') {
                convertedValue = baseCelsius + 273.15;
                resultUnit = 'K';
            } else { // toUnit === 'celsius'
                convertedValue = baseCelsius;
                resultUnit = '°C';
            }
        }

        // Display the result with two decimal places
        resultDisplay.textContent = `${convertedValue.toFixed(2)} ${resultUnit}`;
    });
});