
const result = document.getElementById("result");
const previous = document.getElementById("previous");

function appendValue(value) {
    if (result.value === "Error") {
        result.value = "0";
    }

    if (result.value === "0" && value !== ".") {
        result.value = value;
    } else {
        result.value += value;
    }
}

function clearDisplay() {
    result.value = "0";
    previous.textContent = "";
}

function deleteNumber() {
    if (result.value.length > 1) {
        result.value = result.value.slice(0, -1);
    } else {
        result.value = "0";
    }
}

function calculate() {
    try {
        let expression = result.value.replace(/%/g, "/100");

        if (!/^[0-9+\-*/.() ]+$/.test(expression)) {
            throw new Error("Invalid");
        }

        let answer = Function(
            '"use strict"; return (' + expression + ')'
        )();

        if (!Number.isFinite(answer)) {
            throw new Error("Invalid");
        }

        previous.textContent = result.value + " =";
        result.value = String(
            Number.parseFloat(answer.toPrecision(12))
        );

    } catch (error) {
        result.value = "Error";
    }
}
