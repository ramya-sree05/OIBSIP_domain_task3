function convertTemperature() {
  let temp = document.getElementById("temperature").value;
  let unit = document.getElementById("unit").value;
  let result = document.getElementById("result");

  if (temp === "") {
    result.innerHTML = "⚠ Please enter a temperature!";
    return;
  }

  temp = parseFloat(temp);
  let convertedText = "";

  if (unit === "celsius") {
    let f = (temp * 9/5) + 32;
    let k = temp + 273.15;
    convertedText = '${temp} °C = ${f.toFixed(2)} °F | ${k.toFixed(2)} K';
  } 
  else if (unit === "fahrenheit") {
    let c = (temp - 32) * 5/9;
    let k = (temp - 32) * 5/9 + 273.15;
    convertedText = '${temp} °F = ${c.toFixed(2)} °C | ${k.toFixed(2)} K';
  } 
  else if (unit === "kelvin") {
    let c = temp - 273.15;
    let f = (temp - 273.15) * 9/5 + 32;
    convertedText = '${temp} K = ${c.toFixed(2)} °C | ${f.toFixed(2)} °F';
  }

  result.innerHTML = convertedText;
}