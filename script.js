const display = document.getElementById("display");

function press(value) {
    // If value is operator
    if (["+", "-", "*", "/"].includes(value)) {
        display.value += " " + value + " ";
        return;
    }

    // Numbers or decimal
    display.value += value;

    formatLive();
}

function clearDisplay() {
    display.value = "";
}

// Format numbers while typing
function formatLive() {
    let parts = display.value.split(" ");

    // Only format numbers, not operators
    parts = parts.map(part => {
        if (!isNaN(part) && part !== "") {
            return Number(part.replace(/,/g, "")).toLocaleString("en-US");
        }
        return part;
    });

    display.value = parts.join(" ");
}

function calculate() {
    try {
        // Remove commas to compute correctly
        let cleanExpression = display.value.replace(/,/g, "");

        let result = eval(cleanExpression);

        // Show result with commas
        display.value = Number(result).toLocaleString("en-US");
    } catch {
        display.value = "Error";
    }
}
