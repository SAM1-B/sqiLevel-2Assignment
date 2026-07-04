const inputField = document.getElementById('inputField');
const display = document.getElementById('display');

const evaluateGrade = () => {
    const value = inputField.value.trim();
    const score = parseFloat(value);

    display.className = 'result-text';

    if (!value || Number.isNaN(score)) {
        display.textContent = 'Please enter a valid numeric score.';
        display.classList.add('invalid');
        return;
    }

    let gradeText = '';

    if (score >= 1.00 && score <= 1.49) {
        gradeText = 'PASS';
        audioCry.play();
    } else if (score >= 1.50 && score <= 2.39) {
        gradeText = 'Third Class';
    } else if (score >= 2.40 && score <= 3.49) {
        gradeText = 'Second Class Lower';
    } else if (score >= 3.50 && score <= 4.00) {
        gradeText = 'Second Class Upper';
    } else if (score >= 4.50 && score <= 5.00) {
        gradeText = '1st Class Honours';
        audio.play();
    } else {
        gradeText = 'Invalid score. Enter a value between 1.00 and 5.00.';
        display.classList.add('invalid');
    }

    if (!display.classList.contains('invalid')) {
        display.classList.add('valid');
    }

    display.textContent = gradeText;
};
