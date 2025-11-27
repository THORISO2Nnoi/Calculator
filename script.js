function append(value) {
  document.getElementById("display").value += value;
}

function clearDisplay() {
  document.getElementById("display").value = "";
}

function calculate() {
  const expression = document.getElementById("display").value;
  try {
    const result = eval(expression);
    document.getElementById("display").value = result;
  } catch (e) {
    document.getElementById("display").value = "Error";
  }
}

function customCalc(type) {
  const display = document.getElementById("display");
  const value = parseFloat(display.value);
  if (isNaN(value)) {
    display.value = "Enter number first";
    return;
  }

  switch (type) {
    case 'pow2':
      display.value = `${value ** 2}`;
      break;
    case 'pow3':
      display.value = `${value ** 3}`;
      break;
    case 'sqrt':
      display.value = `${Math.sqrt(value)}`;
      break;
  }
}

// Handle file input
document.getElementById("fileInput").addEventListener("change", function () {
  const file = this.files[0];
  const output = document.getElementById("fileResults");

  if (file) {
    const reader = new FileReader();
    reader.onload = function (e) {
      const lines = e.target.result.split("\n");
      let results = "";

      lines.forEach((line, i) => {
        try {
          const expression = line.trim();
          if (expression) {
            const result = eval(expression);
            results += `Line ${i + 1}: ${expression} = ${result}\n`;
          }
        } catch (err) {
          results += `Line ${i + 1}: Invalid expression\n`;
        }
      });

      output.innerText = results;
    };
    reader.readAsText(file);
  }
});
