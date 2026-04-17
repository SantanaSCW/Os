/**
 * Summative Lab: JavaScript Calculator
 * Author: Sonia Wangare
 */

// 1. History Tracking (Using a global array as requested)
let calculationHistory = [];

/**
 * 2. Arithmetic Functions
 * We include a check to ensure inputs are numbers before calculating.
 */
function add(num1, num2) {
    if (typeof num1 !== 'number' || typeof num2 !== 'number') return "Please provide valid numbers";
    const result = num1 + num2;
    saveToHistory(num1, "+", num2, result);
    return result;
}

function subtract(num1, num2) {
    if (typeof num1 !== 'number' || typeof num2 !== 'number') return "Please provide valid numbers";
    const result = num1 - num2;
    saveToHistory(num1, "-", num2, result);
    return result;
}

function multiply(num1, num2) {
    if (typeof num1 !== 'number' || typeof num2 !== 'number') return "Please provide valid numbers";
    const result = num1 * num2;
    saveToHistory(num1, "*", num2, result);
    return result;
}

function divide(num1, num2) {
    if (typeof num1 !== 'number' || typeof num2 !== 'number') return "Please provide valid numbers";
    // Edge case: Division by zero
    if (num2 === 0) return "Error: Cannot divide by zero";
    
    const result = num1 / num2;
    saveToHistory(num1, "/", num2, result);
    return result;
}

// 3. Helper Function to Record History (Dry - Don't Repeat Yourself)
function saveToHistory(n1, op, n2, res) {
    const calculationString = `${n1} ${op} ${n2} = ${res}`;
    calculationHistory.push(calculationString);
}

// 4. Function to Display History
function printHistory() {
    console.log("--- Calculation History ---");
    if (calculationHistory.length === 0) {
        console.log("History is empty.");
    } else {
        calculationHistory.forEach((item, index) => {
            console.log(`${index + 1}. ${item}`);
        });
    }
}

// --- Execution Examples ---
add(15, 5);       // History: 15 + 5 = 20
subtract(10, 3);  // History: 10 - 3 = 7
multiply(4, 8);   // History: 4 * 8 = 32
divide(20, 4);    // History: 20 / 4 = 5
divide(5, 0);     // Handled Error

printHistory();