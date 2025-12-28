document.addEventListener("DOMContentLoaded", function () {

    const display = document.getElementById("display");

    function appendValue(value) {
        if (display.innerText === "0") {
            display.innerText = value;
        } else {
            display.innerText += value;
        }
    }

    function clearAll() {
        display.innerText = "0";
    }

    function deleteLastChar() {
        display.innerText = display.innerText.slice(0, -1);
        if (display.innerText === "") {
            display.innerText = "0";
        }
    }

    function calculateResult() {
        try {
            display.innerText = eval(display.innerText);
        } catch {
            display.innerText = "Error";
        }
    }

    // expose ke global (WAJIB untuk onclick)
    window.append = appendValue;
    window.clearDisplay = clearAll;
    window.deleteLast = deleteLastChar;
    window.calculate = calculateResult;
});
